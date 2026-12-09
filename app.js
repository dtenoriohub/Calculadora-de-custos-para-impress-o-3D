/* Calculadora de custo e preço de venda para impressões 3D (FDM) */

const PRINTERS = [
  /* Creality */
  { id: "ender3",        brand: "Creality", name: "Creality Ender-3",              watts: 120, note: "FDM · 220×220×250 mm" },
  { id: "ender3pro",     brand: "Creality", name: "Creality Ender-3 Pro",          watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "ender3v2",      brand: "Creality", name: "Creality Ender-3 V2",           watts: 180, note: "FDM · 220×220×250 mm" },
  { id: "ender3v2neo",   brand: "Creality", name: "Creality Ender-3 V2 Neo",       watts: 200, note: "FDM · 220×220×250 mm" },
  { id: "ender3se",      brand: "Creality", name: "Creality Ender-3 SE",           watts: 200, note: "FDM · 220×220×250 mm" },
  { id: "ender3ke",      brand: "Creality", name: "Creality Ender-3 KE",           watts: 230, note: "FDM · alta velocidade" },
  { id: "ender3v3",      brand: "Creality", name: "Creality Ender-3 V3",           watts: 250, note: "FDM · CoreXZ" },
  { id: "ender3v3se",    brand: "Creality", name: "Creality Ender-3 V3 SE",        watts: 250, note: "FDM · 220×220×250 mm" },
  { id: "ender3v3ke",    brand: "Creality", name: "Creality Ender-3 V3 KE",        watts: 280, note: "FDM · alta velocidade" },
  { id: "ender3v3plus",  brand: "Creality", name: "Creality Ender-3 V3 Plus",      watts: 350, note: "FDM · 300×300×330 mm" },
  { id: "ender3max",     brand: "Creality", name: "Creality Ender-3 Max",          watts: 350, note: "FDM · 300×300×340 mm" },
  { id: "ender5",        brand: "Creality", name: "Creality Ender-5",              watts: 200, note: "FDM · 220×220×300 mm" },
  { id: "ender5plus",    brand: "Creality", name: "Creality Ender-5 Plus",         watts: 300, note: "FDM · 350×350×400 mm" },
  { id: "ender6",        brand: "Creality", name: "Creality Ender-6",              watts: 300, note: "FDM · 250×250×400 mm" },
  { id: "ender7",        brand: "Creality", name: "Creality Ender-7",              watts: 350, note: "FDM · alta velocidade" },
  { id: "enders1",       brand: "Creality", name: "Creality Ender-S1 / Ender-8",   watts: 350, note: "FDM · alta velocidade" },
  { id: "k1",            brand: "Creality", name: "Creality K1",                   watts: 350, note: "FDM · CoreXY · alta velocidade" },
  { id: "k1max",         brand: "Creality", name: "Creality K1 Max",               watts: 450, note: "FDM · CoreXY · 300×300×300 mm" },
  { id: "cr10",          brand: "Creality", name: "Creality CR-10",                watts: 250, note: "FDM · 300×300×400 mm" },
  { id: "cr10v3",        brand: "Creality", name: "Creality CR-10 V3",             watts: 300, note: "FDM · 300×300×400 mm" },
  { id: "cr10smartpro",  brand: "Creality", name: "Creality CR-10 Smart Pro",      watts: 350, note: "FDM · 300×300×400 mm" },
  { id: "cr6se",         brand: "Creality", name: "Creality CR-6 SE",              watts: 250, note: "FDM · 235×235×250 mm" },
  { id: "cr10sprov2",    brand: "Creality", name: "Creality CR-10S Pro V2",        watts: 350, note: "FDM · 300×300×400 mm" },
  { id: "cr200b",        brand: "Creality", name: "Creality CR-200B",              watts: 500, note: "FDM · 200×200×300 mm · dupla extrusão" },
  { id: "cr300b",        brand: "Creality", name: "Creality CR-300B",              watts: 600, note: "FDM · 300×300×400 mm · dupla extrusão" },

  /* Anycubic (linha Kobra) */
  { id: "kobra",         brand: "Anycubic", name: "Anycubic Kobra",                watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "kobrago",       brand: "Anycubic", name: "Anycubic Kobra Go",             watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "kobraneo",      brand: "Anycubic", name: "Anycubic Kobra Neo",            watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "kobraplus",     brand: "Anycubic", name: "Anycubic Kobra Plus",           watts: 200, note: "FDM · 300×300×350 mm" },
  { id: "kobramax",      brand: "Anycubic", name: "Anycubic Kobra Max",            watts: 250, note: "FDM · 400×400×450 mm" },
  { id: "kobra2",        brand: "Anycubic", name: "Anycubic Kobra 2",              watts: 180, note: "FDM · alta velocidade · 220×220×250 mm" },
  { id: "kobra2neo",     brand: "Anycubic", name: "Anycubic Kobra 2 Neo",          watts: 150, note: "FDM · 220×220×250 mm" },
  { id: "kobra2pro",     brand: "Anycubic", name: "Anycubic Kobra 2 Pro",          watts: 180, note: "FDM · alta velocidade · 220×220×250 mm" },
  { id: "kobra2plus",    brand: "Anycubic", name: "Anycubic Kobra 2 Plus",         watts: 200, note: "FDM · 320×320×400 mm" },
  { id: "kobra2max",     brand: "Anycubic", name: "Anycubic Kobra 2 Max",          watts: 250, note: "FDM · 420×420×500 mm" },
  { id: "kobra3",        brand: "Anycubic", name: "Anycubic Kobra 3",              watts: 200, note: "FDM · multicaixa · 250×250×260 mm" },
  { id: "kobra3max",     brand: "Anycubic", name: "Anycubic Kobra 3 Max",          watts: 250, note: "FDM · multicaixa · 420×420×500 mm" },
  { id: "kobraX",        brand: "Anycubic", name: "Anycubic Kobra X",              watts: 220, note: "FDM · 4 cores nativas · 260×260×260 mm" },
  { id: "kobras1",       brand: "Anycubic", name: "Anycubic Kobra S1",             watts: 250, note: "FDM · CoreXY · 250×250×250 mm" },
  { id: "kobras1max",    brand: "Anycubic", name: "Anycubic Kobra S1 Max",         watts: 300, note: "FDM · CoreXY · câmara aquecida · 350×350×350 mm" },

  /* Bambu Lab */
  { id: "bambuA1mini",   brand: "Bambu Lab", name: "Bambu Lab A1 mini",             watts: 80,  note: "FDM · 180×180×180 mm" },
  { id: "bambuA1",       brand: "Bambu Lab", name: "Bambu Lab A1",                 watts: 95,  note: "FDM · 256×256×256 mm" },
  { id: "bambuA2L",      brand: "Bambu Lab", name: "Bambu Lab A2L",                watts: 145, note: "FDM · 330×320×325 mm" },
  { id: "bambuP1P",      brand: "Bambu Lab", name: "Bambu Lab P1P",                watts: 110, note: "FDM · CoreXY · 256×256×256 mm" },
  { id: "bambuP1S",      brand: "Bambu Lab", name: "Bambu Lab P1S",                watts: 105, note: "FDM · CoreXY · 256×256×256 mm" },
  { id: "bambuP2S",      brand: "Bambu Lab", name: "Bambu Lab P2S",                watts: 200, note: "FDM · CoreXY · 256×256×256 mm" },
  { id: "bambuX1C",      brand: "Bambu Lab", name: "Bambu Lab X1 Carbon",          watts: 105, note: "FDM · CoreXY · 256×256×256 mm" },
  { id: "bambuX1E",      brand: "Bambu Lab", name: "Bambu Lab X1E",                watts: 185, note: "FDM · CoreXY · câmara aquecida · 300×300×300 mm" },
  { id: "bambuX2D",      brand: "Bambu Lab", name: "Bambu Lab X2D",                watts: 250, note: "FDM · CoreXY · dupla extrusão · 256×256×260 mm" },
  { id: "bambuH2S",      brand: "Bambu Lab", name: "Bambu Lab H2S",                watts: 200, note: "FDM · CoreXY · 340×320×340 mm" },
  { id: "bambuH2D",      brand: "Bambu Lab", name: "Bambu Lab H2D",                watts: 197, note: "FDM · CoreXY · dupla extrusão · 350×320×325 mm" },
  { id: "bambuH2C",      brand: "Bambu Lab", name: "Bambu Lab H2C",                watts: 200, note: "FDM · CoreXY · 330×320×325 mm" },

  /* Outros */
  { id: "custom",        brand: "Outros",   name: "Outra impressora (personalizado)", watts: 250, note: "Informe o consumo médio manualmente" }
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

function printerModel(p) {
  const prefix = `${p.brand} `;
  return p.name.startsWith(prefix) ? p.name.slice(prefix.length) : p.name;
}

function printerHint(p) {
  return `Consumo médio de ${printerModel(p)}: ${p.watts} W (preenchido automaticamente)`;
}

/* ---------------- Preenchimento dos selects ---------------- */

function fillSelects() {
  const printer = $("printer");
  const brands = [...new Set(PRINTERS.map((p) => p.brand))];

  brands.forEach((brand) => {
    const group = document.createElement("optgroup");
    group.label = brand;
    PRINTERS.filter((p) => p.brand === brand).forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      group.appendChild(opt);
    });
    printer.appendChild(group);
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
  $("wattsHint").textContent = printerHint(p);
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
  $("wattsHint").textContent = printerHint(p);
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
    $("wattsHint").textContent = printerHint(p);
    $("savedNote").textContent = "Valores padrão restaurados";
    calculate();
  });
}

/* ---------------- Inicialização ---------------- */

fillSelects();
bindEvents();
load();
