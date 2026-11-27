// Dompet Keluarga — store: loads the seed data, then keeps the user's edits
// in localStorage. Nothing leaves the browser.
import { HOUSEHOLD, CATEGORIES, EXPENSES, GOALS, BILLS } from "./data.js";

const KEY = "dompet-keluarga-v1";

function seed() {
  return {
    income: HOUSEHOLD.income.map((x) => ({ ...x })),
    categories: CATEGORIES.map((x) => ({ ...x })),
    expenses: EXPENSES.map((x) => ({ ...x })),
    goals: GOALS.map((x) => ({ ...x })),
    bills: BILLS.map((x) => ({ ...x })),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    const base = seed();
    return {
      income: Array.isArray(parsed.income) && parsed.income.length ? parsed.income : base.income,
      categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : base.categories,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : base.expenses,
      goals: Array.isArray(parsed.goals) ? parsed.goals : base.goals,
      bills: Array.isArray(parsed.bills) ? parsed.bills : base.bills,
    };
  } catch {
    return seed();
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the page keeps working for this visit.
  }
}

export function resetAll() {
  const fresh = seed();
  state.income = fresh.income;
  state.categories = fresh.categories;
  state.expenses = fresh.expenses;
  state.goals = fresh.goals;
  state.bills = fresh.bills;
  save();
}

export function totalIncome() {
  return state.income.reduce((s, x) => s + (Number(x.amount) || 0), 0);
}

export function totalBudget() {
  return state.categories.reduce((s, c) => s + (Number(c.budget) || 0), 0);
}

export function spentByCategory() {
  const out = {};
  for (const c of state.categories) out[c.id] = 0;
  for (const e of state.expenses) {
    if (out[e.category] !== undefined) out[e.category] += Number(e.amount) || 0;
  }
  return out;
}

export function totalSpent() {
  return state.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
}

export function categoryOf(id) {
  return state.categories.find((c) => c.id === id) || { id, label: id, color: "#6b7280", budget: 0 };
}
