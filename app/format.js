// Dompet Keluarga — formatting helpers: rupiah, dates, percents.
export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  return "Rp" + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function rupiahShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return "Rp" + (v / 1000000).toFixed(v % 1000000 === 0 ? 0 : 1).replace(".", ",") + " jt";
  if (Math.abs(v) >= 1000) return "Rp" + Math.round(v / 1000) + " rb";
  return rupiah(v);
}

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function dateId(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return d + " " + MONTHS_ID[m - 1] + " " + y;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
