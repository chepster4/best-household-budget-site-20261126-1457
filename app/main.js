// Dompet Keluarga — entrypoint: hash router. One page per route, every page
// reached by a link in the header nav or the footer.
import { viewHome, viewBudget, viewExpenses, viewSavings, viewBills, bindPage } from "./views.js";

const ROUTES = {
  "": { title: "Beranda", render: viewHome },
  anggaran: { title: "Anggaran", render: viewBudget },
  pengeluaran: { title: "Pengeluaran", render: viewExpenses },
  tabungan: { title: "Tabungan", render: viewSavings },
  tagihan: { title: "Tagihan", render: viewBills },
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES[hash] ? hash : "";
}

function render() {
  const route = currentRoute();
  const page = ROUTES[route];
  document.getElementById("view").innerHTML = page.render();
  document.title = "Dompet Keluarga — " + page.title + " | Anggaran Rumah Tangga November 2026";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.dataset.nav === "home" ? "" : a.dataset.nav;
    a.classList.toggle("active", key === route);
  });
  bindPage(route);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
