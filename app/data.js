// Dompet Keluarga — seed data: one realistic Indonesian household, November 2026.
// All figures are the household's own example month and are editable in the app;
// the store layer (store.js) persists the user's edits in localStorage.
export const HOUSEHOLD = {
  name: "Keluarga Santoso",
  place: "Jepara, Jawa Tengah",
  members: 4,
  month: "November 2026",
  income: [
    { source: "Gaji ayah — staf gudang", amount: 8500000 },
    { source: "Gaji ibu — admin toko", amount: 4000000 },
  ],
};

export const CATEGORIES = [
  { id: "belanja",  label: "Belanja harian",  color: "#1d6b4a", budget: 3000000 },
  { id: "makan",    label: "Makan di luar",  color: "#c98a1b", budget: 800000 },
  { id: "transport",label: "Transport & BBM", color: "#2563a8", budget: 1200000 },
  { id: "listrik",  label: "Listrik & air",   color: "#7a4fa3", budget: 750000 },
  { id: "internet", label: "Internet & HP",  color: "#0e7c7b", budget: 450000 },
  { id: "sekolah",  label: "Pendidikan anak", color: "#b3382c", budget: 1500000 },
  { id: "sehat",    label: "Kesehatan",      color: "#4a7d2c", budget: 500000 },
  { id: "hiburan",  label: "Hiburan",        color: "#d1603d", budget: 600000 },
  { id: "pakaian",  label: "Pakaian",        color: "#8a6d3b", budget: 400000 },
  { id: "tabung",   label: "Tabungan",       color: "#123f2c", budget: 2000000 },
  { id: "lain",     label: "Lain-lain",      color: "#6b7280", budget: 300000 },
];

export const EXPENSES = [
  { id: "e01", date: "2026-11-01", category: "belanja",  item: "Beras 10 kg + minyak goreng 2 L", place: "Pasar Ratu, Jepara", amount: 187000 },
  { id: "e02", date: "2026-11-02", category: "sekolah",  item: "SPP SD anak pertama", place: "SDN 1 Bandengan", amount: 750000 },
  { id: "e03", date: "2026-11-03", category: "transport",item: "Bensin Pertalite 20 L", place: "SPBU Jepara", amount: 200000 },
  { id: "e04", date: "2026-11-04", category: "belanja",  item: "Sayur, ayam, telur seminggu", place: "Pasar Ratu, Jepara", amount: 342000 },
  { id: "e05", date: "2026-11-05", category: "listrik",  item: "Token listrik PLN 200 kWh", place: "Agen pulsa", amount: 310000 },
  { id: "e06", date: "2026-11-07", category: "makan",    item: "Makan keluarga di warung seafood", place: "Warung Pantai Kartini", amount: 186000 },
  { id: "e07", date: "2026-11-08", category: "internet", item: "Paket internet rumah 50 Mbps", place: "IndiHome", amount: 315000 },
  { id: "e08", date: "2026-11-09", category: "sekolah",  item: "SPP SD anak kedua + buku tulis", place: "SDN 1 Bandengan", amount: 750000 },
  { id: "e09", date: "2026-11-11", category: "belanja",  item: "Belanja mingguan Indomaret", place: "Indomaret Bandengan", amount: 428000 },
  { id: "e10", date: "2026-11-13", category: "transport",item: "Oli motor + servis ringan", place: "Bengkel Pak Dul", amount: 165000 },
  { id: "e11", date: "2026-11-15", category: "sehat",    item: "Obat flu + vitamin anak", place: "Apotek Sehat", amount: 125000 },
  { id: "e12", date: "2026-11-17", category: "hiburan",  item: "Nonton bioskop keluarga (4 tiket)", place: "Bioskop Jepara", amount: 180000 },
  { id: "e13", date: "2026-11-18", category: "belanja",  item: "Daging + ikan untuk hajatan kecil", place: "Pasar Ratu, Jepara", amount: 512000 },
  { id: "e14", date: "2026-11-20", category: "listrik",  item: "Tagihan air PDAM", place: "PDAM Jepara", amount: 178500 },
  { id: "e15", date: "2026-11-21", category: "transport",item: "Bensin Pertalite 15 L", place: "SPBU Jepara", amount: 150000 },
  { id: "e16", date: "2026-11-23", category: "makan",    item: "Ayam geprek + es teh (4 porsi)", place: "Warung Bu Siti", amount: 96000 },
  { id: "e17", date: "2026-11-24", category: "hiburan",  item: "Langganan streaming sebulan", place: "Streaming", amount: 54000 },
  { id: "e18", date: "2026-11-25", category: "lain",     item: "Iuran RT + arisan warga", place: "RT 20 RW 06", amount: 185000 },
];

export const GOALS = [
  { id: "g1", name: "Dana darurat", target: 10000000, saved: 6400000, monthly: 800000,
    note: "Cadangan 3 bulan pengeluaran pokok; disimpan di rekening terpisah." },
  { id: "g2", name: "Liburan keluarga ke Dieng", target: 5000000, saved: 2150000, monthly: 400000,
    note: "Berangkat Juni 2027; sudah termasuk bensin, penginapan, dan makan." },
  { id: "g3", name: "Laptop untuk anak", target: 7500000, saved: 1800000, monthly: 500000,
    note: "Untuk tugas sekolah; target beli sebelum tahun ajaran baru." },
  { id: "g4", name: "Renovasi dapur", target: 15000000, saved: 3000000, monthly: 300000,
    note: "Ganti atap bocor dan wastafel; dikerjakan bertahap." },
];

export const BILLS = [
  { id: "b1", name: "Listrik PLN", amount: 310000, due: "2026-11-20", paid: true, note: "Token dibeli 5 Nov" },
  { id: "b2", name: "Air PDAM", amount: 178500, due: "2026-11-25", paid: true, note: "Dibayar 20 Nov" },
  { id: "b3", name: "Internet rumah", amount: 315000, due: "2026-12-10", paid: false, note: "Tagihan Desember" },
  { id: "b4", name: "SPP anak pertama", amount: 750000, due: "2026-12-05", paid: false, note: "Bayar sebelum tanggal 5" },
  { id: "b5", name: "SPP anak kedua", amount: 750000, due: "2026-12-05", paid: false, note: "Bayar sebelum tanggal 5" },
  { id: "b6", name: "BPJS Kesehatan (4 orang)", amount: 140000, due: "2026-12-10", paid: false, note: "Kelas 3, iuran per orang Rp35.000" },
  { id: "b7", name: "Cicilan motor", amount: 685000, due: "2026-12-15", paid: false, note: "Angsuran ke-14 dari 24" },
  { id: "b8", name: "Iuran RT", amount: 50000, due: "2026-12-01", paid: false, note: "Sampah + keamanan" },
];
