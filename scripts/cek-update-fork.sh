#!/usr/bin/env bash
# FORK AMAN IKIMUKTI: cek update manual, hanya memberi tahu.
# Tidak mengunduh, tidak memasang, tidak mengganti executable apa pun.
# Membandingkan commit lokal branch ini dengan branch yang sama di fork ikimukti/atrium.
set -euo pipefail
cd "$(dirname "$0")/.."

repo="ikimukti/atrium"
branch="$(git branch --show-current)"
local_commit="$(git rev-parse HEAD)"

remote_commit="$(curl -fsSL "https://api.github.com/repos/${repo}/commits/${branch}" \
  | sed -n 's/.*"sha": *"\([0-9a-f]\{40\}\)".*/\1/p' | head -1)"

if [ -z "$remote_commit" ]; then
  echo "Tidak bisa membaca commit ${repo}@${branch} (offline / branch belum dipush?)."
  exit 1
fi

echo "Lokal : $local_commit"
echo "Fork  : $remote_commit (${repo}@${branch})"
if [ "$local_commit" = "$remote_commit" ]; then
  echo "Sudah versi terbaru fork. Tidak ada yang perlu dilakukan."
else
  echo "Ada versi lain di fork. Update manual yang aman:"
  echo "  git fetch origin && git log --oneline HEAD..origin/${branch}   # review dulu"
  echo "  git pull --ff-only origin ${branch}                            # setelah yakin"
  echo "  cargo tauri build --no-bundle                                  # build sendiri"
fi
