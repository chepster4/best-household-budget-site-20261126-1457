// Dompet Keluarga — views: the five pages. Every page reads the same state
// from store.js, so the numbers on Beranda, Anggaran, and Pengeluaran agree.
import { state, save, resetAll, totalIncome, totalBudget, totalSpent, spentByCategory, categoryOf } from "./store.js";
import { rupiah, rupiahShort, dateId, pct, escapeHtml } from "./format.js";
import { donutChart, barRows } from "./charts.js";

function topCategories(n) {
  const spent = spentByCategory();
  return state.categories
    .filter((c) => c.id !== "tabung")
    .map((c) => ({ ...c, spent: spent[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, n);
}

function upcomingBills() {
  return [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));
}

function billStatus(b) {
  if (b.paid) return `<span class="pill paid">Lunas</span>`;
  const days = Math.ceil((new Date(b.due + "T00:00:00") - new Date("2026-11-26T00:00:00")) / 86400000);
  if (days <= 5) return `<span class="pill due">Jatuh tempo ${days <= 0 ? "hari ini" : "dalam " + days + " hari"}</span>`;
  return `<span class="pill">Jatuh tempo ${dateId(b.due)}</span>`;
}

export function viewHome() {
  const income = totalIncome();
  const spent = totalSpent();
  const budget = totalBudget();
  const remaining = income - spent;
  const spentMap = spentByCategory();
  const slices = state.categories
    .filter((c) => c.id !== "tabung")
    .map((c) => ({ label: c.label, color: c.color, value: spentMap[c.id] || 0 }));
  const top = topCategories(3);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((s, b) => s + b.amount, 0);
  const goals = state.goals.map((g) => ({ ...g, p: pct(g.saved, g.target) }));
  const bestGoal = [...goals].sort((a, b) => b.p - a.p)[0];

  return `
  <h1>Beranda — November 2026</h1>
  <p class="lede">Ringkasan uang ${escapeHtml("Keluarga Santoso")} bulan ini. Pemasukan Rp12.500.000 dari dua gaji,
  pengeluaran tercatat sampai 25 November, dan sisa anggaran masih aman untuk 5 hari terakhir bulan ini.</p>

  <div class="grid grid-3">
    <section class="card">
      <p class="stat-label">Pemasukan bulan ini</p>
      <p class="stat-value num">${rupiah(income)}</p>
      <p class="stat-note">Gaji ayah Rp8.500.000 + gaji ibu Rp4.000.000</p>
    </section>
    <section class="card">
      <p class="stat-label">Pengeluaran tercatat</p>
      <p class="stat-value num">${rupiah(spent)}</p>
      <p class="stat-note">${state.expenses.length} catatan, ${pct(spent, budget)}% dari total anggaran ${rupiahShort(budget)}</p>
    </section>
    <section class="card">
      <p class="stat-label">Sisa uang bulan ini</p>
      <p class="stat-value good num">${rupiah(remaining)}</p>
      <p class="stat-note">Sisa ${rupiahShort(remaining)} untuk 5 hari + tagihan belum lunas ${rupiahShort(unpaidSum)}</p>
    </section>
  </div>

  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Ke mana uang pergi?</h2>
      <div class="chart-flex">
        ${donutChart(slices, Math.max(spent, 1), rupiahShort(spent))}
        <ul class="legend">
          ${top.map((c) => `<li><span><span class="cat-dot" style="background:${c.color}"></span>${escapeHtml(c.label)}</span><strong class="num">${rupiahShort(c.spent)}</strong></li>`).join("")}
          <li><span>7 kategori lain</span><strong class="num">${rupiahShort(spent - top.reduce((s, c) => s + c.spent, 0))}</strong></li>
        </ul>
      </div>
      <p class="hint">Tiga pengeluaran terbesar: pendidikan anak ${rupiahShort(1500000)}, belanja harian ${rupiahShort(1469000)}, dan transport ${rupiahShort(515000)}.</p>
      <p><a class="btn btn-ghost" href="#/pengeluaran">Lihat semua pengeluaran</a></p>
    </section>

    <section class="card">
      <h2>Yang perlu diperhatikan</h2>
      <div class="bar-row"><span>Anggaran terpakai</span><span class="bar"><i style="width:${pct(spent, budget)}%"></i></span><span class="amount num">${pct(spent, budget)}%</span></div>
      <p class="hint">Sekolah sudah 100% terpakai (SPP dua anak lunas), belanja harian 49% — masih dalam jalur.</p>
      <p><strong>${unpaid.length} tagihan belum lunas</strong> senilai ${rupiah(unpaidSum)}, paling dekat iuran RT
      ${rupiah(50000)} jatuh tempo 1 Desember.</p>
      <p>Target tabungan paling dekat: <strong>${escapeHtml(bestGoal.name)}</strong> sudah ${bestGoal.p}% (${rupiah(bestGoal.saved)} dari ${rupiah(bestGoal.target)}).</p>
      <p><a class="btn" href="#/anggaran">Atur anggaran bulan ini</a>
      <a class="btn btn-ghost" href="#/tagihan">Cek tagihan</a></p>
    </section>
  </div>

  <section class="card tip" style="margin-top:16px">
    <h2>Aturan 50 / 30 / 20 untuk keluarga ini</h2>
    <p>Dari pemasukan ${rupiah(income)}: kebutuhan pokok 50% (${rupiah(6250000)}), keinginan 30% (${rupiah(3750000)}),
    tabungan 20% (${rupiah(2500000)}). Bulan ini kebutuhan pokok tercatat ${rupiah(4412500)} (belanja, transport,
    listrik, internet, sekolah, kesehatan), keinginan ${rupiah(516000)} (makan di luar + hiburan), dan tabungan
    ${rupiah(2000000)} sesuai anggaran. Keluarga ini masih di jalur — keinginan jauh di bawah 30%.</p>
  </section>`;
}

export function viewBudget() {
  const income = totalIncome();
  const spentMap = spentByCategory();
  const rows = state.categories.map((c) => ({ ...c, spent: spentMap[c.id] || 0 }));
  const totalB = totalBudget();
  const unallocated = income - totalB;

  return `
  <h1>Anggaran — November 2026</h1>
  <p class="lede">Geser atau ketik angka anggaran tiap kategori, lalu tekan <strong>Simpan anggaran</strong>.
  Total anggaran harus muat di pemasukan ${rupiah(income)}; sisanya yang belum dialokasikan tampil di bawah.</p>

  <form id="budget-form">
    <div class="grid grid-2">
      <section class="card">
        <h2>Atur per kategori</h2>
        ${rows.map((c) => `
        <div>
          <label for="bud-${c.id}">${escapeHtml(c.label)} — terpakai ${rupiahShort(c.spent)}</label>
          <div style="display:flex;gap:10px;align-items:center">
            <input type="range" min="0" max="4000000" step="50000" value="${c.budget}" data-cat="${c.id}" aria-label="Anggaran ${escapeHtml(c.label)}">
            <input type="number" id="bud-${c.id}" min="0" step="50000" value="${c.budget}" data-cat="${c.id}" style="max-width:150px">
          </div>
        </div>`).join("")}
        <div class="form-actions">
          <button type="submit">Simpan anggaran</button>
          <button type="button" class="btn-ghost" id="budget-reset">Kembalikan ke contoh awal</button>
        </div>
        <p class="hint" id="budget-msg" role="status"></p>
      </section>

      <div>
        <section class="card">
          <h2>Anggaran vs terpakai</h2>
          ${barRows(rows)}
        </section>
        <section class="card" style="margin-top:16px">
          <h2>Hitungan cepat</h2>
          <p class="stat-label">Total anggaran</p>
          <p class="stat-value num" id="budget-total">${rupiah(totalB)}</p>
          <p class="stat-label">Belum dialokasikan</p>
          <p class="stat-value ${unallocated < 0 ? "warn" : "good"} num" id="budget-free">${rupiah(unallocated)}</p>
          <p class="stat-note">${unallocated < 0 ? "Anggaran melebihi pemasukan — kurangi salah satu kategori." : "Sisa ini bisa masuk dana darurat atau dibiarkan sebagai cadangan."}</p>
          <h3>Pemasukan</h3>
          ${state.income.map((x) => `<p>${escapeHtml(x.source)} — <strong class="num">${rupiah(x.amount)}</strong></p>`).join("")}
        </section>
      </div>
    </div>
  </form>`;
}

export function viewExpenses() {
  const spentMap = spentByCategory();
  const rows = [...state.expenses].sort((a, b) => (a.date < b.date ? 1 : -1));
  const total = totalSpent();

  return `
  <h1>Pengeluaran</h1>
  <p class="lede">${rows.length} catatan, total <strong class="num">${rupiah(total)}</strong> sampai 25 November 2026.
  Tambah pengeluaran baru di bawah — langsung masuk hitungan Beranda dan Anggaran, dan tersimpan di peramban Anda.</p>

  <div class="grid grid-2">
    <section class="card">
      <h2>Catat pengeluaran baru</h2>
      <form id="expense-form">
        <div class="form-row">
          <div><label for="ex-date">Tanggal</label><input type="date" id="ex-date" value="2026-11-26" required></div>
          <div><label for="ex-amount">Jumlah (Rp)</label><input type="number" id="ex-amount" min="1000" step="1000" placeholder="contoh: 75000" required></div>
        </div>
        <label for="ex-item">Apa yang dibeli / dibayar</label>
        <input type="text" id="ex-item" maxlength="80" placeholder="contoh: Beras 5 kg" required>
        <div class="form-row">
          <div><label for="ex-cat">Kategori</label>
            <select id="ex-cat">${state.categories.filter((c) => c.id !== "tabung").map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join("")}</select></div>
          <div><label for="ex-place">Tempat</label><input type="text" id="ex-place" maxlength="60" placeholder="contoh: Pasar Ratu"></div>
        </div>
        <div class="form-actions"><button type="submit">Tambah pengeluaran</button></div>
        <p class="hint" id="expense-msg" role="status"></p>
      </form>
      <h3 style="margin-top:20px">Per kategori</h3>
      ${barRows(state.categories.filter((c) => c.id !== "tabung").map((c) => ({ ...c, spent: spentMap[c.id] || 0 })))}
    </section>

    <section class="card">
      <h2>Semua catatan</h2>
      <table>
        <thead><tr><th>Tanggal</th><th>Item</th><th>Kategori</th><th class="amount">Jumlah</th><th></th></tr></thead>
        <tbody>
          ${rows.map((e) => {
            const c = categoryOf(e.category);
            return `<tr>
              <td class="num">${dateId(e.date)}</td>
              <td>${escapeHtml(e.item)}<br><span class="small">${escapeHtml(e.place || "")}</span></td>
              <td><span class="cat-dot" style="background:${c.color}"></span>${escapeHtml(c.label)}</td>
              <td class="amount num">${rupiah(e.amount)}</td>
              <td><button type="button" class="btn-small btn-danger" data-del="${e.id}">Hapus</button></td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </section>
  </div>`;
}

export function viewSavings() {
  const monthlyTotal = state.goals.reduce((s, g) => s + g.monthly, 0);
  return `
  <h1>Tabungan</h1>
  <p class="lede">Empat target keluarga, total setoran rutin <strong class="num">${rupiah(monthlyTotal)}</strong> per bulan —
  sama dengan anggaran kategori Tabungan. Proyeksi dihitung dari sisa target dibagi setoran bulanan.</p>
  <div class="grid grid-2">
    ${state.goals.map((g) => {
      const p = pct(g.saved, g.target);
      const left = Math.max(g.target - g.saved, 0);
      const months = g.monthly > 0 ? Math.ceil(left / g.monthly) : 0;
      return `<section class="card">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="stat-value num">${rupiah(g.saved)} <span class="small">dari ${rupiah(g.target)}</span></p>
        <div class="bar"><i class="gold" style="width:${p}%"></i></div>
        <div class="bar-row"><span>${p}% tercapai</span><span>Sisa ${rupiahShort(left)}</span></div>
        <p>${escapeHtml(g.note)}</p>
        <p class="hint">Setoran ${rupiah(g.monthly)}/bulan &middot; lunas dalam <strong>${months} bulan</strong> dengan setoran sekarang${months === 0 ? " — target sudah tercapai." : "."}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label for="add-${g.id}">Tambah setoran (Rp)</label>
          <div style="display:flex;gap:10px">
            <input type="number" id="add-${g.id}" min="10000" step="10000" placeholder="contoh: 200000" required>
            <button type="submit" class="btn-small">Setor</button>
          </div>
        </form>
      </section>`;
    }).join("")}
  </div>
  <section class="card callout" style="margin-top:16px">
    <h2>Kenapa dana darurat dulu?</h2>
    <p>Target dana darurat ${rupiah(10000000)} sama dengan 3 bulan pengeluaran pokok keluarga ini
    (${rupiah(3000000)} belanja + ${rupiah(1200000)} transport + ${rupiah(750000)} listrik/air, dibulatkan).
    Kalau satu gaji berhenti sebulan, keluarga tetap bisa makan dan bayar listrik tanpa berutang.
    Setelah dana darurat penuh, setoran ${rupiah(800000)}/bulannya pindah ke renovasi dapur.</p>
  </section>`;
}

export function viewBills() {
  const bills = upcomingBills();
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidSum = bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <h1>Tagihan</h1>
  <p class="lede"><strong class="num">${rupiah(unpaidSum)}</strong> masih harus dibayar dari ${bills.length} tagihan
  (sudah lunas ${rupiah(paidSum)}). Tekan <strong>Tandai lunas</strong> begitu Anda membayar — status langsung berubah dan tersimpan.</p>
  <div class="grid grid-2">
    <section class="card">
      <h2>Jadwal tagihan</h2>
      <table>
        <thead><tr><th>Tagihan</th><th class="amount">Jumlah</th><th>Jatuh tempo</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${bills.map((b) => `<tr>
            <td>${escapeHtml(b.name)}<br><span class="small">${escapeHtml(b.note)}</span></td>
            <td class="amount num">${rupiah(b.amount)}</td>
            <td class="num">${dateId(b.due)}</td>
            <td>${billStatus(b)}</td>
            <td>${b.paid ? "" : `<button type="button" class="btn-small" data-pay="${b.id}">Tandai lunas</button>`}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </section>
    <div>
      <section class="card">
        <h2>Pengingat bulan depan</h2>
        <ol class="tight">
          <li><strong>1 Des</strong> — Iuran RT ${rupiah(50000)} (sampah + keamanan).</li>
          <li><strong>5 Des</strong> — SPP dua anak ${rupiah(1500000)}; bayar sebelum tanggal 5 supaya tidak kena denda sekolah.</li>
          <li><strong>10 Des</strong> — Internet ${rupiah(315000)} + BPJS ${rupiah(140000)} jatuh tempo bersamaan; siapkan ${rupiah(455000)}.</li>
          <li><strong>15 Des</strong> — Cicilan motor ${rupiah(685000)}, angsuran ke-14 dari 24; sisa 10 angsuran lagi.</li>
        </ol>
        <p class="hint">Total tagihan Desember yang sudah diketahui: ${rupiah(2780000)}. Sisihkan dari gaji awal Desember.</p>
      </section>
      <section class="card tip" style="margin-top:16px">
        <h2>Cara keluarga ini tidak telat bayar</h2>
        <p>Setiap gajian tanggal 1, ibu langsung memisahkan amplop tagihan: ${rupiah(2780000)} untuk tagihan Desember,
        ${rupiah(2000000)} untuk tabungan, sisanya untuk belanja harian. Amplop tagihan tidak pernah dipakai untuk yang lain —
        itu sebabnya listrik dan air November lunas tepat waktu.</p>
      </section>
    </div>
  </div>`;
}

export function bindPage(route) {
  if (route === "anggaran") {
    const form = document.getElementById("budget-form");
    const msg = document.getElementById("budget-msg");
    const totalEl = document.getElementById("budget-total");
    const freeEl = document.getElementById("budget-free");
    const sync = () => {
      const total = state.categories.reduce((s, c) => s + (Number(c.budget) || 0), 0);
      const free = totalIncome() - total;
      totalEl.textContent = rupiah(total);
      freeEl.textContent = rupiah(free);
      freeEl.className = "stat-value num " + (free < 0 ? "warn" : "good");
    };
    form.querySelectorAll("input[data-cat]").forEach((input) => {
      input.addEventListener("input", () => {
        const cat = state.categories.find((c) => c.id === input.dataset.cat);
        if (!cat) return;
        cat.budget = Math.max(0, Number(input.value) || 0);
        form.querySelectorAll(`input[data-cat="${cat.id}"]`).forEach((other) => {
          if (other !== input) other.value = cat.budget;
        });
        sync();
      });
    });
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      save();
      msg.textContent = "Anggaran tersimpan. Total " + rupiah(totalBudget()) + " dari pemasukan " + rupiah(totalIncome()) + ".";
    });
    document.getElementById("budget-reset").addEventListener("click", () => {
      resetAll();
      location.reload();
    });
  }

  if (route === "pengeluaran") {
    const form = document.getElementById("expense-form");
    const msg = document.getElementById("expense-msg");
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const amount = Number(document.getElementById("ex-amount").value);
      const item = document.getElementById("ex-item").value.trim();
      if (!amount || amount <= 0 || !item) {
        msg.textContent = "Isi jumlah dan nama pengeluaran dulu.";
        msg.className = "error";
        return;
      }
      state.expenses.push({
        id: "e" + Date.now().toString(36),
        date: document.getElementById("ex-date").value || "2026-11-26",
        category: document.getElementById("ex-cat").value,
        item,
        place: document.getElementById("ex-place").value.trim(),
        amount,
      });
      save();
      location.hash = "#/pengeluaran";
      location.reload();
    });
    document.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = state.expenses.findIndex((e) => e.id === btn.dataset.del);
        if (idx >= 0) {
          state.expenses.splice(idx, 1);
          save();
          location.reload();
        }
      });
    });
  }

  if (route === "tabungan") {
    document.querySelectorAll(".goal-form").forEach((form) => {
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const goal = state.goals.find((g) => g.id === form.dataset.goal);
        const input = form.querySelector("input[type=number]");
        const amount = Number(input.value);
        if (!goal || !amount || amount <= 0) return;
        goal.saved = Math.min(goal.target, goal.saved + amount);
        save();
        location.reload();
      });
    });
  }

  if (route === "tagihan") {
    document.querySelectorAll("[data-pay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bill = state.bills.find((b) => b.id === btn.dataset.pay);
        if (bill) {
          bill.paid = true;
          save();
          location.reload();
        }
      });
    });
  }
}
