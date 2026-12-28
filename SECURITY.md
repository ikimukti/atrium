# Security Policy — atrium (fork ikimukti)

Atrium memegang sesi login messenger penggunanya, jadi laporan keamanan
diperlakukan serius.

## Melaporkan kerentanan

- **Jangan** membuka issue publik untuk kerentanan yang belum diperbaiki,
  dan jangan pernah menempel token, cookie sesi, atau data akun asli di
  laporan mana pun.
- Untuk masalah di kode upstream, laporkan ke proyek upstream
  [dfuchss/atrium](https://github.com/dfuchss/atrium) melalui kanal yang
  mereka sediakan.
- Untuk masalah khusus fork ini, hubungi pemilik repo `ikimukti` secara
  privat (mis. lewat profil GitHub) dengan: versi/commit yang terdampak,
  langkah reproduksi, dampak, dan bukti (file/baris) — nilai secret
  disamarkan.

## Catatan keamanan yang diketahui

- Build rilis upstream tidak ditandatangani (lihat `README.md`); integritas
  unduhan dijaga `SHA256SUMS` di rilis yang sama.
- Definisi layanan hasil import bisa memuat JavaScript `poll` yang berjalan
  di halaman layanan yang sudah login — hanya impor file dari sumber yang
  dipercaya.
- Data sesi webview per akun tersimpan di folder data aplikasi; di Linux
  cookie sesi tidak terenkripsi di tingkat aplikasi (lihat
  `docs/Privacy-and-Security.md` dan `docs/Linux.md`).
