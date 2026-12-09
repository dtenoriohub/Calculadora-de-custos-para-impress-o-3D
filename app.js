/* Calculadora de custo e preço de venda para impressões 3D (FDM) */

const PRINTERS = [
  { id: "ender3",        name: "Creality Ender-3",              watts: 120, note: "FDM · 220×220×250 mm" },
  { id: "ender3pro",     name: "Creality Ender-3 Pro",          watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "ender3v2",      name: "Creality Ender-3 V2",           watts: 180, note: "FDM · 220×220×250 mm" },
  { id: "ender3v2neo",   name: "Creality Ender-3 V2 Neo",       watts: 200, note: "FDM · 220×220×250 mm" },
  { id: "ender3se",      name: "Creality Ender-3 SE",           watts: 200, note: "FDM · 220×220×250 mm" },
  { id: "ender3ke",      name: "Creality Ender-3 KE",           watts: 230, note: "FDM · alta velocidade" },
  { id: "ender3v3",      name: "Creality Ender-3 V3",           watts: 250, note: "FDM · CoreXZ" },
  { id: "ender3v3se",    name: "Creality Ender-3 V3 SE",        watts: 250, note: "FDM · 220×220×250 mm" },
  { id: "ender3v3ke",    name: "Creality Ender-3 V3 KE",        watts: 280, note: "FDM · alta velocidade" },
  { id: "ender3v3plus",  name: "Creality Ender-3 V3 Plus",      watts: 350, note: "FDM · 300×300×330 mm" },
  { id: "ender3max",     name: "Creality Ender-3 Max",          watts: 350, note: "FDM · 300×300×340 mm" },
  { id: "ender5",        name: "Creality Ender-5",              watts: 200, note: "FDM · 220×220×300 mm" },
  { id: "ender5plus",    name: "Creality Ender-5 Plus",         watts: 300, note: "FDM · 350×350×400 mm" },
  { id: "ender6",        name: "Creality Ender-6",              watts: 300, note: "FDM · 250×250×400 mm" },
  { id: "ender7",        name: "Creality Ender-7",              watts: 350, note: "FDM · alta velocidade" },
  { id: "enders1",       name: "Creality Ender-S1 / Ender-8",   watts: 350, note: "FDM · alta velocidade" },
  { id: "k1",            name: "Creality K1",                   watts: 350, note: "FDM · CoreXY · alta velocidade" },
  { id: "k1max",         name: "Creality K1 Max",               watts: 450, note: "FDM · CoreXY · 300×300×300 mm" },
  { id: "cr10",          name: "Creality CR-10",                watts: 250, note: "FDM · 300×300×400 mm" },
  { id: "cr10v3",        name: "Creality CR-10 V3",             watts: 300, note: "FDM · 300×300×400 mm" },
  { id: "cr10smartpro",  name: "Creality CR-10 Smart Pro",      watts: 350, note: "FDM · 300×300×400 mm" },
  { id: "cr6se",         name: "Creality CR-6 SE",              watts: 250, note: "FDM · 235×235×250 mm" },
  { id: "cr10sprov2",    name: "Creality CR-10S Pro V2",        watts: 350, note: "FDM · 300×300×400 mm" },
  { id: "cr200b",        name: "Creality CR-200B",              watts: 500, note: "FDM · 200×200×300 mm · dupla extrusão" },
  { id: "cr300b",        name: "Creality CR-300B",              watts: 600, note: "FDM · 300×300×400 mm · dupla extrusão" },
  { id: "custom",        name: "Outra impressora (personalizado)", watts: 250, note: "Informe o consumo médio manualmente" }
];

const MATERIALS = [
  { id: "pla",       name: "PLA Basic",                price: 89.90 },
  { id: "plaht",     name: "PLA Premium HT High Speed", price: 119.90 },
  { id: "abs",       name: "ABS Premium",              price: 99.90 },
  { id: "petg",      name: "PETG",                      price: 109.90 },
  { id: "plasilk",   name: "PLA Silk",                  price: 129.90 },
  { id: "tpuflex",   name: "TPU Flexível",              price: 149.90 },
  { id: "custom",    name: "Outro material (manual)",   price: 89.90 }
];

const DEFAULTS = {
  printer: "ender3v3ke", watts: "280",
  material: "pla", filamentPrice: "89,90", grams: "150",
  hours: "5", minutes: "30", kwh: "0,90",
  labor: "0", fixedCost: "0", failure: "5",
  shippingToggle: false, packaging: "0", freight: "0", freightMode: "pass",
  profitMode: "percent", profit: "30", taxes: "0"
};

const STORAGE_KEY = "calc-impressao-3d-v1";

const $ = (id) => document.getElementById(id);
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const money = (v) => brl.format(v || 0);
const pct = (v) => `${(v || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

function parseNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  let s = String(value ?? "").trim().replace(/[^\d.,-]/g, "");
  if (!s) return 0;
  const comma = s.lastIndexOf(",");
  const dot = s.lastIndexOf(".");
  if (comma > -1 && dot > -1) {
    s = comma > dot ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  } else if (comma > -1) {
    s = (s.match(/,/g) || []).length > 1 ? s.replace(/,/g, "") : s.replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, "");
  } else if ((s.match(/\./g) || []).length > 1) {
    s = s.replace(/\./g, "");
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

const nonNeg = (id) => Math.max(0, parseNumber($(id).value));
const clamp = (v, max) => Math.min(Math.max(v, 0), max);

/* ---------------- Preenchimento dos selects ---------------- */

function fillSelects() {
  const printer = $("printer");
  PRINTERS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    printer.appendChild(opt);
  });

  const material = $("material");
  MATERIALS.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.name;
    material.appendChild(opt);
  });
}

/* ---------------- Estado da interface ---------------- */

let profitMode = "percent";

function applyPrinter(id) {
  const p = PRINTERS.find((x) => x.id === id) || PRINTERS[0];
  $("watts").value = String(p.watts);
  $("printerInfo").textContent = p.note;
  $("wattsHint").textContent = `Consumo médio de ${p.name.replace("Creality ", "")}: ${p.watts} W (preenchido automaticamente)`;
  calculate();
}

function applyMaterial(id) {
  const m = MATERIALS.find((x) => x.id === id) || MATERIALS[0];
  $("filamentPrice").value = m.price.toFixed(2).replace(".", ",");
  calculate();
}

function setActive(container, value) {
  container.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b.dataset.value === String(value));
  });
}

function setProfitMode(mode) {
  profitMode = mode;
  setActive($("profitMode"), mode);
  const isPercent = mode === "percent";
  $("profitUnit").textContent = isPercent ? "%" : "R$";
  $("profitSuffix").textContent = isPercent ? "%" : "R$";
  $("profitChips").hidden = !isPercent;
  calculate();
}

function setFreightMode(mode) {
  document.querySelectorAll('input[name="freightMode"]').forEach((r) => {
    r.checked = r.value === mode;
  });
  calculate();
}

/* ---------------- Cálculo ---------------- */

function calculate() {
  const hours = nonNeg("hours") + nonNeg("minutes") / 60;
  const watts = nonNeg("watts");
  const grams = nonNeg("grams");
  const priceKg = nonNeg("filamentPrice");
  const kwh = nonNeg("kwh");
  const failure = clamp(nonNeg("failure"), 99);
  const taxes = clamp(nonNeg("taxes"), 99);
  const shipping = $("shippingToggle").checked;
  const passFreight = shipping && document.querySelector('input[name="freightMode"]:checked')?.value === "pass";
  const freight = shipping ? nonNeg("freight") : 0;

  const filament = (priceKg / 1000) * grams;
  const energy = (watts * hours / 1000) * kwh;
  const base = filament + energy;
  const failures = base * (failure / (100 - failure));
  const labor = nonNeg("labor");
  const fixed = nonNeg("fixedCost");
  const packaging = shipping ? nonNeg("packaging") : 0;
  const freightInCost = !passFreight ? freight : 0;

  const totalCost = base + failures + labor + fixed + packaging + freightInCost;
  const profitValue = profitMode === "percent"
    ? totalCost * (nonNeg("profit") / 100)
    : nonNeg("profit");
  const subtotal = totalCost + profitValue;
  const taxValue = subtotal * (taxes / (100 - taxes));
  const finalPrice = subtotal + taxValue + (passFreight ? freight : 0);
  const margin = finalPrice > 0 ? (profitValue / finalPrice) * 100 : 0;

  $("finalPrice").textContent = money(finalPrice);
  $("totalCost").textContent = money(totalCost);
  $("profitValue").textContent = money(profitValue);
  $("margin").textContent = pct(margin);

  const detail = [`Custo ${money(totalCost)}`, `lucro ${money(profitValue)}`];
  if (taxValue > 0) detail.push(`taxas ${money(taxValue)}`);
  if (passFreight && freight > 0) detail.push(`${money(freight)} de frete repassado`);
  $("priceSub").textContent = `${detail.join(" · ")}.`;

  const parts = [
    ["Filamento", filament, "#ff6b4a"],
    ["Energia", energy, "#ffb35c"],
    ["Falhas", failures, "#ffd97a"],
    ["Mão de obra", labor, "#5fd39a"],
    ["Custos fixos", fixed, "#6da8ff"],
    ["Embalagem", packaging, "#a08cff"],
    ["Frete (custo)", freightInCost, "#d787cc"],
    ["Lucro", profitValue, "#4ede9a"],
    ["Taxas", taxValue, "#90a4bf"],
    ["Frete (repasse)", passFreight ? freight : 0, "#7f93ad"]
  ].filter(([, value]) => value > 0.004);

  const sum = parts.reduce((acc, [, v]) => acc + v, 0) || 1;
  $("stack").innerHTML = parts.map(([label, value, color]) =>
    `<span title="${label}: ${money(value)}" style="width:${(value / sum) * 100}%;background:${color}"></span>`
  ).join("");
  $("legend").innerHTML = parts.map(([label, , color]) =>
    `<div><i style="background:${color}"></i>${label}</div>`
  ).join("");

  const rows = [
    ["Filamento", filament], ["Energia", energy], ["Reserva para falhas", failures],
    ["Mão de obra", labor], ["Custos fixos", fixed],
    ["Embalagem", packaging], ["Frete (no custo)", freightInCost]
  ].filter(([, v]) => v > 0.004);

  const list = rows.map(([label, v]) => `<li><span>${label}</span><strong>${money(v)}</strong></li>`).join("");
  const extras = [
    taxValue > 0 ? `<li class="muted"><span>Taxas e impostos</span><strong>${money(taxValue)}</strong></li>` : "",
    passFreight && freight > 0 ? `<li class="muted"><span>Frete repassado (sem lucro)</span><strong>${money(freight)}</strong></li>` : ""
  ].join("");
  $("breakdownList").innerHTML = list
    ? `${list}<li class="total"><span>Custo total</span><strong>${money(totalCost)}</strong></li>${extras}`
    : `<li class="muted">Preencha os campos para ver o detalhamento.</li>`;

  save();
}

/* ---------------- Persistência ---------------- */

let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const data = {};
    document.querySelectorAll("#calculator input, #calculator select").forEach((el) => {
      if (el.type === "radio") return;
      data[el.id] = el.type === "checkbox" ? el.checked : el.value;
    });
    data.profitMode = profitMode;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      $("savedNote").textContent = "Valores salvos neste navegador";
    } catch (_) { /* armazenamento indisponível */ }
  }, 250);
}

function load() {
  let data;
  try { data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (_) { data = null; }
  const values = { ...DEFAULTS, ...(data || {}) };

  Object.entries(values).forEach(([key, value]) => {
    if (key === "profitMode" || key === "freightMode") return;
    const el = $(key);
    if (!el) return;
    if (el.type === "checkbox") el.checked = !!value;
    else el.value = String(value);
  });

  profitMode = values.profitMode === "fixed" ? "fixed" : "percent";
  setProfitMode(profitMode);
  setFreightMode(values.freightMode || "pass");
  $("shippingFields").classList.toggle("open", $("shippingToggle").checked);
  const p = PRINTERS.find((x) => x.id === $("printer").value) || PRINTERS[0];
  $("printerInfo").textContent = p.note;
  $("wattsHint").textContent = `Consumo médio de ${p.name.replace("Creality ", "")}: ${p.watts} W (preenchido automaticamente)`;
  calculate();
}

/* ---------------- Cópia do resumo ---------------- */

async function copySummary() {
  const text = [
    "Orçamento de impressão 3D",
    `Impressora: ${PRINTERS.find((p) => p.id === $("printer").value)?.name || "—"}`,
    `Material: ${MATERIALS.find((m) => m.id === $("material").value)?.name || "—"} · ${$("grams").value || "0"} g`,
    `Tempo: ${$("hours").value || "0"}h ${$("minutes").value || "0"}min`,
    `Custo total: ${$("totalCost").textContent}`,
    `Lucro: ${$("profitValue").textContent}`,
    `Preço sugerido: ${$("finalPrice").textContent}`,
    `Margem real: ${$("margin").textContent}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  $("copyStatus").textContent = "Resumo copiado!";
  setTimeout(() => { $("copyStatus").textContent = ""; }, 2500);
}

/* ---------------- Eventos ---------------- */

function bindEvents() {
  const form = $("calculator");
  form.addEventListener("input", calculate);
  form.addEventListener("change", calculate);
  form.addEventListener("submit", (e) => e.preventDefault());

  $("printer").addEventListener("change", () => applyPrinter($("printer").value));
  $("material").addEventListener("change", () => applyMaterial($("material").value));
  $("watts").addEventListener("input", () => {
    $("wattsHint").textContent = "Valor de consumo ajustado manualmente";
  });

  $("profitMode").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) setProfitMode(btn.dataset.value);
  });

  document.querySelectorAll(".chips").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      $(group.dataset.target).value = btn.dataset.value.replace(".", ",");
      calculate();
    });
  });

  $("shippingToggle").addEventListener("change", () => {
    $("shippingFields").classList.toggle("open", $("shippingToggle").checked);
    calculate();
  });

  $("calculate").addEventListener("click", calculate);
  $("copy").addEventListener("click", copySummary);

  $("clear").addEventListener("click", () => {
    document.querySelectorAll("#calculator input[type='text']").forEach((el) => { el.value = ""; });
    $("shippingToggle").checked = false;
    $("shippingFields").classList.remove("open");
    $("wattsHint").textContent = "Informe o consumo médio da sua impressora";
    setProfitMode("percent");
    setFreightMode("pass");
    $("savedNote").textContent = "Campos limpos";
    calculate();
  });

  $("reset").addEventListener("click", () => {
    Object.entries(DEFAULTS).forEach(([key, value]) => {
      if (key === "profitMode") return;
      const el = $(key);
      if (!el) return;
      if (el.type === "checkbox") el.checked = !!value;
      else el.value = String(value);
    });
    setProfitMode("percent");
    setFreightMode(DEFAULTS.freightMode);
    $("shippingFields").classList.remove("open");
    const p = PRINTERS.find((x) => x.id === $("printer").value) || PRINTERS[0];
    $("printerInfo").textContent = p.note;
    $("wattsHint").textContent = `Consumo médio de ${p.name.replace("Creality ", "")}: ${p.watts} W (preenchido automaticamente)`;
    $("savedNote").textContent = "Valores padrão restaurados";
    calculate();
  });
}

/* ---------------- Inicialização ---------------- */

fillSelects();
bindEvents();
load();
