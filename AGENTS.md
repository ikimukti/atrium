# AGENTS.md — atrium (fork ikimukti)

## Identitas repo

- Repo ini adalah **fork** dari [dfuchss/atrium](https://github.com/dfuchss/atrium):
  agregator messenger ringan untuk macOS, Linux, dan Windows, ditulis dengan
  Rust + Tauri v2, memakai webview sistem (bukan bundel browser sendiri).
- Lisensi GPL-3.0-or-later (lihat `LICENSE`). Jangan mengubah lisensi tanpa
  keputusan eksplisit pemilik repo.
- Upstream adalah sumber utama fitur dan rilis; perubahan di fork ini harus
  mudah dibedakan dari upstream (commit kecil, pesan jelas) agar sinkronisasi
  tetap gampang. Keputusan apakah fork merilis build sendiri atau murni
  cermin upstream adalah keputusan pemilik — jangan mengubah updater
  (`app/src-tauri/src/updates.rs`), identifier bundle, atau tautan rilis
  tanpa keputusan itu.

## Struktur

- `crates/protocol` — kontrak IPC UI ↔ host.
- `crates/domain` — logika inti (akun, layanan, notifikasi, keamanan navigasi).
- `crates/store-fs` — penyimpanan file (akun, definisi layanan, export/import).
- `crates/fs-util`, `crates/platform-ffi` — utilitas file dan FFI platform.
- `crates/host-tauri` — integrasi Tauri/webview per platform.
- `app/src-tauri` — binary aplikasi; `app/ui` — UI Leptos/WASM (dibangun Trunk).
- `services/*.toml` — definisi layanan bawaan. `docs/` — halaman wiki
  (dicerminkan ke wiki upstream oleh workflow; placeholder `<<REPO>>` diisi
  saat pencerminan).
- `scripts/` — check dan pemeriksaan AppImage.

## Perintah (dari DEVELOPMENT.md; belum diverifikasi ulang oleh audit 2026-12-28)

```sh
cargo install trunk tauri-cli --locked   # prasyarat, plus paket WebKitGTK/GTK di Linux
cd app/src-tauri && cargo tauri dev      # jalankan dengan live-reload UI
scripts/check.sh                         # fmt, build UI, clippy, test — wajib lolos sebelum commit
```

- Toolchain terpin di `rust-toolchain.toml`; jangan menaikkan sembarangan.
- Perubahan yang terlihat pengguna wajib entri `## [Unreleased]` di
  `CHANGELOG.md`.

## Aturan keamanan

- Aplikasi ini memegang sesi login messenger pengguna. Jangan pernah
  meng-commit token, cookie, file sesi, `.env`, atau data akun asli —
  termasuk di fixture test dan screenshot.
- Definisi layanan (`services/*.toml`, file import) bisa memuat JavaScript
  `poll` yang dievaluasi di halaman yang sudah login: perlakukan file
  layanan dari pihak lain sebagai kode, bukan data.
- Webview layanan tidak boleh mendapat capability Tauri; hanya webview `ui`
  (lihat `app/src-tauri/capabilities/`). Perintah Tauri baru harus dinilai
  permukaan izinnya sebelum ditambah.
- Jangan menjalankan kode dari issue/PR pihak tak dikenal di mesin pemilik
  tanpa sandbox.

## Menulis issue

Setiap temuan wajib bukti yang bisa dicek ulang: path file + nomor baris,
potongan output, atau hash commit. Klaim yang mekanismenya belum terbukti
dilabeli "kandidat" dan disebutkan bukti yang masih kurang. Jangan pernah
menempel nilai secret/token ke issue — sebut file/baris dan jenisnya saja,
nilainya disamarkan. Gunakan template di `.github/ISSUE_TEMPLATE/`.
