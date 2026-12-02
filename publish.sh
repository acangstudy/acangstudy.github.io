#!/usr/bin/env bash
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"

cd "$(dirname "$0")"
MSG="${1:-更新在线学习课件 ($(date '+%Y-%m-%d %H:%M'))}"

# 确保使用 GitHub 匿名提交邮箱，避免暴露私人邮箱
CURRENT_EMAIL="$(git config user.email || true)"
if [[ "$CURRENT_EMAIL" != *"@users.noreply.github.com" ]]; then
  git config user.name "acangstudy"
  git config user.email "364028247+acangstudy@users.noreply.github.com"
fi

git add -A
if git diff --cached --quiet; then
  echo "没有检测到新文件或修改，无需重新发布。"
  exit 0
fi

# 通用云端/本地双保险隐私预检（不依赖本地 .git/hooks）
python3 - <<'PYEOF'
import os, re, subprocess, sys, zlib

ALLOWED_EXACT = {".nojekyll", ".gitignore", "publish.sh"}
ALLOWED_EXTS = {".html", ".pdf", ".js", ".css", ".svg", ".png", ".json", ".md"}
GENERIC_SENSITIVE = [
    "@gmail.com",
    "\u5728\u7559\u30ab\u30fc\u30c9",
    "\u5728\u7559\u5361",
    "\u62a4\u7167",
    "\u51fa\u5165\u5883",
    "\u79fb\u6c11\u7ba1\u7406\u5c40",
    "\u673a\u52a8\u8f66\u9a7e\u9a76",
    "\u5728\u5b66\u8a3c\u660e\u66f8",
    "\u5728\u8bfb\u8bc1\u660e",
    "\u8acb\u6c42\u66f8",
    "\u8bf7\u6c42\u4e66",
    "\u9001\u4ed8\u72b6",
    "\u51c6\u8003\u8bc1",
    "\u6c42\u804c\u7b80\u5386",
]

out = subprocess.check_output(["git", "diff", "--cached", "--name-only", "--diff-filter=ACM", "-z"])
files = [p.decode("utf-8", "replace") for p in out.split(b"\x00") if p]
errors = []

for f in files:
    base = os.path.basename(f)
    ext = os.path.splitext(base)[1].lower()
    if base not in ALLOWED_EXACT and ext not in ALLOWED_EXTS:
        errors.append(f"不允许的文件类型：{f}")
        continue
    if f == "publish.sh" or not os.path.isfile(f):
        continue
    raw = open(f, "rb").read()
    chunks = [raw.decode("utf-8", "ignore")]
    if f.lower().endswith(".pdf"):
        for m in re.finditer(rb"stream\r?\n(.*?)\r?\nendstream", raw, re.S):
            try:
                dec = zlib.decompress(m.group(1))
                chunks.append(dec.decode("utf-8", "ignore"))
                chunks.append(dec.decode("utf-16-be", "ignore"))
            except Exception:
                pass
    text = "\n".join(chunks)
    hits = [kw for kw in GENERIC_SENSITIVE if kw in text or kw in f]
    if hits:
        errors.append(f"检测到潜在个人隐私内容（{f}）")

if errors:
    print("❌ 发布已拦截：请仅上传纯日语学习课件与讲义！", file=sys.stderr)
    for e in errors:
        print(f"  - {e}", file=sys.stderr)
    sys.exit(1)
PYEOF

git commit -m "$MSG"
git push origin main
echo "✅ 已推送到 GitHub Pages！约 20～40 秒后刷新 https://acangstudy.github.io/ 即可看到最新课件。"
