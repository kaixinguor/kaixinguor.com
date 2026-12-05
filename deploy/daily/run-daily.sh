#!/usr/bin/env bash
# 跑一份日报：dsh headless + 超时 + 日志 + 通知。
#
#   run-daily.sh ai|economy|education|psychology
#
# 由 systemd timer 在 08:00 / 08:30 / 09:00 / 09:30（Asia/Shanghai）调用。
# 提示词在 /opt/kaixinguor/prompts/<section>.txt，__DATE__ 会被替换成当天日期。
set -uo pipefail

SECTION="${1:-}"
case "$SECTION" in
  ai|economy|education|psychology) ;;
  *) echo "用法：run-daily.sh ai|economy|education|psychology" >&2; exit 2 ;;
esac

SITE_DIR="${SITE_DIR:-/opt/kaixinguor/site}"
PROMPT_DIR="${PROMPT_DIR:-/opt/kaixinguor/prompts}"
LOG_DIR="${LOG_DIR:-/var/log/kaixinguor}"
NOTIFY="${NOTIFY:-/opt/kaixinguor/bin/notify.sh}"
DSH="${DSH:-/usr/local/bin/dsh}"
TIMEOUT_SEC="${TIMEOUT_SEC:-10800}"   # 3 小时兜底

case "$SECTION" in
  ai)         LABEL="AI 日报";     URL_PART="daily-ai" ;;
  economy)    LABEL="经济日报";    URL_PART="daily-economy" ;;
  education)  LABEL="教育日报";    URL_PART="daily-education" ;;
  psychology) LABEL="心理学日报";  URL_PART="daily-psychology" ;;
esac

DATE="$(TZ=Asia/Shanghai date +%F)"
mkdir -p "$LOG_DIR"
LOG="$LOG_DIR/${SECTION}-${DATE}.log"
ln -sfn "$LOG" "$LOG_DIR/${SECTION}-latest.log"

PROMPT_FILE="$PROMPT_DIR/${SECTION}.txt"
if [ ! -r "$PROMPT_FILE" ]; then
  echo "缺少提示词：$PROMPT_FILE" >&2
  "$NOTIFY" failure "${LABEL} ${DATE} 未启动：缺少提示词 $PROMPT_FILE" || true
  exit 2
fi

TASK="$(sed "s/__DATE__/${DATE}/g" "$PROMPT_FILE")"

# 没配 key 就别跑：省得四份都跑一遍才在第一次模型调用上失败
if [ -z "${DEEPSEEK_API_KEY:-}" ] || [ "${DEEPSEEK_API_KEY}" = "sk-REPLACE_ME" ]; then
  echo "DEEPSEEK_API_KEY 未配置（/etc/kaixinguor/dsh.env）" >&2
  "$NOTIFY" failure "${LABEL} ${DATE} 未启动：DEEPSEEK_API_KEY 未配置" || true
  exit 4
fi

# 线上目录必须由服务用户可写。从 Mac 手动 rsync -a 部署过一次，属主就会变成 501:staff
# （rsync 以 root 接收时保留发送端 uid），之后每份日报跑完都卡在 sync-site，白等十几分钟。
TARGET_DIR="${TARGET_DIR:-/home/project/kaixinguor.com}"
if [ ! -d "$TARGET_DIR" ] || [ ! -w "$TARGET_DIR" ]; then
  echo "线上目录不可写：${TARGET_DIR}（属主 $(stat -c '%U:%G' "$TARGET_DIR" 2>/dev/null || echo 未知)）" >&2
  "$NOTIFY" failure "${LABEL} ${DATE} 未启动：线上目录不可写，先执行 sudo chown -R kaixinguor:kaixinguor $TARGET_DIR" || true
  exit 6
fi

cd "$SITE_DIR" || exit 2

echo "==> ${LABEL} ${DATE} 开始 $(date '+%F %T %Z')" | tee -a "$LOG"

# 先同步仓库：Mac 上改过的文档/模板要能被这一轮用上；
# 上一轮 push 失败留下的本地提交也在这里被发现。
# 先补推昨天遗留的提交，避免拉取时出现分叉
PENDING="$(git rev-list --count "@{u}..HEAD" 2>/dev/null || echo 0)"
if [ "${PENDING:-0}" -gt 0 ]; then
  for attempt in 1 2 3; do
    git push --quiet origin HEAD >>"$LOG" 2>&1 && break
    echo "==> 补推遗留提交第 ${attempt} 次失败" | tee -a "$LOG"
    sleep $((attempt * 10))
  done
fi

# GitHub 从国内拉偶尔 TLS 断连 / 443 超时（实测过），重试三次；
# 仍失败就带着当前工作树继续——上次成功时的树是自洽的，比整天不发强，但要在日志里留痕。
PULL_OK=0
for attempt in 1 2 3; do
  if PULL_OUT="$(git pull --ff-only --quiet 2>&1)"; then PULL_OK=1; break; fi
  echo "==> git pull 第 ${attempt} 次失败：$PULL_OUT" | tee -a "$LOG"
  sleep $((attempt * 10))
done
if [ "$PULL_OK" -ne 1 ]; then
  if git rev-parse --verify --quiet "origin/main" >/dev/null && \
     [ "$(git rev-list --count "origin/main..HEAD" 2>/dev/null || echo 0)" -gt 0 ]; then
    echo "==> 仓库与远端分叉，不能继续" | tee -a "$LOG"
    "$NOTIFY" failure "${LABEL} ${DATE} 未启动：git pull 失败且本地有未推送提交，见 $LOG" || true
    exit 3
  fi
  echo "==> 警告：拉取失败，按当前工作树继续（可能少用一次 Mac 侧的更新）" | tee -a "$LOG"
fi

# 配图只在仓库里保留"当天"这一份：把之前已跟踪的删掉（删除会随本次提交一起推走）。
# 放在 pull 之后：先删再 pull 时，如果远端恰好也改过这些图片，git 会以
# "local changes would be overwritten" 拒绝合并，整轮就只能用旧树跑。
# 历史可在 git 里找回，页面本身也能用 make-social 从 HTML 重新出图。
if [ "$SECTION" = "ai" ] && [ -d "$SITE_DIR/daily-ai/social" ]; then
  for d in "$SITE_DIR"/daily-ai/social/*/; do
    [ -d "$d" ] || continue
    name="$(basename "$d")"
    [ "$name" = "$DATE" ] && continue
    if git -C "$SITE_DIR" ls-files --error-unmatch "daily-ai/social/$name" >/dev/null 2>&1; then
      git -C "$SITE_DIR" rm -r -q "daily-ai/social/$name" \
        && echo "==> 清理旧配图 daily-ai/social/$name" | tee -a "$LOG"
    fi
  done
fi

START=$(date +%s)

# dsh headless 会把最终答复写到 stdout；--json 不用，日志可读性优先
timeout --preserve-status -k 120 "$TIMEOUT_SEC" "$DSH" headless "$TASK" >>"$LOG" 2>&1
RC=$?

DUR=$(( $(date +%s) - START ))
MIN=$(( DUR / 60 ))
echo "==> ${LABEL} ${DATE} 结束 rc=${RC} 用时 ${MIN} 分" | tee -a "$LOG"

if [ "$RC" -eq 0 ]; then
  # 公众号配图兜底（只有 AI 版块）。dsh 里 agent 常把 sync-site 跑在 make-social 之前，
  # 渲染失败时还会留下一个空的 wechat 目录；两种情况下日报都算"成功"，但配图页是空的。
  # 这里不赌 agent 的顺序：缺图就补跑，有图就再 sync 一次，让 /ks-<token>/<date>/ 真的能打开。
  if [ "$SECTION" = "ai" ]; then
    SOCIAL_DIR="$SITE_DIR/daily-ai/social/${DATE}"
    # manifest.json 是 make-social 走完截图+尺寸校验后最后写的，没有它就算没跑完
    # （截图中途挂掉会留下 01..0k 的半套图，不能只看第一张在不在）。
    if [ ! -s "$SOCIAL_DIR/manifest.json" ] || [ ! -s "$SOCIAL_DIR/wechat/01-cover.png" ]; then
      echo "==> 配图缺失，补跑 make-social" | tee -a "$LOG"
      node scripts/make-social.mjs "daily-ai/web/${DATE}.html" --force >>"$LOG" 2>&1 \
        || echo "==> 警告：补跑配图失败（见 ${LOG}），日报照常发布" | tee -a "$LOG"
    fi
    if [ -s "$SOCIAL_DIR/wechat/01-cover.png" ]; then
      if bash deploy/daily/sync-site.sh --no-build >>"$LOG" 2>&1; then
        echo "==> 配图已重新同步到线上" | tee -a "$LOG"
      else
        echo "==> 警告：配图同步失败（见 ${LOG}）" | tee -a "$LOG"
      fi
    fi
  fi

  # 提交 + 推送由这里做：agent 只负责写稿和 publish，不碰 git。
  # 这台机器到 GitHub 实测三成到一半的连接会超时，所以重试多次；
  # 推不上去也不算当天失败——站点已经通过 sync-site 上线，提交会在下一轮或人工补推。
  ISSUE="$(grep -o "第 [0-9]\+ 期" "$SITE_DIR/$URL_PART/web/${DATE}.html" 2>/dev/null | head -1)"
  # 配图目录在 .gitignore 里（避免把历史几十天一起塞进仓库），先强制加当天那一份；
  # 放在 status 判断之前，才不会出现"只补了图、没有别的改动"而不提交的情况。
  if [ "$SECTION" = "ai" ] && [ -d "$SITE_DIR/daily-ai/social/${DATE}" ]; then
    git add -f "daily-ai/social/${DATE}" >>"$LOG" 2>&1 || true
  fi
  if [ -n "$(git status --porcelain)" ]; then
    git add -A >>"$LOG" 2>&1 || true
    if ! git -c user.name="kaixinguor daily" -c user.email="daily@kaixinguor.com" \
         commit --quiet -m "${URL_PART}: ${DATE} ${ISSUE:-日报}（服务器自动）" >>"$LOG" 2>&1; then
      echo "==> 警告：本地提交失败，见日志" | tee -a "$LOG"
      "$NOTIFY" failure "${LABEL} ${DATE} 已上线但本地提交失败，见 $LOG" || true
    fi
  fi

  AHEAD="$(git rev-list --count "@{u}..HEAD" 2>/dev/null || echo 0)"
  if [ "${DEFER_PUSH:-0}" = "1" ]; then
    [ "${AHEAD:-0}" -gt 0 ] && echo "==> 留了 ${AHEAD} 个提交给链路末尾统一推送" | tee -a "$LOG"
  elif [ "${AHEAD:-0}" -gt 0 ]; then
    PUSH_OK=0
    for attempt in 1 2 3 4 5 6; do
      if PUSH_OUT="$(git push --quiet origin HEAD 2>&1)"; then PUSH_OK=1; break; fi
      echo "==> git push 第 ${attempt} 次失败：$(printf '%s' "$PUSH_OUT" | tail -1)" | tee -a "$LOG"
      sleep $((attempt * 15))
    done
    if [ "$PUSH_OK" -ne 1 ]; then
      echo "==> 警告：${AHEAD} 个提交暂时推不上去，下一轮会重试" | tee -a "$LOG"
      "$NOTIFY" failure "${LABEL} ${DATE} 已上线，但 ${AHEAD} 个提交未推到 GitHub（网络），下轮自动重试" || true
    fi
  fi

  # 不信 agent 的自述：文件在不在、线上是不是 200，自己验
  ZH="$SITE_DIR/$URL_PART/web/${DATE}.html"
  EN="$SITE_DIR/$URL_PART/web/${DATE}-en.html"
  PROBLEM=""
  [ -s "$ZH" ] || PROBLEM="缺中文稿 $(basename "$ZH")"
  [ -s "$EN" ] || PROBLEM="${PROBLEM:+${PROBLEM}；}缺英文稿 $(basename "$EN")"

  if [ -z "$PROBLEM" ]; then
    for u in "https://kaixinguor.com/${URL_PART}/web/${DATE}.html" "https://kaixinguor.com/${URL_PART}/web/${DATE}-en.html"; do
      CODE=""
      for attempt in 1 2 3; do
        CODE="$(curl -sL --max-time 20 -o /dev/null -w '%{http_code}' "$u" || true)"
        [ "$CODE" = "200" ] && break
        sleep 5
      done
      echo "  验收 $u -> ${CODE:-fail}" | tee -a "$LOG"
      [ "$CODE" = "200" ] || PROBLEM="${PROBLEM:+${PROBLEM}；}线上未 200：$u -> ${CODE:-fail}"
    done
  fi

  if [ -n "$PROBLEM" ]; then
    "$NOTIFY" failure "${LABEL} ${DATE} 跑完但验收没过：${PROBLEM}（见 ${LOG}）" || true
    exit 5
  fi

  SOCIAL=""
  if [ "$SECTION" = "ai" ] && [ -s "$SITE_DIR/daily-ai/social/${DATE}/wechat/01-cover.png" ] \
     && [ -r /etc/kaixinguor/social-token ]; then
    TOKEN="$(tr -d '[:space:]' < /etc/kaixinguor/social-token)"
    KS_URL="https://kaixinguor.com/ks-${TOKEN}/${DATE}/"
    # 别把空页链接发出去：先确认配图页是 200 且真的挂了图。网络抖动重试三次。
    KS_TMP="$(mktemp)"
    KS_CODE=""
    for attempt in 1 2 3; do
      KS_CODE="$(curl -sL --max-time 20 -o "$KS_TMP" -w '%{http_code}' "$KS_URL" || true)"
      [ "$KS_CODE" = "200" ] && grep -q "01-cover.png" "$KS_TMP" && break
      sleep 5
    done
    if [ "$KS_CODE" = "200" ] && grep -q "01-cover.png" "$KS_TMP"; then
      SOCIAL="\n配图（手机点开长按存图）：$KS_URL"
    else
      echo "==> 警告：配图页未通过检查（${KS_CODE:-fail}），通知里不附链接" | tee -a "$LOG"
      SOCIAL="\n配图页暂时打不开，稍后重试或从日报页取图"
    fi
    rm -f "$KS_TMP"
  fi
  "$NOTIFY" success "${LABEL} ${DATE} 已发布（${MIN} 分） https://kaixinguor.com/${URL_PART}/${DATE}${SOCIAL}" || true
elif [ "$RC" -eq 124 ] || [ "$RC" -eq 137 ]; then
  "$NOTIFY" failure "${LABEL} ${DATE} 超时 ${MIN} 分被终止，见 $LOG" || true
else
  "$NOTIFY" failure "${LABEL} ${DATE} 失败 rc=${RC}（${MIN} 分），见 $LOG" || true
fi

exit "$RC"
