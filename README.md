# Dompet Keluarga — Anggaran Rumah Tangga

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/chepster4/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/chepster4/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

**Dompet Keluarga** adalah situs anggaran rumah tangga statis yang bekerja luring penuh di peramban
desktop maupun HP — tanpa build step, tanpa framework, tanpa permintaan jaringan.

Dibuat untuk bounty make.fun
[best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## Yang bisa dilakukan situs ini

- **Beranda** — ringkasan bulan November 2026: pemasukan Rp12.500.000, pengeluaran tercatat,
  sisa uang, grafik donat per kategori, dan hal yang perlu diperhatikan.
- **Anggaran** — kalkulator anggaran: geser atau ketik anggaran tiap kategori, total dan sisa
  yang belum dialokasikan langsung terhitung; tersimpan di localStorage.
- **Pengeluaran** — pelacak pengeluaran: tambah, hapus, dan lihat 18 catatan nyata
  (belanja pasar, SPP anak, bensin, token listrik, dan lain-lain) lengkap dengan grafik batang per kategori.
- **Tabungan** — empat target (dana darurat, liburan keluarga, laptop anak, renovasi dapur)
  dengan progress bar, proyeksi bulan lunas, dan form tambah setoran.
- **Tagihan** — jadwal 8 tagihan dengan status lunas / jatuh tempo dan tombol "Tandai lunas",
  plus pengingat tagihan Desember.

Semua angka adalah contoh realistis satu keluarga berempat di Jepara dan bisa diubah pengguna;
perubahan tersimpan di peramban sendiri dan tidak pernah dikirim ke mana pun.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Struktur

- `app/index.html` — kerangka halaman + navigasi
- `app/style.css` — seluruh tampilan (satu palet, tanpa font web)
- `app/data.js` — data contoh: pemasukan, kategori, pengeluaran, target, tagihan
- `app/store.js` — state + localStorage (muat, simpan, reset)
- `app/format.js` — format rupiah, tanggal Indonesia, persen
- `app/charts.js` — grafik donat dan batang sebagai SVG murni
- `app/views.js` — lima halaman (Beranda, Anggaran, Pengeluaran, Tabungan, Tagihan)
- `app/main.js` — router hash
- `main.ts` — program hand-in: menyalin `app/` + `screenshots/` dan menulis `dossier.json`
- `screenshots/` — 4 tangkapan layar situs yang sedang berjalan

## Lisensi

MIT — lihat `LICENSE`.
