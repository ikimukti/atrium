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
