#!/usr/bin/env zsh
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"

cd "$(dirname "$0")"
MSG="${1:-更新在线学习课件 ($(date '+%Y-%m-%d %H:%M'))}"

git add -A
if git diff --cached --quiet; then
  echo "没有检测到新文件或修改，无需重新发布。"
  exit 0
fi

git commit -m "$MSG"
git push origin main
echo "✅ 已推送到 GitHub Pages！约 20～40 秒后刷新网址即可看到最新课件。"
