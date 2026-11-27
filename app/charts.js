// Dompet Keluarga — charts: a donut and horizontal bars drawn as plain SVG,
// no library. Both take already-computed numbers, so they never fetch anything.
import { rupiahShort, escapeHtml } from "./format.js";

export function donutChart(slices, total, centerLabel) {
  const size = 180;
  const r = 72;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0.25; // start at the top
  const rings = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const dash = Math.max(frac * circ - 2, 0.5);
      const gap = circ - dash;
      const ring =
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" ` +
        `stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" ` +
        `stroke-dashoffset="${(-offset * circ).toFixed(1)}"/>`;
      offset += frac;
      return ring;
    })
    .join("");
  return (
    `<svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" ` +
    `aria-label="Grafik donat pengeluaran per kategori">` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e6ede8" stroke-width="26"/>` +
    rings +
    `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-center">${escapeHtml(centerLabel)}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-sub">tercatat bulan ini</text>` +
    `</svg>`
  );
}

export function barRows(rows) {
  return rows
    .map((row) => {
      const p = Math.min(100, Math.round((row.spent / Math.max(row.budget, 1)) * 100));
      const over = row.spent > row.budget;
      return (
        `<div class="hbar-row${over ? " over" : ""}">` +
        `<span><span class="cat-dot" style="background:${row.color}"></span>${escapeHtml(row.label)}</span>` +
        `<span class="bar"><i class="${over ? "over" : ""}" style="width:${p}%"></i></span>` +
        `<span class="amount num">${rupiahShort(row.spent)} / ${rupiahShort(row.budget)}</span>` +
        `</div>`
      );
    })
    .join("");
}
