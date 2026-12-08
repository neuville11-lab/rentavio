
const $ = (id) => document.getElementById(id);
const sources = ["Surebets", "Promociones", "Ventas", "Otros"];
const colors = { Surebets: "#346b5d", Promociones: "#99601f", Ventas: "#526c87", Otros: "#696371" };
const currency = (cents) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format((cents || 0) / 100);
const formatMonth = (key) => new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(new Date(`${key}-15T12:00:00`));
const formatDate = (value) => new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${value}T12:00:00`));
const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const key = "rentavio-ganancias-v1";
let selectedMonth = monthKey(new Date()), entries = [], salesItems = [], activeSource = "Todos", activeSalesFilter = "all", busy = false, entryEdit = null, saleEdit = null;
let state={entries:[],sales:[]}, client=null, user=null, revision=0, epoch=0, savingCloud=false;
const validDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
const validId = x => typeof x === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(x);
const cents = (n) => Number.isInteger(n) && Math.abs(n) <= 1000000000;
const note = x => typeof x === "string" && x.length <= 300;
const title = x => typeof x === "string" && x.trim().length > 0 && x.length <= 100;
const entryOk = x => x && validId(x.id) && validDate(x.date) && sources.includes(x.source) && title(x.title) && note(x.note) && cents(x.amountCents) && x.amountCents !== 0 && ["settled","pending"].includes(x.status);
const saleOk = x => x && validId(x.id) && title(x.title) && note(x.note) && validDate(x.purchaseDate) && [x.purchaseCents,x.expectedCents,x.saleCents,x.promotionCents].every(n=>cents(n)&&n>=0) && (x.status==="active" ? x.expectedCents>0 && x.saleCents===0 && x.saleDate==="" : x.status==="sold" && x.saleCents>0 && validDate(x.saleDate) && x.saleDate>=x.purchaseDate);
function validate(data) {
 if(!data || !Array.isArray(data.entries)||!Array.isArray(data.sales)||data.entries.length+data.sales.length>20000||!data.entries.every(entryOk)||!data.sales.every(saleOk)||new Set(data.entries.map(x=>x.id)).size!==data.entries.length||new Set(data.sales.map(x=>x.id)).size!==data.sales.length) throw Error("La copia no tiene un formato válido de Rentavio.");
}
const blank=()=>({entries:[],sales:[]});
async function commit(next){
 if(!user||!client)throw Error("Inicia sesión con Google antes de guardar.");
 if(savingCloud)throw Error("Ya se está guardando otro cambio.");
 validate(next);
 if(new TextEncoder().encode(JSON.stringify(next)).length>3900000)throw Error("La copia es demasiado grande.");
 const id=user.id, generation=epoch, prev=revision;
 savingCloud=true;
 try{
  const table=client.from("rentavio_ganancias");
  const op=prev===0?table.insert({user_id:id,payload:next,revision:1}):table.update({payload:next,revision:prev+1}).eq("user_id",id).eq("revision",prev);
  const {data,error}=await op.select("revision").maybeSingle();
  if(error?.code==="23505"||(!error&&!data))throw Error("Los datos cambiaron en otro dispositivo. Recarga antes de guardar.");
  if(error)throw Error("No se pudo guardar en tu cuenta. Revisa la conexión.");
  if(generation!==epoch||user?.id!==id)return;
  revision=Number(data.revision);state=next;hydrate();
 }finally{savingCloud=false;}
}
async function update(bucket,item,id){
 const next=state[bucket].filter(x=>x.id!==id);if(item)next.push(item);
 await commit({...state,[bucket]:next});
}
function hydrate(){
 salesItems=state.sales.slice().sort((a,b)=>b.purchaseDate.localeCompare(a.purchaseDate));
 entries=[...state.entries,...salesItems.filter(x=>x.status==="sold").map(x=>({id:"sale:"+x.id,date:x.saleDate,source:"Ventas",title:x.title,note:x.note,amountCents:saleProfit(x),status:"settled",fromSale:true}))].sort((a,b)=>b.date.localeCompare(a.date));
 render(); renderSales();
}
const confirmed = rows => rows.filter(x=>x.status!=="pending");
const sum = rows => confirmed(rows).reduce((n,x)=>n+x.amountCents,0);
const editButtons=(x,sale)=>`<button type="button" class="g-edit" data-edit-${sale?"sale":"entry"}="${escapeHtml(x.id)}" aria-label="Editar ${escapeHtml(x.title)}">Editar</button>`;
function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }
function toast(message) { $("toast").textContent = message; show("toast"); window.setTimeout(() => hide("toast"), 2800); }
function showLoginError(message) { $("login-error").textContent = message; show("login-error"); }
function localDate(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
function offsetMonth(key, offset) { const date = new Date(`${key}-15T12:00:00`); date.setMonth(date.getMonth()+offset); return monthKey(date); }
function monthBounds(key) { const start = new Date(`${key}-01T12:00:00`); const end = new Date(start); end.setMonth(end.getMonth()+1); return { start: localDate(start), end: localDate(end) }; }
function daysBetween(start, end) { return Math.max(0, Math.round((new Date(`${end}T12:00:00`) - new Date(`${start}T12:00:00`)) / 86400000)); }
function saleProfit(item) { return (item.status === "sold" ? item.saleCents : item.expectedCents) - item.purchaseCents - item.promotionCents; }

function openSaleModal(id = null) {
  saleEdit = typeof id === "string" ? state.sales.find(x=>x.id===id) || null : null;
  const form = $("sale-form"); form.reset();
  form.elements.purchaseDate.value = saleEdit?.purchaseDate || localDate(new Date());
  form.elements.promotion.value = saleEdit ? saleEdit.promotionCents/100 : 0;
  if(saleEdit){
    form.elements.title.value=saleEdit.title; form.elements.note.value=saleEdit.note;
    form.elements.status.value=saleEdit.status; form.elements.purchase.value=saleEdit.purchaseCents/100;
    form.elements.expected.value=saleEdit.expectedCents/100; form.elements.salePrice.value=saleEdit.saleCents/100;
    form.elements.saleDate.value=saleEdit.saleDate;
  }
  $("sale-modal-title").textContent=saleEdit?"Editar artículo":"Añadir artículo";
  hide("sale-form-error"); syncSaleStatus(); updateSalePreview(); show("sale-modal"); form.elements.title.focus();
}
function closeSaleModal() { hide("sale-modal"); }
function syncSaleStatus() {
  const sold = $("sale-status").value === "sold";
  $("sold-fields").classList.toggle("hidden", !sold);
  $("sale-form").elements.expected.required = !sold;
  $("sale-form").elements.salePrice.required = sold;
  $("sale-form").elements.saleDate.required = sold;
  if (sold && !$("sale-form").elements.saleDate.value) $("sale-form").elements.saleDate.value = localDate(new Date());
}
function updateSalePreview() {
  const form = $("sale-form").elements;
  const status = form.status.value;
  const basis = Number(status === "sold" ? form.salePrice.value : form.expected.value) || 0;
  const profit = Math.round(basis * 100) - Math.round((Number(form.purchase.value) || 0) * 100) - Math.round((Number(form.promotion.value) || 0) * 100);
  const box = $("sale-profit-preview");
  box.classList.toggle("loss", profit < 0);
  box.querySelector("span").textContent = status === "sold" ? "BENEFICIO REAL" : "BENEFICIO POTENCIAL";
  box.querySelector("strong").textContent = `${profit < 0 ? "−" : "+"}${currency(Math.abs(profit))}`;
  box.querySelector("small").textContent = status === "sold" ? "venta real − compra − gastos" : "estimado de venta − compra − gastos";
}

function render() {
  const thisMonth = entries.filter((entry) => entry.date.startsWith(selectedMonth));
  const total = sum(thisMonth);
  const previousMonth = offsetMonth(selectedMonth, -1);
  const previousTotal = sum(entries.filter((entry) => entry.date.startsWith(previousMonth)));
  $("month-label").textContent = formatMonth(selectedMonth);
  $("gain-today").textContent = " · Hoy: " + currency(sum(entries.filter(x=>x.date===localDate(new Date()))));
  $("total-value").textContent = currency(total);
  $("count-value").textContent = String(thisMonth.length);
  $("count-caption").textContent = thisMonth.length === 1 ? "movimiento este mes" : "movimientos este mes";
  $("average-value").textContent = currency(confirmed(thisMonth).length ? Math.round(total / confirmed(thisMonth).length) : 0);
  const chip = $("change-chip");
  chip.textContent = previousTotal > 0 ? `${total >= previousTotal ? "+" : ""}${Math.round((total - previousTotal) / previousTotal * 100)}%` : (total ? "NUEVO" : "—");
  chip.style.background = total >= previousTotal ? "var(--lime)" : "#ffb2a1";
  $("count-dots").innerHTML = Array.from({ length: Math.min(thisMonth.length, 14) }, () => "<i></i>").join("");
  $("pending-amount").textContent = thisMonth.some(x=>x.status==="pending") ? `Pendiente de confirmar: ${currency(thisMonth.filter(x=>x.status==="pending").reduce((n,x)=>n+x.amountCents,0))}` : ""; renderChart(); renderSources(confirmed(thisMonth)); renderRows(thisMonth);
}

function renderChart() {
  const months = Array.from({ length: 6 }, (_, index) => offsetMonth(selectedMonth, index - 5));
  const totals = months.map((month) => sum(entries.filter((entry) => entry.date.startsWith(month))));
  const max = Math.max(...totals.map(Math.abs), 100);
  $("chart").innerHTML = months.map((month, i) => {
    const height = totals[i] ? Math.max(7, Math.abs(totals[i]) / max * 100) : 3;
    const label = new Intl.DateTimeFormat("es-ES", { month: "short" }).format(new Date(`${month}-15T12:00:00`)).replace(".", "");
    return `<button type="button" class="bar-column ${month === selectedMonth ? "current" : ""}" data-month="${month}" aria-label="Ver ${escapeHtml(formatMonth(month))}: ${escapeHtml(currency(totals[i]))}"><div class="bar-track"><div class="bar ${month === selectedMonth ? "current" : ""} ${totals[i]<0?"g-negative":""}" style="height:${height}%"><span class="bar-value">${escapeHtml(currency(totals[i]))}</span></div></div><span class="bar-month">${escapeHtml(label)}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-month]").forEach((bar) => bar.addEventListener("click", () => { selectedMonth = bar.dataset.month; void loadEntries().catch((error) => toast(error.message)); }));
  $("chart-total").textContent = currency(totals.reduce((sum, amount) => sum + amount, 0));
}

function renderSources(rows) {
  const amounts = Object.fromEntries(sources.map((source) => [source, rows.filter((entry) => entry.source === source).reduce((sum, entry) => sum + entry.amountCents, 0)]));
  const active = sources.filter((source) => amounts[source] !== 0);
  const total = active.reduce((n,k)=>n+Math.abs(amounts[k]),0);
  $("source-list").innerHTML = active.map((source) => {
    const percent = total ? Math.round(Math.abs(amounts[source]) / total * 100) : 0;
    return `<button type="button" class="source-row source-filter-row ${activeSource === source ? "source-selected" : ""}" data-source-filter="${escapeHtml(source)}" aria-pressed="${activeSource === source}"><span class="source-name"><i style="background:${colors[source]}"></i>${escapeHtml(source === "Ventas" ? "Ventas online" : source)}</span><span class="source-track"><span class="source-fill" style="display:block;width:${percent}%;background:${colors[source]}"></span></span><span class="source-amount">${escapeHtml(currency(amounts[source]))}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-source-filter]").forEach((sourceButton) => sourceButton.addEventListener("click", () => { activeSource = activeSource === sourceButton.dataset.sourceFilter ? "Todos" : sourceButton.dataset.sourceFilter; render(); document.getElementById("movimientos").scrollIntoView({ behavior: "smooth", block: "start" }); }));
  if (active.length) { show("source-list"); hide("source-empty"); } else { hide("source-list"); show("source-empty"); }
}

function renderRows(rows) {
  const queryText = $("search").value.trim().toLocaleLowerCase("es-ES");
  const shown = rows.filter((entry) => (activeSource === "Todos" || entry.source === activeSource) && `${entry.title} ${entry.source} ${entry.note}`.toLocaleLowerCase("es-ES").includes(queryText));
  $("filter-pills").innerHTML = ["Todos", ...sources].map((source) => `<button type="button" class="filter-pill ${activeSource === source ? "selected" : ""}" data-quick-filter="${escapeHtml(source)}" aria-pressed="${activeSource === source}">${source === "Todos" ? "Todo" : escapeHtml(source)}</button>`).join("");
  document.querySelectorAll("[data-quick-filter]").forEach((button) => button.addEventListener("click", () => { activeSource = button.dataset.quickFilter; render(); }));
  $("records-subtitle").textContent = activeSource === "Todos" ? `Un vistazo a lo que has sumado en ${formatMonth(selectedMonth)}.` : `${activeSource} · ${formatMonth(selectedMonth)}`;
  $("entries-body").innerHTML = shown.map((entry) => `<tr><td>${escapeHtml(formatDate(entry.date))}</td><td><span class="origin-tag"><i style="background:${colors[entry.source] || colors.Otros}"></i>${escapeHtml(entry.source)}</span></td><td class="concept">${escapeHtml(entry.title)}</td><td>${escapeHtml(entry.note || "—")}</td><td class="amount-cell">${escapeHtml(currency(entry.amountCents))}${entry.status==="pending"?" <small class=\"g-status\">Pendiente</small>":""}</td><td>${entry.fromSale?'<span class="g-status">Del inventario</span>':editButtons(entry,false)}${entry.fromSale?'':`<button class="delete-row" data-delete="${escapeHtml(entry.id)}" title="Borrar movimiento" aria-label="Borrar ${escapeHtml(entry.title)}">×</button>`}</td></tr>`).join("");
  $("entry-count").textContent = `${shown.length} ${shown.length === 1 ? "movimiento" : "movimientos"}`;
  $("table-total").textContent = currency(sum(shown));
  if (!rows.length) show("empty-state"); else hide("empty-state");
  if (rows.length && !shown.length) $("entries-body").innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:#9c97a5">No hay coincidencias con esa búsqueda.</td></tr>`;
  document.querySelectorAll("[data-edit-entry]").forEach(button=>button.addEventListener("click",()=>openModal(button.dataset.editEntry)));
  document.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => void removeEntry(button.dataset.delete)));
}

async function loadEntries() { hydrate(); }
async function removeEntry(id) {
  if(!window.confirm("¿Borrar este movimiento?")) return;
  try { await update("entries",null,id); toast("Movimiento borrado."); } catch(e){toast(e.message);}
}
function renderSales() {
  const sold = salesItems.filter((item) => item.status === "sold");
  const available = salesItems.filter((item) => item.status === "active");
  const stockCost = available.reduce((sum, item) => sum + item.purchaseCents + item.promotionCents, 0);
  const realized = sold.reduce((sum, item) => sum + saleProfit(item), 0);
  const potential = available.reduce((sum, item) => sum + saleProfit(item), 0);
  const averageDays = sold.length ? Math.round(sold.reduce((sum, item) => sum + daysBetween(item.purchaseDate, item.saleDate), 0) / sold.length) : null;
  $("sales-capital").textContent = currency(stockCost);
  $("sales-realized").textContent = currency(realized);
  $("sales-realized").className = `sales-result ${realized < 0 ? "loss" : ""}`;
  $("sales-potential").textContent = currency(potential);
  $("sales-potential").className = `sales-result ${potential < 0 ? "loss" : ""}`;
  $("sales-days").textContent = averageDays === null ? "—" : `${averageDays} días`;
  const search = $("sales-search").value.trim().toLocaleLowerCase("es-ES");
  const filters = [["all", "Todos", salesItems.length], ["active", "En venta", available.length], ["sold", "Vendidos", sold.length]];
  $("sales-filters").innerHTML = filters.map(([key, label, count]) => `<button type="button" class="filter-pill ${activeSalesFilter === key ? "selected" : ""}" data-sale-filter="${key}" aria-pressed="${activeSalesFilter === key}">${label}<span>${count}</span></button>`).join("");
  document.querySelectorAll("[data-sale-filter]").forEach((button) => button.addEventListener("click", () => { activeSalesFilter = button.dataset.saleFilter; renderSales(); }));
  const shown = salesItems.filter((item) => (activeSalesFilter === "all" || item.status === activeSalesFilter) && `${item.title} ${item.note}`.toLocaleLowerCase("es-ES").includes(search));
  $("sales-caption").textContent = activeSalesFilter === "all" ? "Sigue cada compra desde que la publicas hasta que la vendes." : `${shown.length} ${activeSalesFilter === "active" ? "artículos en venta" : "artículos vendidos"}.`;
  $("sales-body").innerHTML = shown.map((item) => {
    const profit = saleProfit(item);
    const days = item.status === "sold" ? daysBetween(item.purchaseDate, item.saleDate) : daysBetween(item.purchaseDate, localDate(new Date()));
    const dates = `Compra ${formatDate(item.purchaseDate)}${item.status === "sold" ? ` · Venta ${formatDate(item.saleDate)}` : " · Aún en venta"}`;
    return `<tr><td class="sale-product"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(dates)}</small>${item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}</td><td><span class="sale-status ${item.status}">${item.status === "sold" ? "Vendido" : "En venta"}</span></td><td>${escapeHtml(currency(item.purchaseCents))}</td><td>${escapeHtml(currency(item.expectedCents))}</td><td>${item.status === "sold" ? escapeHtml(currency(item.saleCents)) : "—"}</td><td>${escapeHtml(currency(item.promotionCents))}</td><td class="sale-profit ${profit < 0 ? "loss" : ""}">${profit >= 0 ? "+" : "−"}${escapeHtml(currency(Math.abs(profit)))}</td><td>${days} d</td><td>${editButtons(item,true)}<button class="delete-row" data-sale-delete="${escapeHtml(item.id)}" title="Borrar artículo" aria-label="Borrar ${escapeHtml(item.title)}">×</button></td></tr>`;
  }).join("");
  $("sales-count").textContent = `${shown.length} ${shown.length === 1 ? "artículo" : "artículos"}`;
  $("sales-open-count").textContent = String(available.length);
  if (!shown.length) { show("sales-empty"); $("sales-empty").querySelector("b").textContent = salesItems.length ? "No hay artículos con este filtro." : "Tu primer artículo, bien medido."; }
  else hide("sales-empty");
  document.querySelectorAll("[data-edit-sale]").forEach(button=>button.addEventListener("click",()=>openSaleModal(button.dataset.editSale)));
  document.querySelectorAll("[data-sale-delete]").forEach((button) => button.addEventListener("click", () => void removeSale(button.dataset.saleDelete)));
}

async function removeSale(id) {
  if(!window.confirm("¿Borrar este artículo del inventario y, si está vendido, del balance?")) return;
  try { await update("sales",null,id); toast("Artículo borrado."); } catch(e){toast(e.message);}
}
function setView(view) {
  const sales = view === "sales";
  $("overview-view").classList.toggle("hidden", sales);
  $("sales-view").classList.toggle("hidden", !sales);
  $("nav-overview").classList.toggle("active", !sales);
  $("nav-sales").classList.toggle("active", sales);
  $("nav-movements").classList.remove("active");
  document.querySelector(".breadcrumb b").textContent = sales ? "Ventas online" : "Resumen";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("sale-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) return;
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title")).trim();
  const status = String(form.get("status"));
  const purchaseDate = String(form.get("purchaseDate"));
  const saleDate = status === "sold" ? String(form.get("saleDate")) : "";
  const purchase = Number(form.get("purchase"));
  const expected = Number(form.get("expected"));
  const salePrice = status === "sold" ? Number(form.get("salePrice")) : 0;
  const promotion = Number(form.get("promotion") || 0);
  if (!title || !purchaseDate || !["active", "sold"].includes(status) || !Number.isFinite(purchase) || purchase < 0 || !Number.isFinite(expected) || expected < 0 || (status === "active" && expected === 0) || !Number.isFinite(promotion) || promotion < 0 || (status === "sold" && (!Number.isFinite(salePrice) || salePrice <= 0 || !saleDate))) return;
  if (status === "sold" && saleDate < purchaseDate) {
    $("sale-form-error").textContent = "La fecha de venta debe ser igual o posterior a la compra.";
    show("sale-form-error");
    return;
  }
  const item = {
    title: title.slice(0, 100), status,
    purchaseCents: Math.round(purchase * 100), expectedCents: Math.round(expected * 100),
    saleCents: Math.round(salePrice * 100), promotionCents: Math.round(promotion * 100),
    purchaseDate, saleDate, note: String(form.get("note") || "").trim().slice(0, 300),
  };
  busy = true;
  $("sale-save").disabled = true;
  $("sale-save").textContent = "Guardando…";
  try {
    const id=saleEdit?.id || crypto.randomUUID(); await update("sales",{...item,id},id);
    closeSaleModal(); event.currentTarget.reset(); toast("Artículo guardado.");
  } catch (error) {
    console.error(error);
    $("sale-form-error").textContent = error.message || "No se pudo guardar.";
    show("sale-form-error");
  } finally {
    busy = false;
    $("sale-save").disabled = false;
    $("sale-save").innerHTML = 'Guardar artículo <span>✳</span>';
  }
});

$("nav-overview").addEventListener("click", (event) => { event.preventDefault(); setView("overview"); });
$("nav-sales").addEventListener("click", () => { setView("sales"); });
$("nav-movements").addEventListener("click", (event) => { event.preventDefault(); setView("overview"); $("nav-overview").classList.remove("active"); $("nav-movements").classList.add("active"); window.setTimeout(() => $("movimientos").scrollIntoView({ behavior: "smooth", block: "start" }), 80); });
document.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{ activeSource=button.dataset.category; setView("overview"); render(); $("movimientos").scrollIntoView({behavior:"smooth"}); }));
$("sale-add").addEventListener("click", openSaleModal);
$("sales-empty-add").addEventListener("click", openSaleModal);
$("sale-close").addEventListener("click", closeSaleModal);
$("sale-cancel").addEventListener("click", closeSaleModal);
$("sale-close-bg").addEventListener("click", closeSaleModal);
$("sales-search").addEventListener("input", () => renderSales());
$("sale-status").addEventListener("change", () => { syncSaleStatus(); updateSalePreview(); });
$("sale-form").querySelectorAll("input").forEach((input) => input.addEventListener("input", updateSalePreview));

$("month-prev").addEventListener("click", () => { selectedMonth = offsetMonth(selectedMonth, -1); void loadEntries().catch((e) => toast(e.message)); });
$("month-next").addEventListener("click", () => { selectedMonth = offsetMonth(selectedMonth, 1); void loadEntries().catch((e) => toast(e.message)); });
$("search").addEventListener("input", () => render());
$("export").addEventListener("click", () => {
  const rows = entries.filter((entry) => entry.date.startsWith(selectedMonth));
  if (!rows.length) return toast("No hay movimientos para exportar.");
  const content = "\uFEFF" + [["Fecha", "Origen", "Concepto", "Ganancia (€)", "Nota", "Estado"], ...rows.map((item) => [item.date, item.source, item.title, (item.amountCents / 100).toFixed(2).replace(".", ","), item.note || "",item.status==="pending"?"Pendiente":"Confirmado"])].map((row) => row.map((cell) => `"${(typeof cell==="string"&&/^[=+@\t\r]|^-(?!\d)/.test(cell.trimStart())?"'"+cell:String(cell)).replaceAll('"', '""')}"`).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" })); const link = document.createElement("a"); link.href = url; link.download = `rentavio-ganancias-${selectedMonth}.csv`; link.click(); URL.revokeObjectURL(url);
});

function openModal(id = null) {
 const form=$("entry-form"); form.reset(); entryEdit=typeof id==="string"?state.entries.find(x=>x.id===id)||null:null;
 form.elements.date.value=entryEdit?.date||localDate(new Date());
 if(entryEdit){for(const k of ["source","title","note","status"]) form.elements[k].value=entryEdit[k];form.elements.amount.value=entryEdit.amountCents/100;}
 else if(sources.includes(activeSource)) form.elements.source.value=activeSource;
 $("modal-title").textContent=entryEdit?"Editar movimiento":"Anotar movimiento"; hide("form-error"); show("modal"); form.elements.title.focus();
}
function closeModal() { hide("modal"); }
$("add-open").addEventListener("click", openModal); $("empty-add").addEventListener("click", openModal);
$("floating-add").addEventListener("click", openModal);
$("modal-close").addEventListener("click", closeModal); $("cancel-entry").addEventListener("click", closeModal); $("modal-close-bg").addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeModal(); closeSaleModal(); } });
$("entry-form").addEventListener("submit", async (event) => {
  event.preventDefault(); if (busy) return;
  const form = new FormData(event.currentTarget); const amount = Number(form.get("amount"));
  const date = String(form.get("date")); const source = String(form.get("source")); const title = String(form.get("title")).trim(); const note = String(form.get("note")).trim();
  if (!sources.includes(source) || !Number.isFinite(amount) || amount === 0 || !title || !validDate(date)) return;
  busy = true; $("save-entry").disabled = true; $("save-entry").textContent = "Guardando…";
  try {
    const id=entryEdit?.id||crypto.randomUUID();
    selectedMonth=date.slice(0,7); activeSource="Todos";
    await update("entries",{id,date,source,title,amountCents:Math.round(amount*100),note:note.slice(0,300),status:String(form.get("status"))},id);
    closeModal(); event.currentTarget.reset(); toast("Movimiento guardado.");
  } catch (error) { console.error(error); $("form-error").textContent = error.message || "No se pudo guardar."; show("form-error"); }
  finally { busy = false; $("save-entry").disabled = false; $("save-entry").innerHTML = 'Guardar ganancia <span>✳</span>'; }
});

function downloadBackup(){
 const url=URL.createObjectURL(new Blob([JSON.stringify({format:"rentavio-ganancias-v1",...state},null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download=`rentavio-ganancias-${localDate(new Date())}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
$("backup-download").addEventListener("click",downloadBackup);
$("backup-import").addEventListener("click",()=>$("backup-file").click());
$("backup-file").addEventListener("change",async e=>{
 const file=e.target.files?.[0];e.target.value="";if(!file)return;
 try{
  if(file.size>8*1024*1024)throw Error("La copia supera 8 MB.");
  const data=JSON.parse(await file.text());if(data.format!=="rentavio-ganancias-v1")throw Error("Elige una copia de Ganancias de Rentavio."); validate(data);
  const merge=(a,b)=>{const ids=new Set(a.map(x=>x.id));return [...a,...b.filter(x=>!ids.has(x.id))]};
  const next={entries:merge(state.entries,data.entries),sales:merge(state.sales,data.sales)};
  const n=next.entries.length+next.sales.length-state.entries.length-state.sales.length;
  if(!n){toast("La copia no contiene registros nuevos.");return;}
  if(!window.confirm(`Se añadirán ${n} registros, sin sustituir los actuales. ¿Importar?`))return;
  await commit(next);toast(`Importados: ${n} registros.`);
 }catch(e){toast(e.message||"No se pudo importar la copia.");}
});

function gate(message){closeModal();closeSaleModal();hide("app");show("g-auth");$("g-auth-status").textContent=message;}
function googleUser(u){const m=u?.app_metadata||{};return m.provider==="google"||(Array.isArray(m.providers)&&m.providers.includes("google"));}
async function readSession(session){
 if(session?.user && user?.id===session.user.id)return;
 const generation=++epoch;
 user=null;state=blank();revision=0;entries=[];salesItems=[];
 $("entries-body").replaceChildren();$("sales-body").replaceChildren();
 gate(session?.user?"Abriendo tu registro…":"");$("g-google").disabled=Boolean(session?.user);
 if(!session?.user)return;
 try{
  const verified=await client.auth.getUser();
  if(generation!==epoch)return;
  if(verified.error||verified.data.user?.id!==session.user.id||!googleUser(verified.data.user))throw Error("Esta sección requiere una cuenta de Google.");
  const {data,error}=await client.from("rentavio_ganancias").select("payload,revision").eq("user_id",session.user.id).maybeSingle();
  if(generation!==epoch)return;
  if(error)throw Error("No se pudo abrir tu registro. Comprueba tu conexión.");
  const next=data?.payload||blank();validate(next);revision=Number(data?.revision||0);user=verified.data.user;state=next;
  selectedMonth=monthKey(new Date());activeSource="Todos";activeSalesFilter="all";$("search").value="";$("sales-search").value="";
  try{$("g-local-import").hidden=!localStorage.getItem(key);}catch{$("g-local-import").hidden=true;}
  $("user-name").textContent="Cuenta de Google";$("avatar").textContent="G";
  hide("g-auth");show("app");setView("overview");hydrate();
 }catch(e){if(generation!==epoch)return;user=null;gate(e.message||"No se pudo comprobar el acceso.");$("g-google").disabled=false;}
}
$("g-google").addEventListener("click",async()=>{
 if(!client)return;$("g-google").disabled=true;$("g-auth-status").textContent="Abriendo Google…";
 try{
  const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:new URL("/ganancias/",location.origin).href,queryParams:{prompt:"select_account"}}});if(error)throw error;
 }catch{$("g-auth-status").textContent="No se pudo conectar con Google. Vuelve a intentarlo.";$("g-google").disabled=false;}
});
$("g-signout").addEventListener("click",async()=>{
 if(!client)return;$("g-signout").disabled=true;
 try{const {error}=await client.auth.signOut({scope:"local"});if(error)throw error;await readSession(null);}
 catch{toast("No se pudo cerrar sesión. Vuelve a intentarlo.");}finally{$("g-signout").disabled=false;}
});
$("g-local-import").addEventListener("click",async()=>{
 try{
  const raw=localStorage.getItem(key);if(!raw){toast("No hay una copia local en este navegador.");return;}
  const local=JSON.parse(raw);validate(local);
  const merge=(a,b)=>{const ids=new Set(a.map(x=>x.id));return [...a,...b.filter(x=>!ids.has(x.id))]};
  const next={entries:merge(state.entries,local.entries),sales:merge(state.sales,local.sales)};
  const n=next.entries.length+next.sales.length-state.entries.length-state.sales.length;
  if(!n){toast("No hay registros nuevos en la copia local.");return;}
  if(!window.confirm("Se añadirán "+n+" registros a la cuenta de Google que está abierta, sin sustituir sus datos. ¿Continuar?"))return;
  await commit(next);toast("Registros importados: "+n+". La copia local sigue intacta.");
 }catch(e){toast(e.message||"No se pudo traer la copia local.");}
});
async function bootAuth(){
 if(!window.supabase?.createClient||!window.rentavioGananciasConfig){gate("No se ha podido cargar el acceso. Recarga la página.");return;}
 const {url,publicKey}=window.rentavioGananciasConfig;
 client=window.supabase.createClient(url,publicKey,{auth:{flowType:"pkce",storageKey:"rentavio-ganancias-auth-v1",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
 const callback=new URLSearchParams(location.search);
 client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>{if(event!=="INITIAL_SESSION")void readSession(session);},0);});
 const {data,error}=await client.auth.getSession();
 if(error||callback.has("error")||callback.has("error_description")){gate("No se pudo completar el acceso con Google. Inténtalo de nuevo.");$("g-google").disabled=false;return;}
 await readSession(data.session);
 if(data.session&&callback.has("code")){callback.delete("code");history.replaceState(null,"",location.pathname+(callback.size?"?"+callback.toString():""));}
}
void bootAuth().catch(()=>gate("No se pudo comprobar el acceso. Recarga la página."));
