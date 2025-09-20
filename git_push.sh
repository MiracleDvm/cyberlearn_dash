#!/usr/bin/env bash
set -e
if [ -z "$1" ]; then
  echo "Usage: ./git_push.sh <git-remote-url>"
  exit 1
fi
REMOTE=$1
ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT_DIR"
if [ ! -d .git ]; then
  git init
  git add .
  git commit -m "Initial commit - CyberLearn skeleton"
fi
if git remote | grep origin >/dev/null 2>&1; then
  git remote remove origin
fi
git remote add origin "$REMOTE"
# push to main
git branch -M main || true
git push -u origin main
echo "Pushed to $REMOTE"
