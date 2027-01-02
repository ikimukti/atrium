# Contributing — atrium (fork ikimukti)

Terima kasih sudah mau membantu. Repo ini fork dari
[dfuchss/atrium](https://github.com/dfuchss/atrium); perbaikan yang bersifat
umum sebaiknya juga diajukan ke upstream agar semua pengguna kebagian.

## Sebelum mulai

- Baca `AGENTS.md` (identitas repo, struktur, aturan keamanan) dan
  `DEVELOPMENT.md` (prasyarat dan cara build).
- Untuk perubahan besar, buka issue dulu agar arahnya disepakati sebelum
  menulis kode.

## Alur kerja

1. Buat branch dari `main` dengan nama deskriptif.
2. Kerjakan perubahan sekecil mungkin yang menyelesaikan satu masalah.
3. Jalankan `scripts/check.sh` (fmt, build UI, clippy, test) — harus lolos.
   Perintah ini dikutip dari `DEVELOPMENT.md`.
4. Perubahan yang terlihat pengguna: tambah entri di `## [Unreleased]`
   pada `CHANGELOG.md`.
5. Buka pull request: jelaskan masalah, bukti (file/baris atau output),
   dan cara memverifikasi perbaikan.

## Aturan

- Jangan meng-commit secret, token, cookie sesi, atau data akun asli.
- File definisi layanan dari pihak lain bisa memuat JavaScript (`poll`);
  jangan menambah/mengimpor definisi yang belum ditinjau.
- Jangan mengubah lisensi, updater, atau identifier bundle tanpa keputusan
  pemilik repo.
- Issue dan PR memakai template di `.github/ISSUE_TEMPLATE/` dan
  `.github/pull_request_template.md`; temuan wajib disertai bukti yang bisa
  dicek ulang.

## Sinkronisasi upstream & branch samping

- Ritme sync: periksa `dfuchss/atrium` minimal sebulan sekali dan
  sebelum rilis apa pun; sync lewat PR khusus dari upstream, pertahankan
  commit fork (tata kelola/CI), jalankan CI Woodpecker sesudahnya, dan
  catat angka ahead/behind di PR. Per 2027-01-02: fork ahead 6 /
  behind 15 dari upstream — sync belum dikerjakan, menunggu keputusan
  pemilik soal identitas rilis (issue #2) agar tidak mengunci arah fork.
- Branch samping lama (audit 2027-01-02, semuanya diverged tanpa PR):
  `dev-release-gate` (ahead 2/behind 10), `fork-aman-ikimukti`
  (5/6, berisi mode fork-aman + layanan bawaan — kandidat PR/rebase),
  `linux-webview-placement` (1/16), `rust-toolchain` (1/12, isinya
  sudah di main), `self-update-library` (2/16), `shared-ci` (1/11,
  isinya sudah di main). `delete_branch_on_merge` sudah aktif.
  Penghapusan branch yang superseded = keputusan pemilik sesudah isi
  uniknya dicek; jangan hapus sepihak.
