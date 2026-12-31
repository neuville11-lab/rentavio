// Keep the daily register styles paired with the markup, even with cached site CSS.
const registerCardStyles = document.createElement('style');
registerCardStyles.id = 'bet4fun-register-card-styles';
registerCardStyles.textContent = "/* Registro diario: saldo por signo y tarjetas legibles en pantallas estrechas. */\n.leg-field-label{display:none}\n.full-list .bet-net{font:700 14px 'DM Mono',monospace;font-variant-numeric:tabular-nums}\n.leg-profit.is-gain,.full-list .bet-net.is-gain{color:#246447}\n.leg-profit.is-loss,.full-list .bet-net.is-loss{color:#a13430}\n.leg-profit.is-flat,.full-list .bet-net.is-flat{color:#55615b}\n@media(max-width:760px){\n  .full-list .finished-bets-panel table{min-width:0}\n  .full-list .panel-heading{flex-wrap:wrap;gap:8px}\n  .full-list .panel-heading select{max-width:100%}\n  .full-list tbody tr.bet-row{\n    grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);\n    grid-template-areas:\"event event\" \"type type\" \"amount profit\" \"legs legs\" \"status status\";\n  }\n  .full-list tbody tr.bet-row td:nth-child(2){border-bottom:0;padding:10px 12px 2px}\n  .full-list tbody tr.bet-row td:nth-child(2)::before{display:none}\n  .full-list tbody tr.bet-row td:nth-child(4),.full-list tbody tr.bet-row td:nth-child(5){padding:10px 12px 13px;border-bottom:0}\n  .full-list tbody tr.bet-row td:nth-child(5){text-align:right}\n  .full-list td[data-label]::before{\n    font-size:clamp(8px,2.4vw,11px);line-height:1.35;white-space:normal;overflow-wrap:anywhere;letter-spacing:.025em\n  }\n  .full-list .type-chip,.full-list .status-chip,.full-list .amount-note,.full-list .amount small,.full-list .bet-net,.full-list .amount{white-space:normal;overflow-wrap:anywhere}\n  .full-list .amount,.full-list .bet-net{font-size:clamp(12px,3.8vw,16px);line-height:1.32}\n  .full-list .amount-note,.full-list .amount small{font-size:clamp(10px,2.9vw,13px);line-height:1.4}\n  .full-list .bet-row-tools button{min-height:40px;font-size:11px}\n  .full-list .legs-cell{gap:8px}\n  .full-list .leg-line{\n    grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);\n    grid-template-areas:\"book book book\" \"odds stake net\";gap:6px;align-items:start;position:relative;\n    border:1px solid #e3dfd3;border-radius:7px;background:#fffdf8;padding:8px;\n  }\n  .full-list .leg-line .book-logo{position:absolute;top:8px;left:8px;width:25px;height:25px}\n  .full-list .leg-copy{grid-area:book;padding-inline-start:33px;min-height:27px;overflow-wrap:anywhere}\n  .full-list .leg-copy b{font-size:12px;line-height:1.25}\n  .full-list .leg-copy>span{font-size:11px;line-height:1.35}\n  .full-list .leg-field-label{\n    display:block;color:#667069;font:600 clamp(8px,2.4vw,10px)/1.25 'DM Sans',sans-serif;\n    padding-bottom:2px;white-space:normal;overflow-wrap:anywhere;\n  }\n  .full-list .leg-odds-wrap{grid-area:odds;display:block;text-align:left;white-space:normal}\n  .full-list .leg-stake{grid-area:stake;text-align:left}\n  .full-list .leg-profit{grid-area:net;text-align:right}\n  .full-list .leg-stake-prefix{display:none}\n  .full-list .leg-stake.is-freebet .leg-field-label{color:#81621b}\n  .full-list .leg-odds,.full-list .leg-stake,.full-list .leg-profit{\n    font-size:clamp(10px,3.1vw,13px);line-height:1.3;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;\n  }\n  .full-list .odds-edit-button{min-width:24px;min-height:24px}\n}\n\n@media(max-width:760px){\n  .full-list .finished-bets-panel>summary{gap:7px;line-height:1.13}\n  .full-list .finished-bets-panel>summary span:first-child{min-width:0}\n  .full-list .finished-bets-panel>summary b{flex:none;white-space:nowrap;letter-spacing:0;padding:4px 5px}\n  .full-list .finished-bets-panel>summary:after{flex:none}\n  .full-list .bet-title{overflow-wrap:anywhere}\n  .full-list .leg-field-label{min-height:1em}\n}\n";
registerCardStyles.textContent += `
.quick-result-buttons{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;width:100%;margin-block:2px 3px;min-width:0}
.quick-result-buttons button{width:100%;min-height:36px;border:1px solid #d5d9d3;border-radius:6px;padding:4px 2px;background:#fffdf8;color:#35443c;font:700 11px/1.2 'DM Sans',sans-serif;cursor:pointer}
.quick-result-buttons button:hover{border-color:#5b7061;background:#f0f3ed}
.quick-result-buttons button:focus-visible,.quick-result-date input:focus-visible{outline:2px solid #315d49;outline-offset:2px}
.quick-result-buttons button[aria-pressed=true][data-quick-outcome=won]{background:#e2f1e7;border-color:#487455;color:#245436}
.quick-result-buttons button[aria-pressed=true][data-quick-outcome=lost]{background:#fce7e5;border-color:#9c4a43;color:#852d25}
.quick-result-buttons button[aria-pressed=true][data-quick-outcome=void]{background:#eaece8;border-color:#617168;color:#38463e}
.quick-result-buttons button:disabled{cursor:wait;opacity:.7}
.quick-date-dialog{border:1px solid #d5d9d3;border-radius:12px;padding:20px;width:min(420px,calc(100% - 24px));max-width:none;color:#24322c;background:#fffdf8}
.quick-date-dialog::backdrop{background:#15221eb3}
.quick-date-dialog form{display:grid;gap:8px}
.quick-date-dialog :is(h3,p){margin:0;overflow-wrap:anywhere}
.quick-date-dialog input{width:100%;max-width:100%;min-height:44px}
.quick-date-dialog .form-actions{flex-wrap:wrap}
@media(max-width:760px){.full-list .leg-line .quick-result-buttons{grid-row:3;grid-column:1/-1}.quick-result-buttons button{min-height:44px}}
`;
registerCardStyles.textContent += "\n/* Mis apuestas — cards, no horizontal overflow. Scoped to this page. */\n#page-apuestas .full-list{min-width:0;container-type:inline-size}\n#page-apuestas .full-list .table-wrap{overflow:visible;min-width:0;max-width:100%}\n#page-apuestas .full-list table,#page-apuestas .full-list tbody{display:block;width:100%;min-width:0;max-width:100%}\n#page-apuestas .full-list thead{display:none}\n#page-apuestas .full-list tbody{display:grid;gap:10px}\n#page-apuestas .full-list tbody tr.bet-row{\n display:grid;grid-template-columns:repeat(3,minmax(0,1fr));\n grid-template-areas:\"event event event\" \"type amount profit\" \"legs legs legs\" \"status status status\";\n min-width:0;border:1px solid #d7d3c7;border-radius:8px;overflow:visible;\n}\n#page-apuestas .full-list tbody tr.bet-row td{display:block;min-width:0;padding:7px 8px;border:0;border-bottom:1px solid #e8e4d9;border-radius:0;text-align:left;overflow-wrap:anywhere;white-space:normal}\n#page-apuestas .full-list tbody tr.bet-row td:first-child{grid-area:event;border-left:4px solid #d6bd39;border-radius:7px 7px 0 0;padding:9px 10px}\n#page-apuestas .full-list tbody tr.due-row td:first-child{border-left-color:#b52b28}\n#page-apuestas .full-list tbody tr.bet-row td:nth-child(2){grid-area:type;padding:7px 8px}\n#page-apuestas .full-list tbody tr.bet-row td:nth-child(3){grid-area:legs;border-top:0;padding:8px}\n#page-apuestas .full-list tbody tr.bet-row td:nth-child(4){grid-area:amount}\n#page-apuestas .full-list tbody tr.bet-row td:nth-child(5){grid-area:profit}\n#page-apuestas .full-list tbody tr.bet-row td:nth-child(6){grid-area:status;border:0;padding:7px 8px}\n#page-apuestas .full-list td[data-label]::before{display:block;margin-bottom:3px;color:#667069;font:700 9px/1.2 'DM Sans',sans-serif;text-transform:uppercase;content:attr(data-label);overflow-wrap:anywhere}\n#page-apuestas .full-list td:first-child::before,#page-apuestas .full-list td:nth-child(3)::before{display:none}\n#page-apuestas .full-list .bet-title{font-size:clamp(15px,4vw,19px);line-height:1.15;overflow-wrap:anywhere}\n#page-apuestas .full-list .bet-sub{margin-top:3px;font-size:11px;line-height:1.3}\n#page-apuestas .full-list .bet-row-tools{gap:4px 8px;margin-top:5px}\n#page-apuestas .full-list .bet-row-tools button{min-height:32px;font-size:11px;max-width:100%;white-space:normal;overflow-wrap:anywhere}\n#page-apuestas .full-list .type-chip,#page-apuestas .full-list .status-chip{min-height:0;padding:4px 6px;font-size:11px;line-height:1.25;white-space:normal;overflow-wrap:anywhere}\n#page-apuestas .full-list .amount,#page-apuestas .full-list .bet-net{font-size:13px;white-space:normal}\n#page-apuestas .full-list .amount-note,#page-apuestas .full-list .amount small{font-size:10px;overflow-wrap:anywhere;white-space:normal}\n#page-apuestas .full-list .legs-cell{width:100%;min-width:0;max-width:100%;gap:5px}\n#page-apuestas .full-list .leg-line{\n display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:\"book book book\" \"odds stake net\" \"quick quick quick\";\n min-width:0;gap:3px 6px;align-items:center;position:relative;\n border:1px solid #e3dfd3;border-radius:6px;background:#fffdf8;padding:5px 6px\n}\n#page-apuestas .full-list .leg-line .book-logo{position:absolute;top:6px;left:6px;width:23px;height:23px;max-width:23px}\n#page-apuestas .full-list .leg-copy{grid-area:book;padding-inline-start:29px;min-height:24px;min-width:0;overflow-wrap:anywhere}\n#page-apuestas .full-list .leg-copy b{font-size:11px;line-height:1.18}\n#page-apuestas .full-list .leg-copy>span{font-size:11px;line-height:1.25;white-space:normal}\n#page-apuestas .full-list .leg-field-label{display:block;color:#667069;font:600 9px/1.2 'DM Sans',sans-serif;min-height:0;padding-bottom:1px;white-space:normal;overflow-wrap:anywhere}\n#page-apuestas .full-list .leg-odds-wrap{grid-area:odds;display:block;text-align:left;white-space:normal}\n#page-apuestas .full-list .leg-stake{grid-area:stake;text-align:left}\n#page-apuestas .full-list .leg-profit{grid-area:net;text-align:right}\n#page-apuestas .full-list .leg-stake-prefix{display:none}\n#page-apuestas .full-list .leg-odds,#page-apuestas .full-list .leg-stake,#page-apuestas .full-list .leg-profit{font-size:12px;line-height:1.25;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}\n#page-apuestas .full-list .leg-line .quick-result-buttons{grid-area:quick;margin:0;min-width:0;gap:4px}\n#page-apuestas .full-list .quick-result-buttons button{min-height:32px;font-size:11px;padding:3px 1px}\n#page-apuestas .full-list .analysis-summary{max-width:none;overflow-wrap:anywhere;white-space:normal}\n#page-apuestas .full-list .odds-edit-button{min-width:24px;min-height:24px;vertical-align:middle}\n@container(min-width:650px){\n #page-apuestas .full-list tbody tr.bet-row{grid-template-columns:minmax(0,2fr) minmax(0,1.15fr) minmax(0,.84fr) minmax(0,.94fr);grid-template-areas:\"event type amount profit\" \"legs legs legs legs\" \"status status status status\"}\n #page-apuestas .full-list .leg-line{grid-template-columns:minmax(0,2.4fr) minmax(0,.65fr) minmax(0,.8fr) minmax(0,.8fr) minmax(0,1.6fr);grid-template-areas:\"book odds stake net quick\"}\n #page-apuestas .full-list .leg-line .quick-result-buttons{grid-area:quick;align-self:center}\n #page-apuestas .full-list .leg-copy{padding-top:2px}\n #page-apuestas .full-list .leg-line .book-logo{top:50%;transform:translateY(-50%)}\n}\n@media(max-width:420px){#page-apuestas .full-list{padding-inline:7px}#page-apuestas .full-list .finished-bets-panel{margin-inline:0}#page-apuestas .full-list tbody tr.bet-row td:nth-child(3){padding:5px} }\n";
document.head.append(registerCardStyles);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORAGE_KEY = 'bet4fun-bets';
let isAdmin = false;
let adminIdentity = null;
let adminAccessVersion = 0;
let adminLoadVersion = 0;
let adminCheckPending = false;
const PROFILE_KEY = 'bet4fun-profile';
const LEGACY_SAMPLE_ID = 'bet4fun-lakers-jazz-2026-11-18';
const savedBets = (() => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } })();
const legacyLocalBets = Array.isArray(savedBets) ? savedBets.filter(bet => bet.id !== LEGACY_SAMPLE_ID) : [];
let bets = legacyLocalBets;
const EXPENSES_KEY = 'bet4fun-access-costs';
let expenses = (() => { try { return JSON.parse(localStorage.getItem(EXPENSES_KEY) || '[]'); } catch { return []; } })();
let profile = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null') || { displayName: 'Mi cuenta', email: '', initials: '' };
bets = bets.map(bet => ({ ...bet, placed: bet.placed ?? true, promoEligible: bet.promoEligible ?? false, promoStatus: bet.promoStatus || (bet.promoEligible ? 'pending' : 'none'), legs: bet.legs.map(leg => ({ ...leg, humanError: leg.humanError ?? false, errorImpact: Number(leg.errorImpact || 0) })) }));
localStorage.setItem(STORAGE_KEY, JSON.stringify(bets));
const supabaseConfigReady = Boolean(window.BET4FUN_SUPABASE_URL && window.BET4FUN_SUPABASE_ANON_KEY);
let cloud = null, cloudUser = null, cloudQueue = Promise.resolve(), cloudLoaded = false;
if (supabaseConfigReady) { document.body.classList.add('cloud-configured'); $('#cloud-gate').hidden = false; }
let captureDbPromise;
let captureObjectUrls = [];
let editingBet = null;
let pendingCaptureId = null;
let pendingReceiptBatch = null;
let captureReadInProgress = false;
let pendingCaptureName = '';
let pendingCaptureOcrText = '';

const money = value => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(Number(value) || 0);
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const monthKeyNow = () => todayKey().slice(0, 7);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const openBet = bet => bet.result === 'pending';
const hasRegisteredResult = bet => Boolean((bet.result && bet.result !== 'pending') || bet.legs?.some(leg => leg.outcome));
const estimatedEventEnd = bet => { const reviewAt = Date.parse(bet.reviewAfter || ''); if (Number.isFinite(reviewAt)) return reviewAt; const startAt = Date.parse(bet.eventAt || ''); return Number.isFinite(startAt) ? startAt + 3 * 60 * 60 * 1000 : NaN; };
const eventFinished = bet => Date.now() >= estimatedEventEnd(bet);
const needsReview = bet => openBet(bet) && eventFinished(bet);
const freebetAmount = leg => Number.isFinite(leg?.freebetAmount) && leg.freebetAmount > 0 ? leg.freebetAmount : 0;
const hasFreebetLeg = bet => bet.legs.some(leg => freebetAmount(leg) > 0);
const isExchangeLay = leg => isBetfairExchange(leg) && (leg.exchangeSide === 'lay' || (leg.exchangeSide !== 'back' && /\b(?:contra|lay)\b/i.test(String(leg.selection || ''))));
const totalStake = bet => bet.isFreebetSingle ? 0 : bet.legs.reduce((sum, leg) =>
  sum + (freebetAmount(leg) ? 0 : isExchangeLay(leg) && (leg.exchangeSide === 'lay' || hasFreebetLeg(bet)) ? exchangeLiability(leg) : Number(leg.stake || 0)), 0);
const potential = bet => Math.min(...bet.legs.map(leg => Number(leg.profit || 0)));
const betProfitTone = value => Number(value) > 0 ? 'is-gain' : Number(value) < 0 ? 'is-loss' : 'is-flat';
const quickDrafts = new WeakMap();
const quickLabels = { won:'Ganada', lost:'Perdida', void:'Anulada' };
const validQuickOutcome = value => Object.hasOwn(quickLabels, value);
const legsMarkup = (bet, quick = false) => bet.legs.map((leg, index) => {
  const code = leg.bookmaker.toLowerCase() === 'pokerstars' ? 'ps' : leg.bookmaker.toLowerCase() === 'winamax' ? 'wx' : 'bk';
  const mark = code === 'ps' ? 'PS' : code === 'wx' ? 'W' : escapeHtml(leg.bookmaker.slice(0, 2).toUpperCase());
  return `<div class="leg-line"><span class="book-logo ${code}">${mark}</span><div class="leg-copy"><b>${escapeHtml(leg.bookmaker)} <small>(${escapeHtml(leg.region || 'ES')})</small></b><span>${escapeHtml(leg.selection)}</span></div><span class="leg-odds-wrap"><span class="leg-field-label">Cuota</span><span class="leg-odds">${Number(leg.odds).toFixed(3)}</span><button type="button" class="odds-edit-button" data-edit-odds="${escapeHtml(bet.id)}" data-leg-index="${index}" aria-label="Cambiar cuota de ${escapeHtml(leg.bookmaker)}" title="Cambiar cuota">✎</button></span><span class="leg-stake ${freebetAmount(leg) ? 'is-freebet' : ''}"><span class="leg-field-label">${freebetAmount(leg) ? 'Freebet' : isExchangeLay(leg) ? 'Importe lay' : 'Importe'}</span><span class="leg-stake-prefix">${freebetAmount(leg) ? 'Freebet ' : ''}</span>${money(freebetAmount(leg) || leg.stake)}</span><span class="leg-profit ${betProfitTone(leg.profit)}"><span class="leg-field-label">${openBet(bet) ? 'Neto posible' : 'Neto teórico'}</span>${Number(leg.profit) > 0 ? '+' : ''}${money(leg.profit)}</span>${quick ? quickButtons(bet, leg, index) : ''}</div>`;
}).join('');
const dayLabel = key => new Date(`${key}T12:00:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const shortDate = value => new Date(value).toLocaleString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
function sportEmoji(sport) {
  const name = String(sport || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (/baloncesto|basket|nba/.test(name)) return '🏀';
  if (/futbol americano|nfl|american football/.test(name)) return '🏈';
  if (/futbol|football|soccer|liga|laliga/.test(name)) return '⚽';
  if (/tenis|tennis/.test(name)) return '🎾';
  if (/beisbol|baseball|mlb/.test(name)) return '⚾';
  if (/hockey|nhl/.test(name)) return '🏒';
  if (/rugby/.test(name)) return '🏉';
  if (/voleibol|volleyball/.test(name)) return '🏐';
  if (/balonmano|handball/.test(name)) return '🤾';
  if (/golf/.test(name)) return '⛳';
  if (/boxeo|boxing|mma|ufc/.test(name)) return '🥊';
  if (/motor|formula|f1|moto/.test(name)) return '🏎️';
  if (/ciclismo|cycling/.test(name)) return '🚴';
  if (/natacion|swimming/.test(name)) return '🏊';
  if (/esport|e-sport|gaming/.test(name)) return '🎮';
  if (/atletismo|running/.test(name)) return '🏃';
  return '🏆';
}
function profileInitials() {
  const explicit = String(profile.initials || '').trim();
  if (explicit) return explicit.slice(0, 3).toUpperCase();
  const initials = String(profile.displayName || 'Mi cuenta').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('');
  return initials.toUpperCase() || 'BF';
}
function renderProfile() {
  $('#profile-name').textContent = profile.displayName || 'Mi cuenta';
  $('#profile-email').textContent = profile.email || 'Configura tu perfil';
  $('#profile-avatar').textContent = profileInitials();
  $('#profile-edit-top').textContent = profileInitials();
}
function setCloudStatus(message, isError = false) {
  const status = $('#cloud-status'); if (!status) return;
  status.textContent = message;
  status.classList.toggle('cloud-error', isError);
  status.classList.toggle('cloud-online', !isError && Boolean(cloudUser));
  status.classList.toggle('local-mode', !cloudUser);
  const button = $('#cloud-account');
  if (button) button.textContent = cloudUser ? 'Salir' : 'Entrar con Google';
  const footer = $('#footer-storage-note');
  if (footer) footer.textContent = cloudUser ? 'Tus apuestas están sincronizadas con tu cuenta' : supabaseConfigReady ? 'Inicia sesión para sincronizar tus apuestas' : 'Los datos todavía se guardan en este dispositivo';
}
function showCloudGate(message = 'Inicia sesión con Google para cargar tus apuestas privadas.', error = false) {
  const gate = $('#cloud-gate'); if (!gate) return;
  gate.hidden = false;
  $('#cloud-gate-message').textContent = message;
  $('#cloud-gate-message').classList.toggle('cloud-error-text', error);
  document.body.classList.add('cloud-locked');
}
function hideCloudGate() {
  $('#cloud-gate').hidden = true;
  document.body.classList.remove('cloud-locked');
}
async function loginWithGoogle() {
  try { sessionStorage.removeItem('bet4fun-auth-error'); } catch {}
  if (!supabaseConfigReady) {
    window.alert('Falta configurar BET4FUN_SUPABASE_URL y BET4FUN_SUPABASE_ANON_KEY en supabase-config.js.');
    return;
  }
  try {
    if (!cloud) {
      if (!window.supabase?.createClient) throw new Error('No se pudo cargar el servicio de cuenta. Recarga la página e inténtalo de nuevo.');
      cloud = window.supabase.createClient(window.BET4FUN_SUPABASE_URL, window.BET4FUN_SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true } });
    }
    const callback = new URL('/bet4fun/', location.origin);
    const { error } = await cloud.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: callback.toString() } });
    if (error) throw error;
  } catch (error) {
    hideCloudGate();
    setCloudStatus(`No se pudo iniciar sesión: ${error.message}`, true);
  }
}
async function syncBetsToCloud() {
  if (!cloudUser || !cloudLoaded) return;
  if (!bets.length) { setCloudStatus('Sincronizado con la nube'); return; }
  const rows = bets.map(bet => ({ user_id: cloudUser.id, id: String(bet.id), payload: bet, updated_at: new Date().toISOString() }));
  const { error } = await cloud.from('bets').upsert(rows, { onConflict: 'user_id,id' });
  if (error) throw error;
  localStorage.setItem(`${STORAGE_KEY}:${cloudUser.id}`, JSON.stringify(bets));
  setCloudStatus('Sincronizado con la nube');
}
function setAdminAccess(allowed) {
  isAdmin = allowed === true;
  const link = $('#nav-users'), page = $('#page-usuarios');
  if (link) link.hidden = !isAdmin;
  if (page) page.hidden = !isAdmin;
  if (!isAdmin) {
    adminLoadVersion += 1;
    const body = $('#admin-user-rows'), count = $('#admin-user-count');
    if (body) body.replaceChildren();
    if (count) count.textContent = '';
    if (location.hash === '#usuarios') showPage('dashboard');
  }
}
async function checkAdminAccess(user) {
  const identity = user?.id || null;
  if (adminIdentity !== identity) {
    adminIdentity = identity;
    adminAccessVersion += 1;
    adminCheckPending = false;
    setAdminAccess(false);
  }
  if (!identity || !cloud || isAdmin || adminCheckPending) return;
  const version = adminAccessVersion;
  adminCheckPending = true;
  try {
    const { data, error } = await cloud.rpc('is_bet4fun_owner');
    if (version === adminAccessVersion) setAdminAccess(!error && data === true);
  } catch {
    if (version === adminAccessVersion) setAdminAccess(false);
  } finally {
    if (version === adminAccessVersion) adminCheckPending = false;
  }
}
async function loadAdminUsers() {
  if (!isAdmin || !cloud || !cloudUser) return;
  const body = $('#admin-user-rows'), count = $('#admin-user-count');
  body.innerHTML = '<tr><td colspan="4">Cargando cuentas…</td></tr>';
  count.textContent = 'Cargando…';
  const version = ++adminLoadVersion;
  let data, error;
  try { ({ data, error } = await cloud.rpc('admin_list_users')); }
  catch (requestError) { error = requestError; }
  if (version !== adminLoadVersion || !isAdmin) return;
  if (error) {
    if (error.code === '42501') { setAdminAccess(false); return; }
    count.textContent = 'No disponible';
    body.innerHTML = '<tr><td colspan="4">No se pudo cargar la lista de cuentas.</td></tr>';
    return;
  }
  const users = Array.isArray(data) ? data : [];
  count.textContent = `${users.length} ${users.length === 1 ? 'cuenta registrada' : 'cuentas registradas'}`;
  body.innerHTML = users.length ? users.map(user => `<tr><td>${escapeHtml(user.display_name || 'Sin nombre')}</td><td>${escapeHtml(user.email || '')}</td><td>${escapeHtml(new Date(user.created_at).toLocaleString('es-ES'))}</td><td>${user.last_sign_in_at ? escapeHtml(new Date(user.last_sign_in_at).toLocaleString('es-ES')) : 'Nunca'}</td></tr>`).join('') : '<tr><td colspan="4">Todavía no hay cuentas.</td></tr>';
}
async function acceptCloudSession(session) {
  const user = session?.user;
  window.rentavioRegistrationAlert?.connect(cloud, user);
  if (!user) {
    void checkAdminAccess(null);
    cloudUser = null; cloudLoaded = false; movementUI.session(null); manualBonusUI.session(null);
    try { bets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { bets = []; }
    try { expenses = JSON.parse(localStorage.getItem(EXPENSES_KEY) || '[]'); } catch { expenses = []; }
    updateDashboard(); hideCloudGate(); setCloudStatus('Solo en este navegador');
    return;
  }
  void checkAdminAccess(user);
  if (cloudUser?.id === user.id && cloudLoaded) return;
  const firstBet4funVisitThisPage = cloudUser?.id !== user.id;
  cloudUser = user; cloudLoaded = false; movementUI.session(user); manualBonusUI.session(user);
  if (firstBet4funVisitThisPage) {
    void (async () => {
      try {
        const { error } = await cloud.rpc('register_bet4fun_visit');
        if (error) console.warn('No se pudo registrar la visita a Bet4fun.');
      } catch {
        console.warn('No se pudo registrar la visita a Bet4fun.');
      }
    })();
  }
  const expenseCache = localStorage.getItem(`${EXPENSES_KEY}:${user.id}`);
  try { expenses = Array.isArray(user.user_metadata?.bet4fun_access_costs) ? user.user_metadata.bet4fun_access_costs : JSON.parse(expenseCache || '[]'); } catch { expenses = []; }
  setCloudStatus('Cargando apuestas…'); showCloudGate('Cargando tus apuestas guardadas…');
  const { data, error } = await cloud.from('bets').select('id,payload').order('created_at', { ascending: true });
  if (error) {
    const cached = localStorage.getItem(`${STORAGE_KEY}:${user.id}`);
    if (!cached) { showCloudGate(`No se pudieron cargar tus datos: ${error.message}`, true); setCloudStatus('Error de sincronización', true); return; }
    try { bets = JSON.parse(cached); } catch { bets = []; }
    cloudLoaded = true; updateDashboard(); hideCloudGate(); setCloudStatus('Sin conexión · mostrando copia local', true); return;
  }
  bets = (data || []).map(row => row.payload).filter(Boolean);
  bets = bets.filter(bet => bet.id !== LEGACY_SAMPLE_ID);
  bets.forEach(bet => { if (!bet.capturePath) bet.captureId = null; });
  profile = { ...profile, displayName: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Mi cuenta', email: user.email || '', initials: '' };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  cloudLoaded = true; localStorage.setItem(`${STORAGE_KEY}:${user.id}`, JSON.stringify(bets));
  renderProfile(); updateDashboard(); hideCloudGate(); setCloudStatus('Sincronizado con la nube');
}
async function initializeCloud() {
  if (!supabaseConfigReady) { setCloudStatus('Solo en este dispositivo'); return; }
  document.body.classList.add('cloud-configured'); showCloudGate('Conectando con tu cuenta…'); setCloudStatus('Conectando…');
  if (!window.supabase?.createClient) { showCloudGate('No se pudo cargar el servicio de cuenta. Comprueba tu conexión e inténtalo de nuevo.', true); setCloudStatus('Servicio no disponible', true); return; }
  cloud = window.supabase.createClient(window.BET4FUN_SUPABASE_URL, window.BET4FUN_SUPABASE_ANON_KEY, {
    auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true }
  });
  // Supabase usually consumes OAuth hash tokens automatically. This fallback
  // persists them explicitly in case the page was restored from browser cache.
  const oauthHash = new URLSearchParams(location.hash.slice(1));
  const accessToken = oauthHash.get('access_token');
  const refreshToken = oauthHash.get('refresh_token');
  if (accessToken && refreshToken) {
    const { error: sessionError } = await cloud.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken
    });
    if (sessionError) {
      showCloudGate(`No se pudo completar el inicio de sesión: ${sessionError.message}`, true);
      setCloudStatus('Error al conectar', true);
      return;
    }
    history.replaceState(null, document.title, location.pathname + location.search);
  }
  const { data, error } = await cloud.auth.getSession();
  if (error) { showCloudGate(`No se pudo comprobar la sesión: ${error.message}`, true); setCloudStatus('Error de conexión', true); return; }
  let callbackError = '';
  try { callbackError = sessionStorage.getItem('bet4fun-auth-error') || ''; } catch {}
  if (callbackError && !data.session) {
    try { sessionStorage.removeItem('bet4fun-auth-error'); } catch {}
    showCloudGate(`No se pudo completar el inicio de sesión: ${callbackError}`, true);
    setCloudStatus('Error al conectar', true);
    return;
  }
  await acceptCloudSession(data.session);
  cloud.auth.onAuthStateChange((_event, session) => {
    if ((session?.user?.id || null) !== adminIdentity) void checkAdminAccess(null);
    setTimeout(() => { void acceptCloudSession(session); }, 0);
  });
}
function openProfile() {
  const form = $('#profile-form');
  form.elements.displayName.value = profile.displayName || '';
  form.elements.email.value = profile.email || '';
  form.elements.initials.value = profile.initials || '';
  $('#profile-modal').classList.add('open');
  $('#profile-modal').setAttribute('aria-hidden', 'false');
  form.elements.displayName.focus();
}
function closeProfile() {
  $('#profile-modal').classList.remove('open');
  $('#profile-modal').setAttribute('aria-hidden', 'true');
}

function statusMarkup(bet) {
  if (bet.legs.some(leg => leg.outcome)) {
    const winners = bet.legs.filter(leg => leg.outcome === 'won').map(leg => leg.bookmaker);
    const summary = winners.length ? `Ganada en: ${winners.join(', ')}` : bet.legs.every(leg => leg.outcome === 'void') ? 'Todas las apuestas anuladas' : 'No ganada en ninguna casa';
    return `<span class="status-chip ${bet.result === 'won' ? 'won' : bet.result === 'lost' ? 'lost' : 'pending'}">Resultado · ${money(bet.actualProfit)}</span><small class="analysis-summary">${escapeHtml(summary)}</small>`;
  }
  if (bet.result === 'won') return `<span class="status-chip won">Ganadora · ${money(bet.actualProfit)}</span>`;
  if (bet.result === 'lost') return `<span class="status-chip lost">No ganadora · ${money(bet.actualProfit)}</span>`;
  if (bet.result === 'void') return '<span class="status-chip pending">Anulada</span>';
  if (needsReview(bet)) return `<span class="status-chip needs-review">Revisar ahora</span>`;
  return `<span class="status-chip pending">Evento · ${shortDate(bet.eventAt)}</span>`;
}
function automaticReviewSelections(bet) {
  if (!bet.legs.length || bet.legs.length > 4) return null;
  const selections = [];
  for (const leg of bet.legs) {
    const selection = String(leg.selection || '').trim();
    // Only explicit over/under lines are reliably handled by the legacy Worker.
    if (isExchangeLay(leg) || !/(?:>=|≤|≥|<=|>|<|superior(?:\s+a)?|inferior(?:\s+a)?|over|under|más\s+de|mas\s+de|menos\s+de)\s*\d+(?:[.,]\d+)?/i.test(selection)
      || /handicap|hándicap|pr[oó]rroga|descanso|primera parte|segunda parte|set|cuarto|mitad|anulado|en contra/i.test(selection)) return null;
    selections.push({selection});
  }
  return selections;
}
function reviewActions(bet) {
  if (bet.result !== 'pending') return '<small class="analysis-summary">Resultado registrado</small>';
  const automatic = Boolean(String(window.BET4FUN_API_URL || '').trim()) && Boolean(automaticReviewSelections(bet));
  const allowAutomatic = automatic && eventFinished(bet);
  const button = automatic ? '<button type="button" data-analyze="' + escapeHtml(bet.id) + '" ' + (allowAutomatic ? '' : 'disabled') + '>Consulta automática</button>' : '';
  const help = automatic && !allowAutomatic ? '<small class="analysis-locked-hint">La consulta automática se habilita tras la hora estimada de finalización.</small>' : '';
  return '<div class="review-actions">' + button + '<button type="button" class="manual-review-button" data-manual-review="' + escapeHtml(bet.id) + '">Introducir resultado</button>' + help + '</div>';
}
function workflowMarkup(_bet) { return ''; }

function quickDate(bet) {
  const today = madridDay(new Date().toISOString());
  const day = reportDay(bet);
  const estimatedEnd = estimatedEventEnd(bet);
  const estimatedDay = Number.isFinite(estimatedEnd) ? madridDay(new Date(estimatedEnd).toISOString()) : null;
  // Don't assume the start day for an event that could finish after midnight.
  const suggested = dateKey(bet.eventFinishedDate) || (day && day === estimatedDay ? day : '');
  return suggested && suggested <= today ? suggested : '';
}
function getQuickDraft(bet) {
  let draft = quickDrafts.get(bet);
  if (!draft) {
    draft = {outcomes:bet.legs.map(() => ''), date:quickDate(bet), saving:false};
    quickDrafts.set(bet, draft);
  }
  return draft;
}
function quickButtons(bet, leg, index) {
  const draft = getQuickDraft(bet);
  return `<div class="quick-result-buttons" role="group" aria-label="Resultado de ${escapeHtml(leg.bookmaker)}, selección ${index + 1}">${Object.entries(quickLabels).map(([outcome, label]) => `<button type="button" data-quick-outcome="${outcome}" data-quick-leg="${index}" aria-pressed="${draft.outcomes[index] === outcome}" aria-label="${label}: ${escapeHtml(leg.bookmaker)}, selección ${index + 1}">${label}</button>`).join('')}</div>`;
}
function paintQuickResult(row, draft) {
  row.querySelectorAll('[data-quick-outcome]').forEach(button => {
    button.setAttribute('aria-pressed', String(draft.outcomes[Number(button.dataset.quickLeg)] === button.dataset.quickOutcome));
    button.disabled = draft.saving;
  });
}
function askQuickResultDate(bet, draft, row) {
  if (document.querySelector('.quick-date-dialog[open]')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'quick-date-dialog';
  dialog.setAttribute('aria-labelledby', 'quick-date-title');
  const today = madridDay(new Date().toISOString());
  dialog.innerHTML = `<form><h3 id="quick-date-title">¿Cuándo terminó el evento?</h3><p>${escapeHtml(bet.event)}</p><label for="quick-date-value">Día en que terminó</label><input id="quick-date-value" type="date" max="${today}" required autofocus><div class="form-actions"><button type="button" class="secondary-button">Cancelar</button><button type="submit" class="primary-button">Guardar resultado</button></div></form>`;
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  dialog.querySelector('[type=button]').addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const date = dateKey(dialog.querySelector('input').value);
    if (!date || date > today) return;
    draft.date = date;
    dialog.close();
    void saveQuickResult(bet, draft, row);
  });
  document.body.append(dialog);
  dialog.showModal();
}
function updateQuickResult(event) {
  const target = event.target.closest('[data-quick-outcome]');
  const row = target?.closest('[data-quick-bet]');
  if (!row) return;
  const bet = bets.find(item => String(item.id) === row.dataset.quickBet);
  if (!bet || !openBet(bet)) return;
  const draft = getQuickDraft(bet);
  if (draft.saving) return;
  const index = Number(target.dataset.quickLeg);
  if (!Number.isInteger(index) || index < 0 || index >= draft.outcomes.length || !validQuickOutcome(target.dataset.quickOutcome)) return;
  draft.outcomes[index] = target.dataset.quickOutcome;
  paintQuickResult(row, draft);
  if (!draft.outcomes.every(validQuickOutcome)) return;
  if (!dateKey(draft.date)) {
    askQuickResultDate(bet, draft, row);
    return;
  }
  void saveQuickResult(bet, draft, row);
}
async function saveQuickResult(bet, draft, row) {
  const index = bets.indexOf(bet);
  if (index < 0 || draft.saving || !openBet(bet)) return;
  draft.saving = true;
  paintQuickResult(row, draft);
  const outcomes = draft.outcomes.slice();
  const actualProfit = calculateActualProfit(bet, outcomes);
  const updated = {...bet, legs:bet.legs.map((leg,i) => ({...leg, outcome:outcomes[i]})),
    eventFinishedDate:draft.date, actualProfit, result:outcomes.every(outcome=>outcome==='void') ? 'void' : actualProfit >= 0 ? 'won' : 'lost',
    verifiedAt:new Date().toISOString(), verificationMethod:'manual'};
  const owner = cloudUser?.id || null;
  bets[index] = updated;
  try {
    await save();
    if ((cloudUser?.id || null) !== owner) return;
    quickDrafts.delete(bet);
    const toast = $('#toast');
    toast.textContent = 'Resultado registrado · ' + signedCents(Math.round(actualProfit * 100));
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  } catch (error) {
    if ((cloudUser?.id || null) !== owner) return;
    const updatedIndex = bets.indexOf(updated);
    if (updatedIndex >= 0) {
      bets[updatedIndex] = bet;
      draft.saving = false;
      localStorage.setItem(owner ? `${STORAGE_KEY}:${owner}` : STORAGE_KEY, JSON.stringify(bets));
      updateDashboard();
      const toast = $('#toast');
      toast.textContent = 'No se pudo guardar. Pulsa de nuevo un resultado para reintentar.';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
    }
  }
}

async function reopenBet(button) {
  const index = bets.findIndex(item => String(item.id) === button.dataset.reopenBet);
  const bet = bets[index];
  if (!bet || button.disabled || !hasRegisteredResult(bet)) return;
  if (!window.confirm('¿Volver a poner esta apuesta como pendiente? Se quitará su resultado del balance, pero se conservará la apuesta.')) return;
  button.disabled = true;
  const updated = {...bet, result:'pending', actualProfit:0, verifiedAt:null, verificationMethod:null, eventFinishedDate:null,
    legs:bet.legs.map(({outcome, ...leg}) => leg)};
  const owner = cloudUser?.id || null;
  const toast = $('#toast');
  bets[index] = updated;
  try {
    await save();
    if ((cloudUser?.id || null) !== owner) return;
    toast.textContent = 'Apuesta devuelta a pendientes';
  } catch (error) {
    if ((cloudUser?.id || null) !== owner) return;
    const updatedIndex = bets.indexOf(updated);
    if (updatedIndex >= 0) {
      bets[updatedIndex] = bet;
      localStorage.setItem(owner ? `${STORAGE_KEY}:${owner}` : STORAGE_KEY, JSON.stringify(bets));
      updateDashboard();
    }
    toast.textContent = 'No se pudo volver a pendiente. El resultado anterior se conserva.';
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
function rowMarkup(bet, quick = false, canReopen = false) {
  const isDue = needsReview(bet);
  const capture = bet.capturePath ? `<button class="capture-link" data-open-cloud-capture="${escapeHtml(bet.capturePath)}">Ver captura adjunta</button>` : bet.captureId ? `<button class="capture-link" data-open-capture="${escapeHtml(bet.captureId)}">Ver captura adjunta (solo este dispositivo)</button>` : '';
  const noteButton = `<button class="bet-note-button" data-edit-note="${escapeHtml(bet.id)}">${bet.note ? 'Editar nota' : '＋ Añadir nota'}${bet.note ? '<span class="note-saved-mark" aria-label="Tiene una nota">●</span>' : ''}</button>`;
  const editButton = `<button type="button" class="bet-note-button" data-edit-bet="${escapeHtml(bet.id)}" aria-label="Editar apuesta ${escapeHtml(bet.event)}">✎ Editar apuesta</button>`;
  const reopenButton = canReopen ? `<button type="button" class="bet-note-button" data-reopen-bet="${escapeHtml(bet.id)}" aria-label="Volver a pendiente: ${escapeHtml(bet.event)}">↶ Volver a pendiente</button>` : '';
  const deleteButton = `<button type="button" class="bet-delete-button" data-delete-bet="${escapeHtml(bet.id)}" aria-label="Eliminar apuesta ${escapeHtml(bet.event)}">Eliminar</button>`;
  const bonus = bet.freebetValue || bet.legs.reduce((sum, leg) => sum + freebetAmount(leg), 0);
  const expected = bet.type === QUALIFYING_BONUS ? Number(bet.expectedFreebet) : 0;
  const expectedMarkup = Number.isFinite(expected) && expected > 0
    ? `<small class="analysis-summary">Freebet esperada: <strong>${money(expected)}</strong></small>` : '';
  const cash = totalStake(bet);
  const net = openBet(bet) ? potential(bet) : bet.actualProfit;
  const amount = bonus ? `<span class="amount-note">Freebet ${money(bonus)}</span><small>${money(cash)} en efectivo</small>` : money(cash);
  return `<tr${quick ? ` data-quick-bet="${escapeHtml(bet.id)}"` : ''} class="bet-row ${isDue ? 'due-row' : ''}"><td data-label="Evento"><div class="bet-title">${escapeHtml(bet.event)}</div><div class="bet-sub">${bet.player ? `${escapeHtml(bet.player)} · ` : ''}<span class="sport-label"><span aria-hidden="true">${sportEmoji(bet.sport)}</span> ${escapeHtml(bet.sport)}</span> · ${shortDate(bet.eventAt)}</div><div class="bet-row-tools">${capture}${editButton}${noteButton}${reopenButton}${deleteButton}</div></td><td data-label="Tipo"><span class="type-chip ${bonus ? 'free' : ''}">${escapeHtml(hasFreebetLeg(bet) ? 'Surebet con freebet' : bet.type)}</span>${expectedMarkup}</td><td data-label="Casas y selecciones"><div class="legs-cell">${legsMarkup(bet, quick)}</div>${hasRegisteredResult(bet) ? '<small class="analysis-summary">Resultado registrado</small>' : ''}</td><td class="amount" data-label="Importe jugado">${amount}</td><td class="bet-net ${betProfitTone(net)}" data-label="${openBet(bet) ? 'Beneficio potencial' : 'Resultado neto'}">${net > 0 ? '+' : ''}${money(net)}</td><td data-label="Estado">${statusMarkup(bet)}</td></tr>`;
}
function bindBetActions() {
  $$('[data-review]').forEach(button => button.addEventListener('click', () => settleBet(button.dataset.id, button.dataset.review)));
  document.querySelectorAll('[data-analyze]').forEach(button => button.addEventListener('click', () => analyzeBet(button.dataset.analyze)));
  document.querySelectorAll('[data-manual-review]').forEach(button => button.addEventListener('click', () => openManualReview(button.dataset.manualReview)));
  $$('[data-toggle-fb]').forEach(button => button.addEventListener('click', () => {
    const bet = bets.find(item => item.id === button.dataset.toggleFb); if (!bet) return;
    bet.promoEligible = !bet.promoEligible; bet.promoStatus = bet.promoEligible ? 'pending' : 'none'; save();
  }));
  $$('[data-toggle-fb-received]').forEach(button => button.addEventListener('click', () => {
    const bet = bets.find(item => item.id === button.dataset.toggleFbReceived); if (!bet || !bet.promoEligible) return;
    bet.promoStatus = bet.promoStatus === 'received' ? 'pending' : 'received'; save();
  }));
  $$('[data-open-capture]').forEach(button => button.addEventListener('click', () => openLinkedCapture(button.dataset.openCapture)));
  $$('[data-open-cloud-capture]').forEach(button => button.addEventListener('click', () => openCloudCapture(button.dataset.openCloudCapture)));
  $$('[data-edit-bet]').forEach(button => button.addEventListener('click', () => openFullBetEditor(button.dataset.editBet)));
  $$('[data-edit-note]').forEach(button => button.addEventListener('click', () => editBetNote(button.dataset.editNote)));
  $$('[data-delete-bet]').forEach(button => button.addEventListener('click', async () => {
    const id = button.dataset.deleteBet;
    const bet = bets.find(item => String(item.id) === id);
    if (!bet) return;
    const attachment = bet.capturePath ? ' También se eliminará su captura guardada en la nube.' : '';
    if (!window.confirm(`¿Eliminar la apuesta «${bet.event}»? Esta acción no se puede deshacer.${attachment}`)) return;
    button.disabled = true;
    try {
      if (cloudUser && !cloudLoaded) throw new Error('Espera a que las apuestas terminen de sincronizarse e inténtalo de nuevo.');
      let warning = '';
      if (cloud && cloudUser && cloudLoaded) {
        cloudQueue = cloudQueue.catch(() => {}).then(async () => {
          const { error } = await cloud.from('bets').delete().eq('user_id', cloudUser.id).eq('id', id);
          if (error) throw error;
          if (bet.capturePath) {
            const { error: captureError } = await cloud.storage.from('bet-captures').remove([bet.capturePath]);
            if (captureError) warning = `Apuesta eliminada; no se pudo borrar la captura: ${captureError.message}`;
          }
        });
        await cloudQueue;
      }
      bets = bets.filter(item => String(item.id) !== id);
      localStorage.setItem(cloudUser ? `${STORAGE_KEY}:${cloudUser.id}` : STORAGE_KEY, JSON.stringify(bets));
      updateDashboard();
      const toast = $('#toast'); toast.textContent = warning || 'Apuesta eliminada'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800);
    } catch (error) {
      button.disabled = false;
      const toast = $('#toast'); toast.textContent = `No se pudo eliminar: ${error.message}`; toast.classList.add('show');
    }
  }));
}


// Delegación necesaria porque las filas se regeneran al filtrar o actualizar la lista.
document.addEventListener('click', event => {
  const button = event.target.closest('[data-edit-odds]');
  if (!button) return;
  event.preventDefault();
  editBetOdds(button.dataset.editOdds, Number(button.dataset.legIndex));
});

function estimatedLegProfit(bet, legIndex, odds) {
  const leg = bet.legs[legIndex];
  if (!openBet(bet) || bet.type === 'Freebet' || bet.type === QUALIFYING_BONUS || hasFreebetLeg(bet) || isExchangeLay(leg) || /\b(contra|lay)\b/i.test(leg.selection || '')) return null;
  return Number((Number(leg.stake) * odds - totalStake(bet)).toFixed(2));
}
function editBetOdds(id, legIndex) {
  const bet = bets.find(item => String(item.id) === String(id));
  const leg = bet?.legs?.[legIndex];
  if (!bet || !leg) return;
  const canEditProfit = openBet(bet);
  const backdrop = document.createElement('div'); backdrop.className = 'analysis-backdrop';
  backdrop.innerHTML = `<section class="analysis-modal odds-modal" role="dialog" aria-modal="true" aria-labelledby="odds-title"><div class="modal-head"><div><div class="eyebrow">APUESTA REGISTRADA</div><h2 id="odds-title">Cambiar cuota</h2></div><button type="button" class="close-button" data-close-odds aria-label="Cerrar">×</button></div><p class="analysis-help"><b>${escapeHtml(bet.event)}</b><br>${escapeHtml(leg.bookmaker)} · ${escapeHtml(leg.selection)}</p><form class="odds-form"><label for="odds-value">Cuota<input id="odds-value" name="odds" type="number" min="1" step="0.001" value="${Number(leg.odds)}" required></label>${canEditProfit ? `<label for="odds-profit">Beneficio potencial de esta apuesta (€)<input id="odds-profit" name="profit" type="number" step="0.01" value="${Number(leg.profit)}" required></label>` : '<p class="form-hint">La apuesta ya está liquidada; solo se modificará la cuota guardada.</p>'}<p class="form-hint" data-odds-hint></p><div class="form-actions"><button type="button" class="secondary-button" data-close-odds>Cancelar</button><button type="submit" class="primary-button">Guardar cambios</button></div></form></section>`;
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-odds]').forEach(button => button.addEventListener('click', close));
  backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
  const oddsInput = backdrop.querySelector('[name="odds"]');
  const profitInput = backdrop.querySelector('[name="profit"]');
  const hint = backdrop.querySelector('[data-odds-hint]');
  const updateProfitPreview = () => {
    if (!profitInput) return;
    const nextOdds = Number(oddsInput.value);
    const predicted = Number.isFinite(nextOdds) ? estimatedLegProfit(bet, legIndex, nextOdds) : null;
    if (predicted === null) {
      hint.textContent = 'Este mercado es una freebet o una apuesta contra. Revisa y ajusta el beneficio potencial manualmente si cambia.';
    } else {
      profitInput.value = predicted.toFixed(2);
      hint.textContent = 'El beneficio se recalcula usando el importe de ambas apuestas. Puedes corregirlo manualmente si es necesario.';
    }
  };
  oddsInput.addEventListener('input', updateProfitPreview);
  updateProfitPreview();
  backdrop.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const nextOdds = Number(oddsInput.value);
    const nextProfit = profitInput ? Number(profitInput.value) : Number(leg.profit);
    if (!Number.isFinite(nextOdds) || nextOdds < 1 || (profitInput && !Number.isFinite(nextProfit))) { oddsInput.focus(); return; }
    const previousOdds = leg.odds, previousProfit = leg.profit;
    leg.odds = nextOdds;
    if (profitInput) leg.profit = nextProfit;
    const submit = backdrop.querySelector('[type="submit"]'); submit.disabled = true; submit.textContent = 'Guardando…';
    try {
      await save();
      close();
      const toast = $('#toast'); toast.textContent = cloudUser ? 'Cuota sincronizada con tu cuenta' : 'Cuota actualizada'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800);
    } catch (error) {
      leg.odds = previousOdds; leg.profit = previousProfit;
      localStorage.setItem(cloudUser ? `${STORAGE_KEY}:${cloudUser.id}` : STORAGE_KEY, JSON.stringify(bets)); updateDashboard();
      submit.disabled = false; submit.textContent = 'Guardar cambios';
      hint.textContent = `No se pudo sincronizar el cambio: ${error.message}`;
    }
  });
  oddsInput.focus(); oddsInput.select();
}

function editBetNote(id) {
  const bet = bets.find(item => item.id === id); if (!bet) return;
  const backdrop = document.createElement('div'); backdrop.className = 'analysis-backdrop';
  backdrop.innerHTML = `<section class="analysis-modal note-modal" role="dialog" aria-modal="true" aria-labelledby="note-title"><div class="modal-head"><div><div class="eyebrow">APUNTE PERSONAL</div><h2 id="note-title">${escapeHtml(bet.event)}</h2></div><button type="button" class="close-button" data-close-note aria-label="Cerrar">×</button></div><p class="analysis-help">Anota lo que quieras recordar: cómo preparaste la surebet, incidencias o algo que quieras revisar más adelante.</p><form class="note-form"><label for="bet-note-text">Nota</label><textarea id="bet-note-text" maxlength="1200" placeholder="Escribe una nota para esta apuesta…">${escapeHtml(bet.note || '')}</textarea><div class="form-actions">${bet.note ? '<button type="button" class="danger-button" data-delete-note>Eliminar nota</button>' : ''}<button type="button" class="secondary-button" data-close-note>Cancelar</button><button type="submit" class="primary-button">Guardar nota</button></div></form></section>`;
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-note]').forEach(button => button.addEventListener('click', close));
  backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
  backdrop.querySelector('[data-delete-note]')?.addEventListener('click', () => { bet.note = ''; bet.noteCreatedAt = ''; close(); save(); });
  backdrop.querySelector('form').addEventListener('submit', event => {
    event.preventDefault(); const value = backdrop.querySelector('textarea').value.trim();
    if (!value) { backdrop.querySelector('textarea').focus(); return; }
    if (!bet.note) { bet.noteCreatedAt = new Date().toISOString(); bet.noteMonth = monthKeyNow(); }
    bet.note = value; close(); save();
  });
  backdrop.querySelector('textarea').focus();
}
const BETFAIR_EXCHANGE_COMMISSION = 0.02;
function isBetfairExchange(leg) {
  return /betfair\s*exchange/i.test(String(leg.bookmaker || ''));
}
function commissionNote(bet) {
  const rates = [...new Set(bet.legs.filter(isBetfairExchange).map(leg => (exchangeCommission(leg) * 100).toLocaleString('es-ES', { maximumFractionDigits: 2 }) + ' %'))];
  return rates.length ? 'Comisión de Betfair Exchange estimada: ' + rates.join(' / ') + '. Si hay varias apuestas en el mismo mercado, comprueba el importe de la liquidación oficial.' : '';
}
function exchangeCommission(leg) {
  return Number.isFinite(leg.exchangeCommissionPct) && leg.exchangeCommissionPct >= 0 && leg.exchangeCommissionPct <= 100
    ? leg.exchangeCommissionPct / 100 : BETFAIR_EXCHANGE_COMMISSION;
}
function parseSpanishAmount(value) {
  const clean = String(value || '').replace(/\s/g, '');
  const normalized = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean;
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : NaN;
}
function exchangeLiability(leg) {
  if (leg.exchangeSide === 'lay') return Number(leg.stake || 0) * Math.max(0, Number(leg.odds || 1) - 1);
  const match = String(leg.selection || '').match(/\b(?:riesgo|obligaci[oó]n(?:es)?|liability)\s*(?::|de)?\s*(?:€|EUR)?\s*([\d.,]+)/i);
  const parsed = match ? parseSpanishAmount(match[1]) : NaN;
  return Number.isFinite(parsed) ? parsed : Number(leg.stake || 0) * Math.max(0, Number(leg.odds || 1) - 1);
}
function calculateActualProfit(bet, outcomes) {
  const net = outcomes.reduce((total, outcome, index) => {
    const leg = bet.legs[index] || {};
    const stake = Number(leg.stake || 0), odds = Number(leg.odds || 1);
    const exchange = isBetfairExchange(leg);
    const selection = String(leg.selection || '');
    const isLay = isExchangeLay(leg);
    const commission = exchange ? exchangeCommission(leg) : (Number(leg.backCommissionPct) || 0) / 100;
    const isFreebet = bet.type === 'Freebet' && /\b(?:freebet|apuesta gratuita)\b/i.test(selection);
    if (outcome === 'void') return total;
    const bonus = freebetAmount(leg) || (bet.isFreebetSingle && index === 0 ? (Number(bet.freebetValue) || 0) : 0);
    if (bonus) {
      // Only a cash payout counts; the face value of the bonus was never paid from cash.
      if (outcome !== 'won') return total;
      const cashProfit = bonus * Math.max(0, odds - 1) * (1 - commission);
      return total + cashProfit + (leg.freebetReturnCash === true ? bonus : 0);
    }
    if (exchange && isLay) {
      if (outcome === 'won') return total + stake * (1 - commission);
      if (outcome === 'lost') return total - exchangeLiability(leg);
      return total;
    }
    if (outcome === 'won') {
      const grossProfit = !exchange && !isFreebet && !commission && stake === leg.receiptStake && odds === leg.receiptOdds &&
        Number.isFinite(leg.receiptGross) && Math.abs(odds*stake-leg.receiptGross) <= .011
        ? leg.receiptGross - stake : stake * Math.max(0, odds - 1);
      return total + grossProfit * (1 - commission);
    }
    if (outcome === 'lost') return total - (isFreebet ? 0 : stake);
    return total;
  }, 0);
  return bet.type===QUALIFYING_BONUS ? Math.sign(net) * Math.round((Math.abs(net)+1e-10)*100)/100 : Number(net.toFixed(2));
}
function openManualReview(id) {
  const bet = bets.find(item => item.id === id);
  if (!bet || bet.result !== 'pending') return;
  const backdrop = document.createElement('div');
  backdrop.className = 'analysis-backdrop';
  const legs = bet.legs.map((leg, index) => {
    const outcome = ['won', 'lost', 'void'].includes(leg.outcome) ? leg.outcome : '';
    return '<label class="analysis-leg manual-leg"><span><b>' + escapeHtml(leg.bookmaker) + '</b><small>' + escapeHtml(leg.selection) + '</small></span><select data-manual-outcome="' + index + '" aria-label="Resultado de ' + escapeHtml(leg.bookmaker) + '"><option value="">Selecciona el resultado</option><option value="won" ' + (outcome === 'won' ? 'selected' : '') + '>Ganada</option><option value="lost" ' + (outcome === 'lost' ? 'selected' : '') + '>Perdida</option><option value="void" ' + (outcome === 'void' ? 'selected' : '') + '>Anulada</option></select></label>';
  }).join('');
  backdrop.innerHTML = '<section class="analysis-modal" role="dialog" aria-modal="true" aria-labelledby="manual-title"><div class="modal-head"><div><div class="eyebrow">VERIFICACIÓN MANUAL</div><h2 id="manual-title">' + escapeHtml(bet.event) + '</h2></div><button type="button" class="close-button" data-manual-close aria-label="Cerrar">×</button></div><p class="analysis-help">Indica el resultado liquidado en cada casa, aunque el encuentro siga en curso. BET4FUN calculará el beneficio neto. Comprueba siempre la liquidación oficial.</p><form class="analysis-form manual-review-form">' + legs + '<label style="display:grid;gap:5px">Fecha del resultado<input data-event-finished-date type="date" required><small>Si el evento terminó otro día, cambia la fecha.</small></label><div class="manual-profit-preview"><span>Beneficio / pérdida neta</span><b data-manual-profit>Elige el resultado de cada apuesta</b></div><p class="analysis-help">' + escapeHtml(commissionNote(bet)) + '</p><div class="form-actions"><button type="button" class="secondary-button" data-manual-close>Cancelar</button><button type="submit" class="primary-button" data-save-manual disabled>Guardar resultado</button></div></form></section>';
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-manual-close]').forEach(button => button.addEventListener('click', close));
  backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
  const selects = [...backdrop.querySelectorAll('[data-manual-outcome]')];
  const preview = backdrop.querySelector('[data-manual-profit]');
  const saveButton = backdrop.querySelector('[data-save-manual]');
  const finishDate = backdrop.querySelector('[data-event-finished-date]');
  finishDate.max = madridDay(new Date().toISOString());
  const suggestedDate = reportDay(bet);
  finishDate.value = suggestedDate && suggestedDate <= finishDate.max ? suggestedDate : '';
  finishDate.addEventListener('input', () => refreshPreview());
  const refreshPreview = () => {
    const outcomes = selects.map(select => select.value);
    const ready = outcomes.length === bet.legs.length && outcomes.every(Boolean);
    saveButton.disabled = !ready || !finishDate.value || !finishDate.validity.valid;
    preview.textContent = ready ? money(calculateActualProfit(bet, outcomes)) : 'Elige el resultado de cada apuesta';
  };
  selects.forEach(select => select.addEventListener('change', refreshPreview));
  backdrop.querySelector('.manual-review-form').addEventListener('submit', async event => {
    event.preventDefault();
    const outcomes = selects.map(select => select.value);
    if (!dateKey(finishDate.value) || !finishDate.validity.valid || outcomes.some(outcome => !['won', 'lost', 'void'].includes(outcome))) return;
    bet.eventFinishedDate = finishDate.value;
    bet.legs.forEach((leg, index) => { leg.outcome = outcomes[index]; });
    bet.actualProfit = calculateActualProfit(bet, outcomes);
    bet.result = outcomes.every(outcome => outcome === 'void') ? 'void' : bet.actualProfit >= 0 ? 'won' : 'lost';
    bet.verifiedAt = new Date().toISOString();
    bet.verificationMethod = 'manual';
    saveButton.disabled = true;
    saveButton.textContent = 'Guardando…';
    try { await save(); close(); }
    catch (error) {
      saveButton.disabled = false;
      saveButton.textContent = 'Guardar resultado';
      preview.textContent = 'No se pudo sincronizar: ' + error.message;
    }
  });
  refreshPreview();
}

async function analyzeBet(id) {
  const bet = bets.find(item => item.id === id); if (!bet || !eventFinished(bet)) return;
  const selections = automaticReviewSelections(bet);
  if (!selections) return;
  const backdrop = document.createElement('div'); backdrop.className = 'analysis-backdrop';
  backdrop.innerHTML = '<section class="analysis-modal" role="dialog" aria-modal="true" aria-labelledby="analysis-title"><div class="modal-head"><div><div class="eyebrow">ANÁLISIS AUTOMÁTICO</div><h2 id="analysis-title">' + escapeHtml(bet.event) + '</h2></div><button type="button" class="close-button" data-close-analysis aria-label="Cerrar">×</button></div><p class="analysis-help">BET4FUN intentará consultar el resultado y comparar cada selección. La cobertura depende del deporte, la fecha y el mercado. La consulta no guarda nada; comprueba la liquidación en la casa antes de introducirla.</p><div class="auto-analysis-status" role="status">Preparando consulta…</div><div class="auto-analysis-results"></div><div class="form-actions"><button type="button" class="secondary-button" data-close-analysis>Cerrar</button><button type="button" class="secondary-button" data-run-manual>Introducir resultado manual</button><button type="button" class="primary-button" data-run-auto-check>Buscar resultado</button></div></section>';
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-analysis]').forEach(button => button.addEventListener('click', close));
  backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
  const status = backdrop.querySelector('.auto-analysis-status');
  const results = backdrop.querySelector('.auto-analysis-results');
  const run = backdrop.querySelector('[data-run-auto-check]');
  backdrop.querySelector('[data-run-manual]').addEventListener('click', () => { backdrop.remove(); openManualReview(id); });
  const apiUrl = String(window.BET4FUN_API_URL || '').replace(/\/$/, '');
  if (!apiUrl) {
    status.textContent = 'La consulta automática todavía no está conectada. Falta configurar el backend de resultados.';
    run.disabled = true;
    return;
  }
  const runCheck = async () => {
    run.disabled = true; status.textContent = 'Consultando el resultado del encuentro…'; results.innerHTML = '';
    try {
      const response = await fetch(apiUrl + '/check-bet', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: bet.event, sport: bet.sport, player: bet.player,
          eventDate: bet.eventDate || String(bet.eventAt || '').slice(0, 10),
          legs: selections
        })
      });
      const data = await response.json();
      if (response.status === 429) throw new Error('El proveedor ha alcanzado su límite de consultas. Espera un minuto o introduce el resultado manualmente.');
      if (!response.ok && /free plans do not have access to this date/i.test(String(data.message || ''))) throw new Error('El plan de resultados no cubre esa fecha. Introduce el resultado manualmente.');
      if (!response.ok) throw new Error('No se pudo consultar el proveedor de resultados. Puedes introducir el resultado manualmente.');
      if (data.status !== 'verified' || !Array.isArray(data.legs)) {
        status.textContent = data.message || 'El proveedor no pudo confirmar automáticamente este evento o mercado.';
        return;
      }
      if (data.legs.length !== bet.legs.length || data.legs.some(item => !['won', 'lost', 'void'].includes(item.outcome))) {
        status.textContent = 'La respuesta no contiene un resultado completo y fiable para todas las selecciones.';
        return;
      }
      const outcomes = data.legs.map(item => item.outcome);
      const estimated = calculateActualProfit(bet, outcomes);
      status.textContent = 'Consulta completada. Contrasta los datos con la casa antes de registrar el resultado.';
      results.innerHTML = data.legs.map((item, index) => '<div class="analysis-result-row"><b>' + escapeHtml(bet.legs[index].bookmaker) + '</b><span>' + escapeHtml(bet.legs[index].selection) + '</span><strong class="outcome-' + item.outcome + '">' + (item.outcome === 'won' ? 'Ganada' : item.outcome === 'lost' ? 'No ganada' : 'Anulada') + (item.actual != null ? ' · ' + escapeHtml(item.actual) : '') + '</strong></div>').join('') + '<p class="analysis-help">Neto orientativo: <b>' + money(estimated) + '</b>. No se ha guardado ningún resultado. ' + escapeHtml(data.warning || '') + ' ' + escapeHtml(commissionNote(bet)) + '</p>';
      run.textContent = 'Volver a consultar';
      run.disabled = false;
    } catch (error) {
      status.textContent = error.message || 'No se pudo consultar el resultado. Inténtalo de nuevo más tarde.';
    } finally {
      if (run.textContent !== 'Volver a consultar') run.disabled = false;
    }
  };
  run.addEventListener('click', runCheck);
}

function renderRows() {
  const sorted = [...bets].sort((a, b) => b.date.localeCompare(a.date) || new Date(b.eventAt) - new Date(a.eventAt));
  const filtered = $('#filter-type')?.value || 'Todas';
  const visible = sorted.filter(b => filtered === 'Todas' || b.type === filtered);
  const eventStart = bet => {
    const exact = Date.parse(bet.eventAt || '');
    if (Number.isFinite(exact)) return exact;
    // Older entries can have an event day without a start time.
    const day = Date.parse(bet.eventDate ? `${bet.eventDate}T23:59:59` : '');
    return Number.isFinite(day) ? day : Infinity;
  };
  const pending = visible.filter(bet => !hasRegisteredResult(bet))
    .map(bet => ({ bet, start:eventStart(bet) }))
    .sort((a, b) => a.start === b.start ? 0 : a.start - b.start)
    .map(({ bet }) => bet);
  const finalized = visible.filter(hasRegisteredResult);
  const bonusCounts=manualBonusUI.renderList(filtered);
  const recentRows = $('#recent-rows');
  if (recentRows) recentRows.innerHTML = sorted.slice(0, 5).map(bet => rowMarkup(bet)).join('');
  $('#all-rows').innerHTML = pending.map(bet => rowMarkup(bet, Boolean(bet.legs?.length) && openBet(bet))).join('');
  $('#finished-rows').innerHTML = finalized.map(bet => rowMarkup(bet, false, true)).join('');
  const emptyNote = $('#empty-note');
  if (emptyNote) emptyNote.classList.toggle('visible', !sorted.length);
  const listEmpty = $('#list-empty');
  if (listEmpty) {
    listEmpty.textContent = pending.length||bonusCounts.pending ? '' : (visible.length ? 'No tienes apuestas pendientes con este filtro.' : 'Todavía no hay apuestas pendientes.');
    listEmpty.classList.toggle('visible',!pending.length&&!bonusCounts.pending);
  }
  const finishedEmpty = $('#finished-empty');
  if (finishedEmpty) {
    finishedEmpty.textContent = finalized.length||bonusCounts.finished ? '' : 'Aquí aparecerán las apuestas cuando tengan un resultado registrado.';
    finishedEmpty.classList.toggle('visible',!finalized.length&&!bonusCounts.finished);
  }
  $('#list-summary').textContent = (pending.length+bonusCounts.pending) + ' pendientes · ' + (finalized.length+bonusCounts.finished) + ' finalizados';
  $('#finished-count').textContent = String(finalized.length+bonusCounts.finished);
}

function renderDays() {
  if (!$('#day-groups')) return;
  const grouped = new Map();
  [...bets].sort((a, b) => b.date.localeCompare(a.date)).forEach(bet => grouped.set(bet.date, [...(grouped.get(bet.date) || []), bet]));
  const entries = [...grouped.entries()];
  $('#day-groups').innerHTML = entries.length ? entries.map(([day, dayBets]) => {
    const possible = dayBets.filter(b => openBet(b) && !needsReview(b)).reduce((s, b) => s + potential(b), 0);
    return `<section class="day-group"><div class="day-group-head"><div><span class="day-date">${escapeHtml(dayLabel(day))}</span><small>${dayBets.length} ${dayBets.length === 1 ? 'apuesta' : 'apuestas'}</small></div><div class="day-potential"><small>BENEFICIO POTENCIAL</small><b>${money(possible)}</b></div></div>${dayBets.map(b => `<div class="day-bet"><span class="day-bet-mark">${b.type === 'Surebet' ? 'S' : b.type === 'Freebet' ? 'F' : 'A'}</span><div class="day-bet-title"><b><span class="sport-emoji" aria-hidden="true">${sportEmoji(b.sport)}</span>${escapeHtml(b.event)}</b><small>${escapeHtml(b.player)} · ${escapeHtml(b.sport)}</small></div><strong>${openBet(b) && !needsReview(b) ? '+' + money(potential(b)) : needsReview(b) ? 'VERIFICAR' : money(b.actualProfit)}</strong></div>`).join('')}</section>`;
  }).join('') : '<div class="empty-note visible">Todavía no hay apuestas registradas.</div>';
}
const balanceCalendarSelection = new Map();
function monthlyCalendarMarkup(item, today, monthLabel) {
  const first = new Date(item.month + '-01T12:00:00Z');
  const end = new Date(first); end.setUTCMonth(end.getUTCMonth() + 1, 0);
  const blanks = (first.getUTCDay() + 6) % 7;
  const lastResultDay = [...item.days.keys()].sort().at(-1);
  const saved = balanceCalendarSelection.get(item.month);
  const selected = saved && saved <= today ? saved : lastResultDay || (today.startsWith(item.month) ? today : item.month + '-01');
  const dayCount = day => item.dayCounts.get(day) || 0;
  const button = number => {
    const day = item.month + '-' + String(number).padStart(2, '0');
    const hasResult = item.days.has(day), net = item.days.get(day) || 0, count = dayCount(day);
    const title = dayLabel(day) + (hasResult ? ': ' + signedCents(net) : ': sin resultados');
    const state = hasResult ? net > 0 ? ' bf-day-positive' : net < 0 ? ' bf-day-negative' : ' bf-day-neutral' : '';
    const display = signedCents(net);
    const mobileDisplay = display.replace(/\s*€$/, '');
    return `<button type="button" class="bf-calendar-day${state}" data-calendar-day="${day}" data-day-net="${net}" data-day-count="${count}" aria-label="${escapeHtml(title)}" aria-pressed="${day === selected}" ${day > today ? 'disabled' : ''}>
      <span class="bf-day-number">${number}</span>
      ${hasResult ? `<span class="bf-day-amount" ${display.length > 10 ? 'data-large' : ''}>${display}</span><span class="bf-day-mobile-amount" ${mobileDisplay.length > 6 ? 'data-large' : ''}>${mobileDisplay}</span><span class="bf-day-dot" aria-hidden="true"></span>` : ''}
    </button>`;
  };
  const total = item.days.get(selected) || 0, count = dayCount(selected);
  return `<div class="bf-month-content">
    <div class="bf-calendar" data-calendar-month="${item.month}">
      <div class="bf-calendar-grid" role="group" aria-label="Calendario de ${monthLabel} de ${item.month.slice(0,4)}">
        ${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(day => `<span class="bf-calendar-dow" aria-hidden="true">${day}</span>`).join('')}
        ${'<span aria-hidden="true"></span>'.repeat(blanks)}
        ${Array.from({length:end.getUTCDate()}, (_,i) => button(i + 1)).join('')}
      </div>
      <div class="bf-selected-day">
        <div aria-live="polite" aria-atomic="true"><b class="bf-selected-date">${escapeHtml(dayLabel(selected))}</b><small class="bf-selected-count">${balanceCalendarCount(count)}</small></div>
        <b class="bf-selected-amount" aria-live="polite" style="color:${resultTone(total)}">${signedCents(total)}</b>
        <button type="button" class="bf-day-open" data-show-balance-date="${selected}" ${selected > today ? 'hidden' : ''}>Ver resultados del día →</button>
      </div>
    </div>
    <aside class="bf-month-summary" aria-label="Desglose de ${monthLabel}">
      <h3>${monthLabel}</h3>
      <dl>
        <div><dt>Apuestas</dt><dd>${item.count}</dd></div>
        <div><dt>Bonos obtenidos</dt><dd>${item.bonusCount||0}</dd></div><div><dt>Resultado de apuestas y bonos</dt><dd style="color:${resultTone(item.bets)}">${signedCents(item.bets)}</dd></div>
        <div><dt>Gastos anotados</dt><dd>${money(item.costs / 100)}</dd></div>
        <div class="bf-month-summary-net"><dt>Neto del mes</dt><dd style="color:${resultTone(item.bets - item.costs)}">${signedCents(item.bets - item.costs)}</dd></div>
      </dl>
    </aside>
  </div>`;
}
function balanceCalendarCount(count) {
  return count ? count + (count === 1 ? ' resultado' : ' resultados') : 'Sin resultados';
}
function selectBalanceCalendarDay(button) {
  const day = button.dataset.calendarDay;
  const calendar = button.closest('[data-calendar-month]');
  if (!calendar || !dateKey(day) || button.disabled) return;
  balanceCalendarSelection.set(calendar.dataset.calendarMonth, day);
  for (const cell of calendar.querySelectorAll('[data-calendar-day][aria-pressed=true]')) cell.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  calendar.querySelector('.bf-selected-date').textContent = dayLabel(day);
  calendar.querySelector('.bf-selected-count').textContent = balanceCalendarCount(Number(button.dataset.dayCount));
  const amount = calendar.querySelector('.bf-selected-amount');
  const net = Number(button.dataset.dayNet);
  amount.textContent = signedCents(net);
  amount.style.color = resultTone(net);
  calendar.querySelector('[data-show-balance-date]').dataset.showBalanceDate = day;
  const picker = $('#daily-results-date');
  if (picker && day <= picker.max) { picker.value = day; renderDailyResults(); }
}
function monthlyOverviewMarkup(months, year, monthLabel, selectedMonth) {
  const values = new Map(months.map(item => [item.month, item.bets - item.costs]));
  const amounts = [...values.values()];
  const high = Math.max(0, ...amounts), low = Math.min(0, ...amounts);
  const span = (high - low) || 1, zero = high || low ? high / span * 100 : 50;
  const labels = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const selectedNet = values.get(selectedMonth);
  return `<section class="bf-month-overview" aria-label="Gráfica del neto mensual" style="--zero:${zero}%">
    <div class="bf-plot-heading"><b>Neto por mes</b><span>Después de gastos</span></div>
    <div class="bf-plot-grid">${labels.map((short, i) => {
      const month = year + '-' + String(i+1).padStart(2,'0');
      const net = values.get(month), label = monthLabel(month), active = month === selectedMonth;
      const top = net > 0 ? zero - net / span * 100 : zero;
      const length = Math.abs(net || 0) / span * 100;
      return `<button type="button" class="bf-plot-column" data-bf-plot-month="${month}"
        data-label="${label}" data-net="${net ?? ''}" aria-pressed="${active}"
        aria-label="${label}, ${net === undefined ? 'sin movimientos' : signedCents(net)}">
        <span class="bf-plot-slot" aria-hidden="true">${net === undefined ? '' : `<i class="${net < 0 ? 'negative' : net === 0 ? 'neutral' : ''}" style="top:${top}%;height:${length}%"></i>`}</span>
        <span aria-hidden="true">${short}</span></button>`;
    }).join('')}</div>
    <div class="bf-plot-value" aria-live="polite"><b>${monthLabel(selectedMonth)}</b><strong style="color:${resultTone(selectedNet)}">${selectedNet === undefined ? 'Sin movimientos' : signedCents(selectedNet)}</strong></div>
  </section>`;
}
function renderMonthlyProfitChart() {
  const host = $('#monthly-profit-chart'); if (!host) return;
  const panel = host.closest('.monthly-profit-panel');
  let picker = $('#monthly-profit-year');
  if (!picker) {
    panel.classList.remove('chart-panel');
    panel.querySelector('.panel-heading').style.cssText = 'flex-wrap:wrap;gap:12px';
    panel.querySelector('.panel-heading h2').textContent = 'Balance por mes';
    panel.querySelector('.panel-heading p').textContent = 'Apuestas por finalización y bonos por fecha efectiva, menos los gastos.';
    panel.querySelector('.day-stamp').outerHTML = '<label class="month-picker">Año<select id="monthly-profit-year" style="padding:6px 9px"></select></label>';
    host.removeAttribute('aria-label');
    const css = document.createElement('style');
    css.textContent = "\n#daily-results-panel{scroll-margin-top:82px}#monthly-profit-chart{container-type:inline-size}\n#monthly-profit-chart .bf-year-total{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:#eaf1e7;border:1px solid #dfe9dc;border-radius:12px;padding:13px 15px;margin:12px 0 4px;font-size:1rem}\n#monthly-profit-chart .bf-year-total strong{font-size:clamp(1.35rem,5cqi,1.9rem)}\n#monthly-profit-chart .bf-month{padding:14px 0;border-bottom:1px solid #e8e3d9}\n#monthly-profit-chart .bf-month:last-child{padding-bottom:0;border-bottom:0}\n#monthly-profit-chart .bf-month-title{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:1.04rem}\n#monthly-profit-chart .bf-month-title b:first-child::first-letter{text-transform:uppercase}\n#monthly-profit-chart .bf-month-title strong,#monthly-profit-chart .bf-year-total strong{font-variant-numeric:tabular-nums;white-space:nowrap}\n#monthly-profit-chart .bf-month-track{height:5px;border-radius:9px;background:#e6e2d9;margin:6px 0}\n#monthly-profit-chart .bf-month-track i{display:block;height:100%;border-radius:inherit}\n#monthly-profit-chart .bf-month-meta{display:block;color:#546259;line-height:1.5}\n#monthly-profit-chart .bf-month-details{margin-top:10px}\n#monthly-profit-chart .bf-month-toggle{display:flex;align-items:center;gap:9px;min-height:44px;width:fit-content;max-width:100%;box-sizing:border-box;padding:6px 11px 6px 7px;border:1px solid #d5e0d1;border-radius:10px;background:#f1f5ee;color:#28523a;font-size:.85rem;font-weight:700;line-height:1.25;cursor:pointer;list-style:none;transition:background .15s,border-color .15s}\n#monthly-profit-chart .bf-month-toggle::-webkit-details-marker{display:none}\n#monthly-profit-chart .bf-month-toggle::marker{content:''}\n#monthly-profit-chart .bf-month-toggle:hover,#monthly-profit-chart .bf-month-details[open]>.bf-month-toggle{background:#e8f0e5;border-color:#c3d4c0}\n#monthly-profit-chart .bf-month-toggle:focus-visible{outline:2px solid #2c6745;outline-offset:3px}\n#monthly-profit-chart .bf-month-toggle-icon{display:grid;place-items:center;flex:0 0 29px;height:29px;border-radius:7px;background:#dfeadd}\n#monthly-profit-chart .bf-month-toggle-icon svg,#monthly-profit-chart .bf-month-toggle-chevron{flex:none}\n#monthly-profit-chart .bf-month-toggle-chevron{margin-left:auto;color:#456a50;transition:transform .15s}\n#monthly-profit-chart .bf-month-details[open] .bf-month-toggle-chevron{transform:rotate(180deg)}\n#monthly-profit-chart .bf-month-toggle-close,#monthly-profit-chart .bf-month-details[open]>.bf-month-toggle .bf-month-toggle-open{display:none}\n#monthly-profit-chart .bf-month-details[open]>.bf-month-toggle .bf-month-toggle-close{display:inline}\n@container (max-width:539px){#monthly-profit-chart .bf-month-toggle{width:100%}}\n@media (prefers-reduced-motion:reduce){#monthly-profit-chart .bf-month-toggle,#monthly-profit-chart .bf-month-toggle-chevron{transition:none}}\n#monthly-profit-chart .bf-month-content{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:7px 0 0}\n#monthly-profit-chart .bf-calendar{min-width:0}\n#monthly-profit-chart .bf-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}\n#monthly-profit-chart .bf-calendar-dow{text-align:center;color:#515e54;font-size:.71rem;font-weight:700;padding:3px 0 4px}\n#monthly-profit-chart .bf-calendar-day{appearance:none;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;box-sizing:border-box;min-width:0;min-height:44px;padding:4px 1px;border:1px solid #e1ddd2;border-radius:7px;background:#faf8f3;color:#28352e;font:inherit;line-height:1.1;cursor:pointer}\n#monthly-profit-chart .bf-calendar-day:hover:not(:disabled){border-color:#77957d;background:#f0f3e8}\n#monthly-profit-chart .bf-calendar-day:disabled{opacity:.55;cursor:default}\n#monthly-profit-chart .bf-day-number{font-size:.87rem;font-variant-numeric:tabular-nums;font-weight:700}\n#monthly-profit-chart .bf-day-positive{color:#1f6039;background:#e8f3e7;border-color:#cfdfca}\n#monthly-profit-chart .bf-day-negative{color:#8e2d25;background:#f8eae5;border-color:#ecd2c9}\n#monthly-profit-chart .bf-day-neutral{background:#eeeee9;border-color:#dbddd5}\n#monthly-profit-chart .bf-calendar-day[aria-pressed=true]{border-color:#315c45;box-shadow:inset 0 0 0 1px #315c45}\n#monthly-profit-chart .bf-calendar-day:focus-visible,#monthly-profit-chart .bf-day-open:focus-visible{outline:2px solid #2c6745;outline-offset:1px}\n#monthly-profit-chart .bf-day-amount{display:none;font-variant-numeric:tabular-nums;white-space:nowrap;font-size:.7rem;font-weight:700}\n#monthly-profit-chart .bf-day-mobile-amount{display:none;font-variant-numeric:tabular-nums;white-space:nowrap;font-size:.67rem;font-weight:700}\n#monthly-profit-chart .bf-day-dot{height:5px;width:5px;border-radius:50%;background:currentColor}\n#monthly-profit-chart .bf-selected-day{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:7px 8px;padding:10px 11px;margin-top:8px;background:#f2f4eb;border:1px solid #e0e6d9;border-radius:9px}\n#monthly-profit-chart .bf-selected-date{display:block;font-size:.84rem;line-height:1.3}\n#monthly-profit-chart .bf-selected-count{display:block;color:#546259;font-size:.72rem;margin-top:3px}\n#monthly-profit-chart .bf-selected-amount{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:1rem}\n#monthly-profit-chart .bf-day-open{grid-column:1/-1;justify-self:start;min-height:36px;padding:4px 0;border:0;background:none;color:#285b3c;font:inherit;font-size:.82rem;font-weight:700;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n#monthly-profit-chart .bf-month-summary{padding:12px;border:1px solid #e4dfd4;border-radius:11px;background:#faf8f4;align-self:start}\n#monthly-profit-chart .bf-month-summary h3{margin:0 0 8px;font-size:1rem;text-transform:capitalize}\n#monthly-profit-chart .bf-month-summary dl{margin:0}\n#monthly-profit-chart .bf-month-summary dl div{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:7px 0;border-top:1px solid #e9e4da;font-size:.82rem}\n#monthly-profit-chart .bf-month-summary dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}\n#monthly-profit-chart .bf-month-summary dl .bf-month-summary-net{border:0;background:#eaf1e7;border-radius:7px;padding:8px;margin-top:4px;font-weight:700}\n@container (min-width:290px) and (max-width:539px){\n  #monthly-profit-chart .bf-day-mobile-amount:not([data-large]){display:block}\n  #monthly-profit-chart .bf-day-mobile-amount:not([data-large])+.bf-day-dot{display:none}\n}\n@container (min-width:540px){\n  #monthly-profit-chart .bf-calendar-day{min-height:48px}\n  #monthly-profit-chart .bf-day-amount:not([data-large]){display:block}\n  #monthly-profit-chart .bf-day-amount:not([data-large])~.bf-day-dot{display:none}\n}\n@container (min-width:820px){\n  #monthly-profit-chart .bf-month-content{grid-template-columns:minmax(0,1.85fr) minmax(0,1fr);gap:16px}\n}\n";
    css.textContent += `
      .bf-month-overview{margin:12px 0 16px;padding:12px clamp(6px,2.4cqw,14px);border:1px solid #dfe4d8;border-radius:10px;background:#f6f7ef}
      .bf-plot-heading,.bf-plot-value{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap}
      .bf-plot-heading span{font-size:.74rem;color:#596559}
      .bf-plot-grid{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:1px;margin:12px 0 7px}
      .bf-plot-column{display:grid;grid-template-rows:80px auto;gap:5px;width:100%;min-width:0;padding:0 0 4px;border:0;border-radius:4px;background:transparent;color:#4a574d;font-weight:700;line-height:1.2;font-family:inherit;font-size:clamp(8px,2.8cqw,12px);cursor:pointer}
      .bf-plot-column[aria-pressed=true]{background:#e2ebdf;color:#1f513b}.bf-plot-column:focus-visible{outline:2px solid #256247;outline-offset:1px}
      .bf-plot-slot{position:relative;display:block;height:80px}.bf-plot-slot::after{content:'';position:absolute;left:0;right:0;top:var(--zero);border-top:1px solid #aebdae}
      .bf-plot-slot i{position:absolute;left:22%;right:22%;min-height:2px;border-radius:3px;background:#407d57}
      .bf-plot-slot i.negative{background:#a82b27}.bf-plot-slot i.neutral{background:#7d8a82}
      .bf-plot-value{padding:7px 8px;border-top:1px solid #dfe4d8;font-size:.85rem;font-variant-numeric:tabular-nums}
      .bf-plot-value b{text-transform:capitalize}
      #monthly-profit-chart .bf-year-calendar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}
      #monthly-profit-chart .bf-year-month{display:grid;align-content:center;justify-items:center;gap:4px;min-width:0;min-height:60px;padding:7px 3px;border:1px solid #dcded1;border-radius:8px;background:#fcfaf2;color:#25332c;font:inherit;cursor:pointer}
      #monthly-profit-chart .bf-year-month b{max-width:100%;font-size:clamp(.65rem,3.55cqw,.92rem);line-height:1.2;text-transform:capitalize;overflow-wrap:anywhere}
      #monthly-profit-chart .bf-year-month small{max-width:100%;font-size:clamp(.62rem,2.95cqw,.81rem);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      #monthly-profit-chart .bf-year-month.positive{background:#edf4e9}
      #monthly-profit-chart .bf-year-month.negative{background:#f9eee8}
      #monthly-profit-chart .bf-year-month[aria-expanded=true]{border-color:#3e7453;box-shadow:inset 0 0 0 1px #3e7453}
      #monthly-profit-chart .bf-year-month:focus-visible{outline:2px solid #255e43;outline-offset:2px}
      #monthly-profit-chart .bf-month-drill[hidden]{display:none}
      #monthly-profit-chart .bf-month-drill{border-top:1px solid #dedecf;padding:12px 0 6px}
      #monthly-profit-chart .bf-month-drill h3{margin:0 0 8px}#monthly-profit-chart .bf-month-drill h3::first-letter{text-transform:uppercase}
      #monthly-profit-chart .bf-year-hint{margin:8px 0;color:#586359;font-size:.81rem}
      @container (min-width:650px){#monthly-profit-chart .bf-year-calendar{grid-template-columns:repeat(4,minmax(0,1fr))}}

      .bf-daily-disclosure{margin-top:12px;padding-top:10px;border-top:1px solid #dfded4}
      .bf-daily-disclosure>summary{cursor:pointer;min-height:44px;padding:10px 0;color:#275540;font-weight:750}
      .bf-daily-disclosure .cost-panel{margin:0;padding:9px 0 0}
    `;
    document.head.append(css);
    picker = $('#monthly-profit-year');
    picker.addEventListener('change', renderMonthlyProfitChart);
    host.addEventListener('click', event => {
      const monthButton = event.target.closest('[data-year-month]');
      if (monthButton) {
        const month = monthButton.dataset.yearMonth;
        host.dataset.openMonth = host.dataset.openMonth === month ? '' : month;
        const daily = $('#bf-daily-disclosure');
        if (daily) daily.open = false;
        renderMonthlyProfitChart();
        host.querySelector(`[data-year-month="${month}"]`)?.focus({preventScroll:true});
        return;
      }
      const bar = event.target.closest('[data-bf-plot-month]');
      if (bar) {
        host.dataset.plotMonth = bar.dataset.bfPlotMonth;
        for (const button of host.querySelectorAll('[data-bf-plot-month]')) button.setAttribute('aria-pressed',String(button === bar));
        const value = host.querySelector('.bf-plot-value'), net = bar.dataset.net;
        value.querySelector('b').textContent = bar.dataset.label;
        value.querySelector('strong').textContent = net === '' ? 'Sin movimientos' : signedCents(Number(net));
        value.querySelector('strong').style.color = resultTone(Number(net));
        return;
      }
      const cell = event.target.closest('[data-calendar-day]');
      if (cell) { selectBalanceCalendarDay(cell); return; }
      const day = event.target.closest('[data-show-balance-date]')?.dataset.showBalanceDate;
      const datePicker = $('#daily-results-date');
      if (!dateKey(day) || !datePicker || day > datePicker.max) return;
      datePicker.value = day;
      $('#bf-daily-disclosure').open = true;
      renderDailyResults();
      datePicker.focus({preventScroll:true});
      $('#daily-results-panel').scrollIntoView({block:'start'});
    });
  }
  const today = madridDay(new Date().toISOString());
  const currentYear = today.slice(0,4);
  const buckets = new Map();
  const bucketFor = month => {
    if (!buckets.has(month)) buckets.set(month, {month, count:0, bets:0, costs:0, days:new Map(), dayCounts:new Map()});
    return buckets.get(month);
  };
  for (const bet of bets) {
    if (!isSettledResult(bet.result)) continue;
    const day = reportDay(bet);
    if (!day || day > today) continue;
    const month = bucketFor(day.slice(0,7));
    const cents = betNetCents(bet);
    month.bets += cents;
    month.count++;
    month.days.set(day, (month.days.get(day) || 0) + cents);
    month.dayCounts.set(day, (month.dayCounts.get(day) || 0) + 1);
  }
  for(const row of manualBonusUI.receivedRows()){const day=row.actual_date,month=bucketFor(day.slice(0,7)),cents=Math.round(Number(row.actual_amount)*100);month.bets+=cents;month.bonusCount=(month.bonusCount||0)+1;month.days.set(day,(month.days.get(day)||0)+cents);month.dayCounts.set(day,(month.dayCounts.get(day)||0)+1);}
  for (const expense of expenses) {
    const day = dateKey(expense.date), cost = Number(expense.amount);
    if (!day || !Number.isFinite(cost) || cost <= 0) continue;
    bucketFor(day.slice(0,7)).costs += Math.round(cost * 100);
  }
  const years = [...new Set([currentYear, ...[...buckets.keys()].map(month => month.slice(0,4))])].sort().reverse();
  if (picker.dataset.years !== years.join(',')) {
    const previous = picker.value;
    picker.replaceChildren(...years.map(year => new Option(year, year)));
    picker.value = years.includes(previous) ? previous : currentYear;
    picker.dataset.years = years.join(',');
  }
  const months = [...buckets.values()].filter(item => item.month.startsWith(picker.value + '-')).sort((a,b) => b.month.localeCompare(a.month));
  if (!host.dataset.openMonth?.startsWith(picker.value + '-')) host.dataset.openMonth = '';
  const activeMonth = host.dataset.openMonth;
  const signature = JSON.stringify([today, picker.value, activeMonth, months.map(item => [item.month,item.count,item.bonusCount||0,item.bets,item.costs,[...item.days],[...item.dayCounts]])]);
  if (host.dataset.signature === signature) return;
  host.dataset.signature = signature;
  if (!host.dataset.plotMonth?.startsWith(picker.value + '-')) host.dataset.plotMonth = months[0]?.month || picker.value + '-01';
  const total = months.reduce((sum, item) => sum + item.bets - item.costs, 0);
  const monthLabel = key => new Date(key + '-01T12:00:00').toLocaleDateString('es-ES', {month:'long'});
  const selected = activeMonth ? buckets.get(activeMonth) || {month:activeMonth, bets:0, costs:0, count:0, days:new Map(), dayCounts:new Map()} : null;
  host.innerHTML = `
    <div class="bf-year-total"><b>Neto en ${picker.value}</b><strong style="color:${resultTone(total)}">${signedCents(total)}</strong></div>
    ${monthlyOverviewMarkup(months,picker.value,monthLabel,host.dataset.plotMonth)}
    <p class="bf-year-hint">Elige un mes para ver su calendario de días.</p>
    <div class="bf-year-calendar" role="group" aria-label="Calendario de meses de ${picker.value}">${Array.from({length:12}, (_, i) => {
      const month = picker.value + '-' + String(i+1).padStart(2,'0'), label = monthLabel(month), item = buckets.get(month);
      const net = item && item.bets - item.costs;
      return `<button type="button" class="bf-year-month ${net > 0 ? 'positive' : net < 0 ? 'negative' : ''}" data-year-month="${month}" aria-controls="bf-calendar-month-detail" aria-expanded="${month === activeMonth}" aria-label="${label}, ${item ? signedCents(net) : 'sin movimientos'}">
        <b>${label}</b><small style="color:${resultTone(net)}">${item ? signedCents(net) : 'Sin movimientos'}</small>
      </button>`;
    }).join('')}</div>
    <section class="bf-month-drill" id="bf-calendar-month-detail" ${selected ? '' : 'hidden'}>${selected ? `<h3>${monthLabel(selected.month)} de ${picker.value}</h3>${monthlyCalendarMarkup(selected, today, monthLabel(selected.month))}` : ''}</section>`;

}
const expenseBrands = {
  surebet: {label:'Surebet.com', icon:'data:image/webp;base64,UklGRuQBAABXRUJQVlA4TNcBAAAvH8AHEN+goG0bptv48/0LDYVtGym9/UfFZwaFbRspvdt/02fmr9JIkqIGhSP/YC4GUsCifk/w+bnPtq5Tlmx0iFKsUmdrUyGaXHSIJibbuu0D+/i1CXgiGQDBZw4g7f1h4OSzxGeDtNuYFQ5rW20bJHdLBpTi8s3+i4aQjBDR/wmw4L0f5h77bX88G1TxuK4HVNGOn95wFVC4rx92QOq0sADK61QY2GMNMhFRWhU1E9HAaKELqImIqGPu6XMFrm97g2Imlzk7gyja6bzxOXqbJKcXAHiZ2QlIncfOq0puHqciwGnWwFOi70W8z4HR7AYqRQtHaAHuXTGF1hoaWPdDsYTmEhpFDwO2FBmXUAHMHiprDuQukCfWh9kFKPNWS1nnMROlcVpKqRuzAJcDZlXhrSwdUVpKZVFlhvNQrX1O5KdEX3O/ij7MAM4UHJdvRKkCdihWis4lQpPqsSum0FJDA+t+AyVUODQpbmvgISSRjtHMDoDXoc9eVS/1w8zAYWYvQEVGbxOvF1HgaZ97g2LymLMziKKd9vUCipOZe2dWXBZt4OFjFqyJiDpGs/AJ8DyMRQCp4zAxcMbsBYAVCiiUFXjar2eDKh7X9YAq2mF/vPfD3GO/LQgA'},
  vilibets: {label:'Vilibets', icon:'data:image/webp;base64,UklGRhoEAABXRUJQVlA4TA4EAAAvKUAKACI52v4pknLMRcq6Bnd3d3d3d3d3d3eHdXfvwqneaC/B83TKCTzqY0y+pJ2uRhyiDsIzKyHRP6dC4tWsL0DoiWTbtgzZ+ogaGY7IO2zbbNm2bdt+NnpGz7Zt27aRFQHBbSNH0v9fedtdZbt6cs4z1/8J4EK5lVwXF+FW5hTOhJBTJB9npTTOBa7BgkAhQAzFSPgEnmE8Wjj4xvkxKMn98nyCnBJBtXCwYWk+vbEeV6Q2zpni4gKAwdTC1iIezUmftuFZmRBJo1DNbNKingi+OQn1KCHv4Htj/zinmABg8Gik++2Lo1Df9XMD12lwyXmLAQbEpZvnJqWun542LUfKt0Oo9+Khlgm3ARhW58CU+GUX6r57fWlk6Y4UG2uYUsXEz7s2zffmRaWxZW4I0uVjQyDi8drcMTMmAKxxehOFOtWxrT0hZstwMcS4kpz26wyYxrVynASZg7Gd2N7pqGdrS9c/RsPlvBCqk7u6/MD8XiIILlT5apUGYqfgX8yLRasdq4SpO5WU2YXDnVD/eS2c8xfXQOgcxMSPi1B3yte9WzgYgQwgCHvXlHzv4a2puWNijOA0tfZHtycdfGdpageDByBNS4aL1hcODIwDZBg02rhb9KtFqYXdQhpcoCS6BHnS5yNw+8LMLazuT2PLdOfyqIW6p9VkBMQFQeK33pEp7df1KfnL3i3UKA4XMNDofBfyyT+3v2fUbYxieI5nG1cg9N7cwunHWIDMn52DPeXLGQi+vza1MwcAaVw5VZQ6sKHCCJUY4/CWVqnVcwoCDlL/NLJMN88M+Xeurj5L1oGNiZ/Y1mi9dl7BmlMSXYJT0sdVqDfh494pCAyHHPBPqPBs4wh/NDezNQecZjYefHvSQj2z2oIAIIBVk0V7+9bXmBAk2xRxXleE3hk7BxkjAobZLVJp345803iHZRJBfQ65u+jMX++AGFIkWa5NMNv6oKkN6gADTKwKIT+h3pQvW9egXN8UUxsozGf+2d0tFcmWBQCMqg7g/8YljecF31qbWmeD4erpIT/buMfkWQlYa1OGC4c6zzu1ratvwvBsz/5/6utnJ27pBpNFBlUrlxz5dPG8NTN1kIkndrT5Qp7T6oVggMUEa0A8Mn5fQn56bCF7Rqe0n1vgwfW5qV02GK16M6erBIR8M37d3aN+B7c0AaGe+d2OAcFqDLBvQ6VU/Id5zfy/9N9XIPTB0sLJKqwyuBpZ+O2LU8CUX5bxmMYl1OVfOiCs0SfIRbEor7UH4t7sAc/TOuzR0tI5/+KCVjlNbO32xUGZ8jXlI8yvWtBJBNyFSouAEnSPzBePdMK4Pn26cKRvbOvfuS6w3KWYPksfnY+tq9tV43r9g+vgelgH8IdAfcXQDQrIoS7kRgI='}
};
function expenseBrand(key) { return Object.hasOwn(expenseBrands, key) ? expenseBrands[key] : null; }
function expenseBrandIcon(brand) {
  return brand ? `<img class="bf-expense-icon" src="${brand.icon}" alt="" width="21" height="21">` :
    '<span class="bf-expense-icon" aria-hidden="true">€</span>';
}
function setupExpensePanel() {
  const form = $('#cost-form'), panel = form.closest('.cost-panel');
  panel.id = 'surebet-costs';
  panel.querySelector('h2').textContent = 'Gastos de surebets';
  panel.querySelector('.panel-heading p').textContent = 'Guarda tus cuotas y otros gastos. Se restan del balance del mes del pago.';
  $('#cost-status').textContent = 'No se descuentan del resultado diario de las apuestas.';
  $('#cost-status').setAttribute('role','status');
  const css = document.createElement('style'); css.textContent = "\n#surebet-costs{scroll-margin-top:84px}\n#bf-costs-overview{display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;margin-top:18px;padding:12px 14px;background:#f4f6ed}\n#bf-costs-overview .bf-costs-overview-line{color:#536257;font-size:.81rem;margin:3px 0 0}\n#bf-costs-overview #bf-costs-shortcut{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid #d5e0d1;border-radius:8px;background:#f8faf5;color:#28523a;font-size:.86rem;font-weight:700;text-decoration:none}\n#bf-costs-overview #bf-costs-shortcut:hover{background:#e8f0e5}\n#surebet-costs #cost-form{grid-template-columns:1fr .8fr 1.4fr auto}\n#surebet-costs #cost-form>label{min-width:0}\n@media (max-width:760px){#surebet-costs #cost-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#surebet-costs .bf-expense-concept{grid-column:1/-1}}\n#surebet-costs .bf-expense-brands{grid-column:1/-1;border:0;margin:0;padding:0;min-width:0}\n#surebet-costs .bf-expense-brands legend{margin:0 0 7px;color:#4a564d;font-size:.76rem;font-weight:700}\n#surebet-costs .bf-expense-choices{display:flex;gap:6px;flex-wrap:wrap}\n#surebet-costs .bf-expense-choice{display:block;position:relative}\n#surebet-costs .bf-expense-choice input{position:absolute;width:1px;height:1px;opacity:0}\n#surebet-costs .bf-expense-choice .bf-expense-choice-body{display:flex;align-items:center;gap:5px;min-height:44px;padding:0 8px;border:1px solid #deddd1;border-radius:8px;background:#faf9f3;color:#303f36;cursor:pointer;font-size:.77rem;white-space:nowrap}\n#surebet-costs .bf-expense-choice input:checked + .bf-expense-choice-body{border-color:#61856a;background:#e8f0e5;color:#234b34;box-shadow:inset 0 0 0 1px #61856a}\n#surebet-costs .bf-expense-choice input:focus-visible + .bf-expense-choice-body,#bf-costs-shortcut:focus-visible{outline:2px solid #2c6745;outline-offset:2px}\n#surebet-costs .bf-expense-icon{display:inline-flex;flex:0 0 21px;width:21px;height:21px;align-items:center;justify-content:center;object-fit:contain;border-radius:5px;background:#ebece4;color:#536257}\n#surebet-costs .bf-expense-details{min-width:0;overflow-wrap:anywhere}\n#surebet-costs .bf-expense-details .bf-expense-name{display:flex;align-items:center;gap:7px}\n#surebet-costs .bf-expense-details .bf-expense-note{color:#546259;font-size:.75rem}\n#surebet-costs .bf-expense-details small{color:#546259}\n"; document.head.append(css);
  const choices = [...Object.entries(expenseBrands), ['other', null]];
  form.insertAdjacentHTML('afterbegin', `<fieldset class="bf-expense-brands"><legend>Plataforma</legend><div class="bf-expense-choices">${choices.map(([key,brand]) =>
    `<label class="bf-expense-choice"><input type="radio" name="provider" value="${key}" required><span class="bf-expense-choice-body">${expenseBrandIcon(brand)}${brand?.label || 'Otro'}</span></label>`
  ).join('')}</div></fieldset>`);
  const concept = form.elements.concept;
  const label = concept.closest('label');
  label.classList.add('bf-expense-concept');
  form.elements.amount.closest('label').after(label);
  const renderConcept = () => {
    const other = form.elements.provider.value === 'other';
    concept.required = other;
    label.firstChild.textContent = other ? 'Concepto' : 'Nota (opcional)';
    concept.placeholder = other ? 'Ej. Otra suscripción' : 'Ej. Plan mensual';
  };
  form.addEventListener('change', event => { if (event.target.name === 'provider') renderConcept(); });
  form.addEventListener('reset', () => queueMicrotask(renderConcept));
  renderConcept();
  const stats = $('.dashboard-stats');
  if (stats) {
    stats.insertAdjacentHTML('afterend', `<article class="panel" id="bf-costs-overview">
      <div><b>Gastos de surebets</b><p class="bf-costs-overview-line"><span id="bf-costs-current-total">0,00 €</span> este mes</p></div>
      <a href="#gastos" id="bf-costs-shortcut">Registrar gasto →</a>
    </article>`);
    $('#bf-costs-shortcut').addEventListener('click', event => { event.preventDefault(); showPage('gastos'); });
  }
}
function renderCosts() {
  const host = $('#cost-list'); if (!host) return;
  const sorted = [...expenses].sort((a,b) => String(b.date).localeCompare(String(a.date)));
  host.innerHTML = sorted.map(item => {
    const concept = String(item.concept || '');
    const detected = /\bsurebet(?:\.com)?\b/i.test(concept) ? 'surebet' : /\bvilibets(?:\.com)?\b/i.test(concept) ? 'vilibets' : '';
    const brand = expenseBrand(item.provider || detected);
    const title = brand?.label || concept || 'Otro gasto';
    const note = brand && concept && concept.toLowerCase() !== brand.label.toLowerCase() ? concept : '';
    return `<div class="cost-row"><div class="bf-expense-details"><b class="bf-expense-name">${expenseBrandIcon(brand)}${escapeHtml(title)}</b>
      <small>${escapeHtml(dateKey(item.date) ? dayLabel(item.date) : item.date)}</small>${note ? `<span class="bf-expense-note">${escapeHtml(note)}</span>` : ''}</div>
      <strong>−${money(item.amount)}</strong><button type="button" class="cost-delete" data-delete-expense="${escapeHtml(item.id)}" aria-label="Eliminar gasto de ${escapeHtml(title)}">Eliminar</button></div>`;
  }).join('');
  const current = madridDay(new Date().toISOString()).slice(0,7);
  const total = expenses.reduce((sum, item) => {
    const amount = Number(item.amount);
    return sum + (dateKey(item.date)?.startsWith(current) && Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) : 0);
  }, 0);
  const totalNode = $('#bf-costs-current-total');
  if (totalNode) totalNode.textContent = money(total / 100);
  $('#cost-empty').classList.toggle('visible', !sorted.length);
}
function normalizeSport(value) {
  const sport = String(value || '').toLocaleLowerCase('es-ES').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (/futbol americano|american football|nfl|cfl/.test(sport)) return 'Fútbol americano';
  if (/futbol|soccer|football|laliga|premier league|mls/.test(sport)) return 'Fútbol';
  if (/baloncesto|basket|nba|wnba|euroleague/.test(sport)) return 'Baloncesto';
  if (/tenis|tennis|wta|atp/.test(sport)) return 'Tenis';
  if (/voleibol|volleyball/.test(sport)) return 'Voleibol';
  if (/hockey/.test(sport)) return 'Hockey';
  if (/rugby/.test(sport)) return 'Rugby';
  if (/dardos|darts/.test(sport)) return 'Dardos';
  if (/beisbol|baseball|mlb/.test(sport)) return 'Béisbol';
  if (/mma|ufc|artes marciales/.test(sport)) return 'MMA';
  if (/cricket/.test(sport)) return 'Críquet';
  if (/golf/.test(sport)) return 'Golf';
  if (/snooker|billar/.test(sport)) return 'Snooker';
  if (/esport|e-sport|gaming/.test(sport)) return 'eSports';
  return value ? 'Otros' : 'Sin especificar';
}
function renderNextEvent() {
  if (!$('#next-event')) return;
  const next = bets.filter(openBet).sort((a, b) => new Date(a.reviewAfter) - new Date(b.reviewAfter))[0];
  if (!next) { $('#next-event').innerHTML = '<div class="empty-next">No hay apuestas pendientes de revisión.</div>'; return; }
  const due = needsReview(next);
  $('#next-event').innerHTML = `<div class="event-card ${due ? 'event-due' : ''}"><div class="event-card-top"><span class="event-sport"><span aria-hidden="true">${sportEmoji(next.sport)}</span> ${escapeHtml(next.sport)}</span><span class="event-countdown">${due ? 'HORA DE REVISAR' : 'INICIO ' + shortDate(next.eventAt)}</span></div><h3>${escapeHtml(next.event)}</h3><p>${escapeHtml(next.player)} · ${next.legs.map(l => escapeHtml(l.bookmaker)).join(' / ')}</p><div class="event-review"><span>${due ? 'El evento ya debería haber terminado.' : 'Aviso de revisión previsto tras el partido.'}</span><b>${due ? '¡Revisar resultado!' : '⏱ ' + shortDate(next.reviewAfter)}</b></div>${reviewActions(next)}</div>`;
}
function renderData() {
  const houses = new Map(), sports = new Map();
  bets.forEach(bet => {
    const sport = normalizeSport(bet.sport);
    const group = sports.get(sport) || { count: 0, potential: 0 };
    group.count += 1;
    if (openBet(bet) && !needsReview(bet)) group.potential += potential(bet);
    sports.set(sport, group);
    bet.legs.forEach(leg => {
      const house = houses.get(leg.bookmaker) || { count: 0, amount: 0 };
      house.count += 1;
      house.amount += Number(leg.stake || 0);
      houses.set(leg.bookmaker, house);
    });
  });
  const houseList = [...houses.entries()].sort((a, b) => b[1].amount - a[1].amount);
  const sportList = [...sports.entries()].sort((a, b) => b[1].count - a[1].count);
  renderCosts();
  $('#bookmaker-count').textContent = houseList.length;
  $('#bookmaker-volume').textContent = money(bets.reduce((sum, bet) => sum + totalStake(bet), 0));
  $('#bf-data-bet-count').textContent = bets.length;
  $('#bf-data-sport-count').textContent = sportList.length;
  const houseTotal = houseList.reduce((sum, [, item]) => sum + item.amount, 0);
  const sportsTotal = sportList.reduce((sum, [, item]) => sum + item.count, 0);
  const shades = ['#33694c','#5e8b6a','#85a98a','#a7bba1','#bfc9ae','#667d68'];
  const percent = (value, total) => total > 0 && Number.isFinite(value) ? Math.min(100, Math.max(0, value / total * 100)) : 0;
  const shareLabel = value => value > 0 && value < 0.1 ? '<0,1%' : new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 }).format(value) + '%';
  const distribution = (items, field, total, unit) => items.length ? `<div class="bf-data-distribution"><div><span>${unit}</span><strong>${field === 'amount' ? money(total) : total.toLocaleString('es-ES')}</strong></div><div class="bf-data-stack" aria-hidden="true">${items.map(([, item], index) => `<i style="width:${percent(item[field], total)}%;background:${shades[index % shades.length]}"></i>`).join('')}</div><small>${field === 'amount' ? 'Porcentaje sobre los importes de las selecciones (no equivale al dinero jugado si hay bonos o apuestas en contra).' : 'Porcentaje sobre el total de apuestas registradas.'}</small></div>` : '';
  const row = (name, value, share, subtitle, icon, index) => `<div class="visual-bar-row bf-data-row"><div class="bf-data-row-head"><div class="bf-data-row-name">${icon}<b>${escapeHtml(name)}</b></div><div class="bf-data-row-value"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(shareLabel(share))}</span></div></div><div class="visual-bar-track" aria-hidden="true"><i style="width:${share}%;background:${shades[index % shades.length]}"></i></div><small>${subtitle}</small></div>`;
  $('#bookmaker-chart').innerHTML = distribution(houseList,'amount',houseTotal,'Total por selecciones') + houseList.map(([name,item],index) => {
    const code = name.toLowerCase() === 'pokerstars' ? 'ps' : name.toLowerCase() === 'winamax' ? 'wx' : 'bk';
    const mark = code === 'ps' ? 'PS' : code === 'wx' ? 'W' : escapeHtml(name.slice(0,2).toUpperCase());
    return row(name,money(item.amount),percent(item.amount,houseTotal),`${item.count} ${item.count === 1 ? 'apuesta individual' : 'apuestas individuales'}`,`<span class="book-logo ${code}" aria-hidden="true">${mark}</span>`,index);
  }).join('');
  $('#sport-chart').innerHTML = distribution(sportList,'count',sportsTotal,'Total de apuestas') + sportList.map(([sport,item],index) =>
    row(sport,`${item.count} ${item.count === 1 ? 'apuesta' : 'apuestas'}`,percent(item.count,sportsTotal),`Beneficio potencial <b class="${betProfitTone(item.potential)}">${escapeHtml(money(item.potential))}</b>`,`<span class="bf-data-sport-icon" aria-hidden="true">${sportEmoji(sport)}</span>`,index)
  ).join('');
  $('#bookmaker-chart-empty').classList.toggle('visible', !houseList.length);
  $('#sport-chart-empty').classList.toggle('visible', !sportList.length);
  renderNoteAnalysis();
}
function renderNoteAnalysis() {
  const picker = $('#notes-month');
  if (!picker.value) picker.value = todayKey().slice(0, 7);
  const month = picker.value;
  const notes = bets.filter(bet => bet.note?.trim() && (bet.noteMonth || (bet.noteCreatedAt ? new Date(bet.noteCreatedAt).toLocaleDateString('sv-SE').slice(0, 7) : '')) === month)
    .sort((a, b) => new Date(b.noteCreatedAt) - new Date(a.noteCreatedAt));
  const stopWords = new Set('para como pero porque desde hasta sobre entre esta este estas estos una uno unas unos que con por sin del las los sus han fue son mas muy tambien cada cuando donde esto eso hay sido'.split(' '));
  const themes = new Map();
  notes.forEach(bet => {
    const words = new Set(bet.note.toLocaleLowerCase('es-ES').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{4,}/g) || []);
    words.forEach(word => { if (!stopWords.has(word)) themes.set(word, (themes.get(word) || 0) + 1); });
  });
  const repeated = [...themes].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('#notes-insights').innerHTML = notes.length ? `<div class="notes-summary-card"><div class="notes-summary-number">${notes.length}</div><div><b>${notes.length === 1 ? 'nota guardada' : 'notas guardadas'} en ${escapeHtml(new Date(`${month}-15T12:00:00`).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }))}</b><p>${repeated.length ? `Temas que se repiten en varias notas: ${repeated.map(([word, count]) => `<span class="note-theme">${escapeHtml(word)} · ${count}</span>`).join(' ')}` : 'Aún no hay palabras clave que se repitan en varias notas.'}</p><small>Conclusiones orientativas a partir de palabras repetidas; revisa el contexto de cada nota.</small></div></div>` : '';
  $('#notes-list').innerHTML = notes.map(bet => `<article class="saved-note"><div><b>${escapeHtml(bet.event)}</b><small>${escapeHtml(bet.sport || 'Deporte sin especificar')} · ${shortDate(bet.noteCreatedAt)}</small></div><p>${escapeHtml(bet.note)}</p><button type="button" class="text-button" data-edit-note="${escapeHtml(bet.id)}">Editar nota</button></article>`).join('');
  $('#notes-empty').classList.toggle('visible', !notes.length);
  $$('#notes-list [data-edit-note]').forEach(button => button.addEventListener('click', () => editBetNote(button.dataset.editNote)));
}
// Group settled results by the event's finish date, independently of validation.
const madridDateFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
});
function madridDay(value) {
  const ms = typeof value === 'string' ? Date.parse(value) : NaN;
  if (!Number.isFinite(ms)) return null;
  const parts = Object.fromEntries(madridDateFormat.formatToParts(ms).map(({type,value}) => [type,value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
function isSettledResult(result) {
  return ['won', 'lost', 'void'].includes(result);
}
function dateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const time = Date.parse(value + 'T12:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? value : null;
}
function eventDay(bet) {
  return madridDay(bet.eventAt) || dateKey(bet.eventDate);
}
function reportDay(bet) {
  return dateKey(bet.eventFinishedDate) || eventDay(bet);
}
function betNetCents(bet) {
  const net = Number(bet.actualProfit ?? 0);
  return bet.result === 'void' || !Number.isFinite(net) ? 0 : Math.round(net * 100);
}
const signedCents = cents => (cents > 0 ? '+' : '') + money(cents / 100);
const resultTone = cents => cents > 0 ? '#246346' : cents < 0 ? '#a82b27' : 'inherit';
let dailyEditorReturnId = null;
let lastDailyCardsMarkup = null;
function dailyBetCard(bet, cents) {
  const name = escapeHtml(bet.event || 'Apuesta sin nombre');
  const sport = escapeHtml(bet.sport || '');
  const kind = escapeHtml(hasFreebetLeg(bet) ? 'Surebet con freebet' : bet.type || 'Apuesta');
  const voided = bet.result === 'void';
  return `<article class="bf-day-bet-card">
    <div><b class="bf-day-bet-event">${name}</b>
      <div class="bf-day-bet-meta">${sport ? `<span><span aria-hidden="true">${sportEmoji(bet.sport)}</span> ${sport}</span>` : ''}<span class="bf-day-bet-type">${kind}</span>${voided ? '<span class="bf-day-bet-void">Anulada</span>' : ''}</div>
    </div>
    <div class="bf-day-bet-end"><b class="bf-day-bet-net" style="color:${voided ? '#5d665f' : resultTone(cents)}">${signedCents(cents)}</b>
      <button class="bf-day-bet-edit" type="button" data-edit-daily-bet="${escapeHtml(bet.id)}" aria-label="Editar apuesta: ${name}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m14 7 3 3M5 19l4-1 10-10a2.1 2.1 0 0 0-3-3L6 15l-1 4Z"/></svg>Editar</button>
    </div>
  </article>`;
}
function renderDailyResults() {
  const chart = $('.monthly-profit-panel');
  if (!chart) return;
  if (!$('#daily-results-panel')) {
    chart.insertAdjacentHTML('beforeend', `<details class="bf-daily-disclosure" id="bf-daily-disclosure"><summary>Consultar un día concreto</summary><section class="cost-panel" id="daily-results-panel" aria-labelledby="daily-results-title">
      <div class="panel-heading bf-daily-heading">
        <div><h2 id="daily-results-title">Balance diario</h2><p>Apuestas por fecha de finalización; bonos por fecha efectiva. No incluye suscripciones.</p></div>
        <label class="month-picker bf-daily-field">Elige un día<input id="daily-results-date" type="date"></label>
      </div>
      <div class="bf-day-total" aria-live="polite">
        <div class="bf-day-total-label"><b id="daily-results-label"></b><small id="daily-results-count"></small></div>
        <b id="daily-results-net"></b>
      </div>
      <div class="bf-day-bets" id="daily-results-bets"></div>
      <p class="cost-status" id="daily-results-note" hidden></p>
    </section></details>`);
    const style = document.createElement('style');
    style.textContent = "\n#daily-results-panel .bf-daily-heading{flex-wrap:wrap;gap:12px}\n#daily-results-panel .bf-daily-field{display:flex;flex-direction:column;align-items:flex-start;gap:5px;width:min(100%,13rem);font-size:.77rem}\n#daily-results-panel #daily-results-date{display:block;width:100%;min-width:0;box-sizing:border-box;min-height:44px;padding:8px 11px;background:#faf8f3;border:1px solid #d5d9cd;border-radius:8px;color:#24342d;font:inherit;font-size:16px;font-variant-numeric:tabular-nums}\n#daily-results-panel .bf-day-total{display:flex;justify-content:space-between;align-items:center;gap:8px 12px;flex-wrap:wrap;margin:11px 0;padding:11px 13px;border:1px solid #dce5d8;border-radius:10px;background:#edf3e9}\n#daily-results-panel .bf-day-total-label{flex:1 1 11rem;min-width:0;line-height:1.35}\n#daily-results-panel .bf-day-total-label small{display:block;font-size:.76rem;color:#546259;margin-top:3px}\n#daily-results-panel #daily-results-net{color:#26352e;font-size:1.35rem;font-variant-numeric:tabular-nums;white-space:nowrap;margin-left:auto}\n#daily-results-panel .bf-day-bets{display:grid;gap:8px}\n#daily-results-panel .bf-day-bet-card{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 12px;padding:8px 11px;border:1px solid #e4e0d5;border-radius:10px;background:#fdfbf6}\n#daily-results-panel .bf-day-bet-event{display:block;color:#222d32;font-size:.91rem;line-height:1.35;overflow-wrap:anywhere}\n#daily-results-panel .bf-day-bet-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 7px;margin-top:5px;color:#526058;font-size:.74rem;line-height:1.35;overflow-wrap:anywhere}\n#daily-results-panel .bf-day-bet-type,#daily-results-panel .bf-day-bet-void{border-radius:5px;padding:2px 6px;background:#efeee8}\n#daily-results-panel .bf-day-bet-end{display:grid;justify-items:end;gap:0;align-items:center}\n#daily-results-panel .bf-day-bet-net{font-size:.96rem;font-variant-numeric:tabular-nums;white-space:nowrap}\n#daily-results-panel .bf-day-bet-edit{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:0 6px;margin-right:-5px;border:0;border-radius:7px;background:transparent;color:#285b3c;font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}\n#daily-results-panel .bf-day-bet-edit:hover{background:#e9f1e6}\n#daily-results-panel .bf-day-bet-edit:focus-visible,#daily-results-panel #daily-results-date:focus-visible{outline:2px solid #2c6745;outline-offset:2px}\n#daily-results-panel #daily-results-note{margin-top:10px;line-height:1.4}\n";
    document.head.append(style);
    $('#daily-results-date').addEventListener('change', renderDailyResults);
    $('#daily-results-bets').addEventListener('click', event => {
      const button = event.target.closest('[data-edit-daily-bet]');
      if (!button) return;
      const id = button.dataset.editDailyBet;
      openFullBetEditor(id);
      if ($('#modal').classList.contains('open')) {
        dailyEditorReturnId = id;
        $('#close-modal').focus({preventScroll:true});
      }
    });
  }
  const today = madridDay(new Date().toISOString());
  const picker = $('#daily-results-date');
  picker.max = today;
  if (!dateKey(picker.value) || picker.value > today) picker.value = today;
  const day = picker.value;
  const settled = bets.filter(bet => isSettledResult(bet.result));
  const rows = settled.filter(bet => reportDay(bet) === day).map(bet => ({bet, cents:betNetCents(bet)}));
  const bonusRows=manualBonusUI.receivedRows().filter(row=>row.actual_date===day);
  const total = rows.reduce((sum,row) => sum + row.cents, 0)+bonusRows.reduce((sum,row)=>sum+Math.round(Number(row.actual_amount)*100),0);
  $('#daily-results-label').textContent = day === today ? 'Balance de hoy' : dayLabel(day);
  $('#daily-results-count').textContent = `${rows.length} ${rows.length === 1 ? 'apuesta con resultado' : 'apuestas con resultado'}${bonusRows.length?' · '+bonusRows.length+' bonos obtenidos':''}`;
  const totalNode = $('#daily-results-net');
  totalNode.textContent = signedCents(total);
  totalNode.style.color = resultTone(total);
  const markup = [...rows.map(({bet,cents})=>dailyBetCard(bet,cents)),...bonusRows.map(row=>'<article class="bf-day-bet-card"><div><b class="bf-day-bet-event">Bono obtenido · '+escapeHtml(row.bookmaker)+'</b><small>Ganancia real</small></div><b>'+signedCents(Math.round(Number(row.actual_amount)*100))+'</b></article>')].join('')||'<p class="cost-status">No hay resultados para este día.</p>';
  if (markup !== lastDailyCardsMarkup) {
    $('#daily-results-bets').innerHTML = markup;
    lastDailyCardsMarkup = markup;
  }
  const notes = [];
  if (rows.some(({bet}) => !dateKey(bet.eventFinishedDate))) notes.push('Si no hay fecha de finalización guardada, se usa la fecha del evento. Puedes corregirla en Editar apuesta.');
  if (settled.some(bet => !reportDay(bet))) notes.push('Los registros sin fecha del evento no se asignan a ningún día.');
  const note = $('#daily-results-note');
  note.hidden = !notes.length;
  note.textContent = notes.join(' ');
}
function registrationDayBalance(dayBets, bonus = {amountCents:0,count:0}, actual = {amountCents:0,count:0}) {
  let confirmedCents = 0, pendingCents = 0;
  for (const bet of dayBets) {
    if (isSettledResult(bet.result)) {
      confirmedCents += betNetCents(bet);
    } else if (openBet(bet) && bet.type !== 'Apuesta simple') {
      // Keep eligible estimates even when the event ended or will be played on another day.
      const estimate = potential(bet);
      if (Number.isFinite(estimate)) pendingCents += Math.round(estimate * 100);
    }
  }
  const bonusCents=bonus.amountCents||0, bonusCount=bonus.count||0;
  pendingCents+=bonusCents;confirmedCents+=actual.amountCents||0;
  return {confirmedCents, pendingCents, bonusCents, bonusCount, actualBonusCents:actual.amountCents||0,actualBonusCount:actual.count||0,totalCents:confirmedCents + pendingCents};
}

function registrationMonthBalances(month, allBets, bonusDays = new Map(), actualDays = new Map()) {
  const days = new Date(Date.UTC(+month.slice(0,4), +month.slice(5,7), 0)).getUTCDate();
  const buckets = Array.from({length:days}, () => []);
  for (const bet of allBets) {
    const day = dateKey(bet.date);
    if (day?.startsWith(month + '-')) buckets[+day.slice(8) - 1].push(bet);
  }
  return buckets.map((dayBets, i) => ({
    ...registrationDayBalance(dayBets,bonusDays.get(month + '-' + String(i+1).padStart(2,'0')),actualDays.get(month + '-' + String(i+1).padStart(2,'0'))),
    count:dayBets.length,
    day:month + '-' + String(i+1).padStart(2,'0')
  }));
}
function renderRegistrationEstimateChart() {
  const plot = $('#registration-estimate-plot');
  const picker = $('#registration-estimate-month');
  const dayPicker = $('#registration-estimate-day');
  const details = $('#registration-estimate-values');
  if (!plot || !picker || !dayPicker || !details) return;
  const today = madridDay(new Date().toISOString()), currentMonth = today.slice(0,7);
  const bonusDays=manualBonusUI.pendingDays(), actualDays=manualBonusUI.receivedDays();
  const knownMonths = new Set([currentMonth]);
  for(const date of [...bonusDays.keys(),...actualDays.keys()])knownMonths.add(date.slice(0,7));
  for (const bet of bets) {
    const date = dateKey(bet.date);
    if (date && date <= today) knownMonths.add(date.slice(0,7));
  }
  // Include at least the last year and every intervening month in the history.
  const cursor = new Date(Date.UTC(+today.slice(0,4), +today.slice(5,7)-1, 1));
  const earliest = [...knownMonths].sort()[0];
  for (let i=0; i<1200 && (i<12 || cursor.toISOString().slice(0,7) >= earliest); i++,cursor.setUTCMonth(cursor.getUTCMonth()-1)) {
    knownMonths.add(cursor.toISOString().slice(0,7));
  }
  const monthKeys = [...knownMonths].sort().reverse();
  if (picker.dataset.months !== monthKeys.join(',')) {
    const selection = picker.value;
    const label = new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric',timeZone:'UTC'});
    picker.replaceChildren(...monthKeys.map(month => new Option(label.format(new Date(month+'-01T12:00:00Z')),month)));
    picker.value = monthKeys.includes(selection) ? selection : currentMonth;
    picker.dataset.months = monthKeys.join(',');
  }
  const month = picker.value;
  const rows = registrationMonthBalances(month, bets,bonusDays,actualDays);
  if (dayPicker.dataset.month !== month) {
    dayPicker.replaceChildren(...rows.map((row,i) => new Option(row.day === today ? 'Hoy ('+(i+1)+')' : String(i+1), String(i))));
    dayPicker.value = String(month === currentMonth ? +today.slice(8)-1 : Math.max(0,rows.map(row=>Boolean(row.count||row.bonusCount||row.actualBonusCount)).lastIndexOf(true)));
    dayPicker.dataset.month = month;
  }
  const showDay = () => {
    const row = rows[+dayPicker.value];
    if (!row) return;
    details.innerHTML = row.count || row.bonusCount || row.actualBonusCount
      ? '<span>Confirmado: <b>'+signedCents(row.confirmedCents)+'</b></span><span>Pendiente: <b>'+signedCents(row.pendingCents)+'</b></span>'+(row.bonusCount?'<span>Incluye bonos registrados: <b>'+signedCents(row.bonusCents)+'</b></span>':'')+(row.actualBonusCount?'<span>Bonos obtenidos: <b>'+signedCents(row.actualBonusCents)+'</b></span>':'')+'<strong>Balance estimado: '+signedCents(row.totalCents)+'</strong>'
      : '<span>Sin apuestas ni bonos previstos este día.</span><strong>Balance estimado: '+signedCents(0)+'</strong>';
    plot.querySelector('[data-estimate-marker]')?.setAttribute('x', String((+dayPicker.value)*12));
  };
  picker.onchange = renderRegistrationEstimateChart;
  dayPicker.onchange = showDay;
  // Stack same-sign amounts. Opposite signs share a day column, not a stack.
  const positive = row => Math.max(0,row.confirmedCents) + Math.max(0,row.pendingCents);
  const negative = row => Math.min(0,row.confirmedCents) + Math.min(0,row.pendingCents);
  const highest = Math.max(0,...rows.map(positive));
  const lowest = Math.min(0,...rows.map(negative));
  const y = value => highest === lowest ? 66 : 10 + (highest-value)/(highest-lowest)*112;
  const zero = y(0);
  const width = rows.length*12;
  const bar = (left,start,cents,kind,fill) => {
    if (!cents) return '';
    const from = y(start), to = y(start+cents);
    const top = cents > 0 ? Math.min(to,from-0.8) : from;
    return '<rect data-estimate-segment="'+kind+'" x="'+left+'" y="'+top+'" width="7" height="'+Math.max(0.8,Math.abs(to-from))+'" fill="'+fill+'"/>';
  };
  plot.innerHTML = '<svg class="bf-estimate-svg" viewBox="0 0 '+width+' 132" preserveAspectRatio="none" aria-hidden="true">'
    +'<defs><pattern id="bf-estimate-pending" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#c6d9c4"/><path d="M-1 1L1-1M0 3L3 0M2 4L4 2" fill="none" stroke="#71957d" stroke-width=".55"/></pattern></defs>'
    +'<rect width="'+width+'" height="132" fill="transparent" pointer-events="all"/>'
    +'<rect data-estimate-marker x="0" y="0" width="12" height="132" rx="2" fill="#edf1e8"/>'
    +'<path d="M 0 '+zero+' H '+width+'" stroke="#8ca293" stroke-width="1" vector-effect="non-scaling-stroke" />'
    +rows.map((row,i)=>{
      const left = i*12+2.5;
      const start = Math.sign(row.confirmedCents) === Math.sign(row.pendingCents) ? row.confirmedCents : 0;
      return '<g data-estimate-day="'+(i+1)+'">'+bar(left,0,row.confirmedCents,'confirmed','#31684b')
        +bar(left,start,row.pendingCents,'pending','url(#bf-estimate-pending)')+'</g>';
    }).join('')
    +'</svg><div class="bf-estimate-ticks" style="--days:'+rows.length+'" aria-hidden="true">'+rows.map((row,i)=>'<span>'+((i===0||[4,9,14,19,24].includes(i)||i===rows.length-1)?i+1:'')+'</span>').join('')+'</div>';
  plot.onclick = event => {
    const svg = event.target.closest('svg');
    if (!svg) return;
    const bounds = svg.getBoundingClientRect();
    if (!bounds.width) return;
    dayPicker.value = String(Math.max(0,Math.min(rows.length-1,Math.floor((event.clientX-bounds.left)/bounds.width*rows.length))));
    showDay();
  };
  showDay();
}
function updateDashboard() {
  const today = madridDay(new Date().toISOString()), todayBets = bets.filter(b => b.date === today);
  const todayBalance = registrationDayBalance(todayBets,manualBonusUI.pendingDays().get(today),manualBonusUI.receivedDays().get(today));
  const pending = bets.filter(openBet).length;
  const current = madridDay(new Date().toISOString());
  const writePeriod = (prefix, profitId, summaryId) => {
    const settled = bets.filter(bet => {
      const day = isSettledResult(bet.result) && reportDay(bet);
      return day && day.startsWith(prefix) && day <= current;
    });
    const earned=manualBonusUI.receivedRows().filter(row=>row.actual_date.startsWith(prefix)), gross=settled.reduce((sum, bet)=>sum+betNetCents(bet),0)+earned.reduce((sum,row)=>sum+Math.round(Number(row.actual_amount)*100),0);
    const cost = expenses.filter(item => dateKey(item.date)?.startsWith(prefix)).reduce((sum, item) => {
      const amount = Number(item.amount);
      return sum + (Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) : 0);
    }, 0);
    $('#' + profitId).textContent = signedCents(gross - cost);
    $('#' + summaryId).textContent = settled.length + (settled.length === 1 ? ' apuesta con resultado' : ' apuestas con resultado') + (earned.length?' · '+earned.length+' bonos obtenidos':'') + (cost ? ' · ' + money(cost / 100) + ' en gastos' : '');
  };
  $('#total-profit').textContent = signedCents(todayBalance.totalCents);
  $('#today-registration-breakdown').textContent =
    'Confirmado: ' + signedCents(todayBalance.confirmedCents) +
    ' · Pendiente (estimado): ' + signedCents(todayBalance.pendingCents) +
    (todayBalance.bonusCount ? ' · Incluye bonos registrados: '+signedCents(todayBalance.bonusCents) : '') +
    (todayBalance.actualBonusCount?' · Bonos obtenidos: '+signedCents(todayBalance.actualBonusCents):'') +
    (manualBonusUI.hasSyncError() ? ' · No se pudieron actualizar los bonos previstos.' : '');
  renderRegistrationEstimateChart();
  renderDailyResults();
  renderMonthlyProfitChart();
  $('#pending-count').textContent = pending;
  $('#total-staked').textContent = money(todayBets.reduce((s, b) => s + totalStake(b), 0));
  $('#daily-count').textContent = todayBets.length;
  writePeriod(current.slice(0,7), 'month-profit', 'month-summary');
  writePeriod(current.slice(0,4), 'year-profit', 'year-summary');
  const promoEarned = $('#promo-page-earned'), promoCount = $('#promo-count');
  if (promoEarned) promoEarned.textContent = money(bets.filter(b => b.type === 'Freebet' && b.result === 'won').reduce((s, b) => s + Number(b.actualProfit || 0), 0));
  if (promoCount) promoCount.textContent = bets.filter(b => b.type === 'Freebet').length;
  $('#bet-count').textContent = bets.length+manualBonusUI.count();
  renderRows(); renderDays(); renderNextEvent(); renderData(); bindBetActions();
}
function save() {
  const cacheKey = cloudUser ? `${STORAGE_KEY}:${cloudUser.id}` : STORAGE_KEY;
  localStorage.setItem(cacheKey, JSON.stringify(bets)); updateDashboard();
  if (cloud && cloudUser && cloudLoaded) cloudQueue = cloudQueue.catch(() => {}).then(() => syncBetsToCloud()).catch(error => { setCloudStatus(`Error al sincronizar: ${error.message}`, true); throw error; });
  return cloudQueue;
}
function settleBet(id, result) {
  const bet = bets.find(b => b.id === id); if (!bet) return;
  let actualProfit = 0;
  if (result !== 'void') {
    const defaultValue = result === 'won' ? potential(bet) : -totalStake(bet);
    const answer = window.prompt('Introduce el beneficio neto real de esta surebet (€). Usa un importe negativo si hubo pérdida.', defaultValue.toFixed(2));
    if (answer === null || answer.trim() === '' || !Number.isFinite(Number(answer.replace(',', '.')))) return;
    actualProfit = Number(answer.replace(',', '.'));
  }
  bet.result = result; bet.actualProfit = actualProfit; bet.verifiedAt = new Date().toISOString(); save();
}
const MIXED_FREEBET = 'Surebet con freebet';
const QUALIFYING_BONUS = 'Apuesta para obtener un bono';
const twoLegKind = kind => ['Surebet', MIXED_FREEBET, QUALIFYING_BONUS].includes(kind);
function setupMixedFreebetControls(form) {
  const option = new Option(MIXED_FREEBET, MIXED_FREEBET);
  form.elements.betKind.add(option, 1);
  form.elements.betKind.add(new Option(QUALIFYING_BONUS, QUALIFYING_BONUS), 2);
  document.querySelector('#filter-type')?.add(new Option(QUALIFYING_BONUS, QUALIFYING_BONUS));
  const extra = document.createElement('div');
  extra.id = 'surebet-freebet-controls';
  extra.hidden = true;
  extra.innerHTML = '<div class="form-row"><label data-freebet-leg-choice>¿En qué apuesta usaste la freebet?<select name="freebetLeg" disabled><option value="1">Apuesta 1</option><option value="2">Apuesta 2</option></select></label><label>Si gana, ¿se abona el valor del bono en efectivo?<select name="freebetReturn" disabled><option value="no">No, solo las ganancias</option><option value="cash">Sí, también el bono en efectivo</option></select></label></div><p class="form-hint">Pon el importe del bono en «Valor freebet» y comprueba si te lo devuelven en efectivo. Bet4fun calcula el resultado neto.</p>';
  const expected = document.createElement('div');
  expected.id = 'expected-freebet-controls';
  expected.hidden = true;
  expected.innerHTML = '<div class="form-row"><label>Freebet esperada (€)<input type="number" inputmode="decimal" min="0.01" step="0.01" name="expectedFreebet" placeholder="Opcional" aria-describedby="expected-freebet-hint" disabled></label></div><p class="form-hint" id="expected-freebet-hint">Importe del bono que esperas recibir. No se suma al balance ni al resultado de la apuesta.</p>';
  form.querySelector('.leg-editor').before(extra, expected);
  form.elements.freebetLeg.addEventListener('change', () => updateFreebetInputs(form));
}
function updateFreebetInputs(form) {
  const singleBonus = form.dataset.kind === 'Freebet simple';
  const mixed = form.dataset.kind === MIXED_FREEBET;
  const bonusLeg = mixed ? Number(form.elements.freebetLeg.value) : singleBonus ? 1 : 0;
  form.querySelector('#surebet-freebet-controls').hidden = !mixed && !singleBonus;
  form.querySelector('[data-freebet-leg-choice]').hidden = !mixed;
  form.elements.freebetLeg.disabled = !mixed;
  form.elements.freebetReturn.disabled = !mixed && !singleBonus;
  form.elements.freebetReturn.required = mixed || singleBonus;
  const qualifying = form.dataset.kind === QUALIFYING_BONUS;
  form.querySelector('#expected-freebet-controls').hidden = !qualifying;
  form.elements.expectedFreebet.disabled = !qualifying;
  for (const i of [1, 2]) {
    const stake = form.elements['stake'+i];
    stake.closest('label').firstChild.textContent = bonusLeg === i ? 'Valor freebet (€)' : mixed ? 'Importe en efectivo (€)' : 'Apuesta (€)';
    stake.min = '0.01';
    form.elements['profit'+i].closest('label').firstChild.textContent = 'Neto si gana (€)';
  }
}
const BOOKMAKER_CHOICES = ['Betfair Exchange', 'Betfair (casa de apuestas)', 'bet365', 'Bwin', 'Codere', 'Jokerbet', 'Luckia', 'OlyBet', 'PokerStars', 'Sportium', 'William Hill', 'Winamax', 'Yaass Casino', 'YoSports'];
const CUSTOM_BOOKMAKER = 'custom-bookmaker';
function syncBookmakerPicker(form, i) {
  const e = form.elements, pick = e['bookmakerChoice'+i], input = e['bookmaker'+i];
  const single = !twoLegKind(form.dataset.kind);
  const active = i === 1 || !single;
  const fixed = i === 2 && form.dataset.kind === QUALIFYING_BONUS;
  if (fixed) pick.value = input.value = 'Betfair Exchange';
  const custom = pick.value === CUSTOM_BOOKMAKER;
  pick.closest('label').firstChild.textContent = i === 1 && form.dataset.kind === QUALIFYING_BONUS ? '¿Qué casa ofrece el bono?' : 'Casa';
  pick.disabled = !active || fixed;
  pick.required = active && !fixed;
  input.closest('label').hidden = !custom || !active;
  input.closest('label').style.display = custom && active ? '' : 'none';
  input.required = custom && active;
  input.disabled = !active;
}
function restoreBookmakerPickers(form) {
  for (const i of [1, 2]) {
    const input = form.elements['bookmaker'+i], pick = form.elements['bookmakerChoice'+i];
    const raw = input.value.trim();
    const match = BOOKMAKER_CHOICES.find(name => name.toLowerCase() === raw.toLowerCase());
    pick.value = match || (raw ? CUSTOM_BOOKMAKER : '');
    if (match) input.value = match;
    syncBookmakerPicker(form, i);
  }
}
function setupBookmakerPickers(form) {
  for (const i of [1, 2]) {
    const input = form.elements['bookmaker'+i], originalLabel = input.closest('label');
    const group = document.createElement('div'); group.style.cssText = 'display:grid;align-content:start;gap:8px;min-width:0';
    const label = document.createElement('label');
    label.textContent = 'Casa';
    const select = document.createElement('select');
    select.name = 'bookmakerChoice'+i;
    select.setAttribute('aria-label', 'Casa de la apuesta '+i);
    select.add(new Option('Selecciona una casa', ''));
    for (const name of BOOKMAKER_CHOICES) select.add(new Option(name, name));
    select.add(new Option('Otra casa…', CUSTOM_BOOKMAKER));
    label.append(select);
    originalLabel.before(group);
    originalLabel.firstChild.textContent = 'Nombre de la casa';
    input.placeholder = 'Escribe el nombre';
    input.maxLength = 90;
    group.append(label, originalLabel);
    select.addEventListener('change', () => {
      input.value = select.value === CUSTOM_BOOKMAKER ? '' : select.value;
      syncBookmakerPicker(form, i);
      if (select.value === CUSTOM_BOOKMAKER) input.focus();
    });
  }
  restoreBookmakerPickers(form);
}
function setupBetProfitPreview(form) {
  for (const [j, editor] of [...form.querySelectorAll('.leg-editor')].entries()) {
    const i = j + 1;
    const profit = form.elements['profit'+i];
    profit.readOnly = true;
    profit.required = false;
    profit.placeholder = 'Automático';
    const extra = document.createElement('div');
    extra.dataset.exchangeEditor = String(i);
    extra.hidden = true;
    extra.innerHTML = '<div class="form-row"><label>Cómo apostaste en Exchange<select name="exchangeSide'+i+'"><option value="auto">Selecciona A favor o En contra</option><option value="back">A favor</option><option value="lay">En contra</option></select></label><label>Comisión estimada (%)<input type="number" min="0" max="100" step="0.01" value="2" name="exchangeCommission'+i+'"></label></div><p class="form-hint" data-exchange-preview aria-live="polite"></p>';
    editor.append(extra);
  }
  const qualifying = document.createElement('label');
  qualifying.hidden = true;
  qualifying.innerHTML = 'Comisión a favor (%)<input type="number" min="0" max="100" step="0.01" value="0" name="backCommission" disabled>';
  form.querySelector('.leg-editor').append(qualifying);
  const status = document.createElement('p');
  status.id = 'bet-auto-profit-note'; status.className = 'form-hint'; status.setAttribute('aria-live', 'polite');
  form.querySelector('.form-actions').before(status);
  form.elements.result.closest('.single-result-row').querySelector('p').textContent = 'El resultado neto se calcula a partir de la cuota, el importe y el estado seleccionado.';
  form.addEventListener('input', () => refreshBetProfit(form));
  form.addEventListener('change', () => refreshBetProfit(form));
}
function registrationLegs(form) {
  const e = form.elements, kind = form.dataset.kind;
  const mixed = kind === MIXED_FREEBET, singleBonus = kind === 'Freebet simple';
  const single = !twoLegKind(kind);
  const qualifying = kind === QUALIFYING_BONUS;
  const bonusIndex = mixed ? Number(e.freebetLeg.value) : singleBonus ? 1 : 0;
  if (mixed && ![1, 2].includes(bonusIndex)) throw new Error('Elige en qué apuesta usaste la freebet.');
  if ((mixed || singleBonus) && !['no','cash'].includes(e.freebetReturn.value)) throw new Error('Confirma si se abona el valor del bono en efectivo.');
  const legs = (single ? [1] : [1, 2]).map(i => {
    const bookmaker = qualifying && i === 2 ? 'Betfair Exchange' : e['bookmaker'+i].value.trim(), selection = e['selection'+i].value.trim();
    const odds = e['odds'+i].valueAsNumber, amount = e['stake'+i].valueAsNumber, bonus = i === bonusIndex;
    if (!bookmaker || !Number.isFinite(odds) || odds <= 1 || !Number.isFinite(amount) || amount <= 0) throw new Error('Introduce la casa, una cuota mayor que 1 y el importe de cada apuesta.');
    const leg = {bookmaker, region:'ES', selection, odds, stake:bonus ? 0 : amount, profit:0, humanError:false, errorImpact:0};
    const receipt = pendingReceiptBatch?.tickets?.[i-1] || editingBet?.legs[i-1];
    const gross = receipt?.gross ?? receipt?.receiptGross;
    if (!bonus && receipt?.bookmaker === bookmaker && (receipt.selection || selection) === selection && receipt.odds === odds && receipt.stake === amount && Number.isFinite(gross) && gross > 0) {
      leg.receiptGross = gross; leg.receiptStake = amount; leg.receiptOdds = odds;
    }
    if ((qualifying || mixed && bonusIndex===1 && !isBetfairExchange(leg)) && i === 1) {
      if (isBetfairExchange(leg)) throw new Error('Selecciona la casa que ofrece el bono, no Betfair Exchange.');
      const rate = e.backCommission.valueAsNumber;
      if (!Number.isFinite(rate) || rate < 0 || rate > 100) throw new Error('Revisa la comisión a favor.');
      leg.backCommissionPct = rate;
    }
    if (isBetfairExchange(leg)) {
      const explicitSide = qualifying && i === 2 ? 'lay' : e['exchangeSide'+i].value;
      if (explicitSide === 'auto' && !/\b(?:contra|lay|a favor|back)\b/i.test(selection)) throw new Error('Indica si la apuesta de Betfair Exchange es A favor o En contra.');
      leg.exchangeSide = explicitSide === 'lay' || (explicitSide === 'auto' && /\b(?:contra|lay)\b/i.test(selection)) ? 'lay' : 'back';
      const rate = e['exchangeCommission'+i].valueAsNumber;
      if (!Number.isFinite(rate) || rate < 0 || rate > 100) throw new Error('Indica una comisión de Exchange entre 0 y 100 %.');
      leg.exchangeCommissionPct = rate;
    }
    if (bonus) {
      if (isExchangeLay(leg)) throw new Error('La freebet va en una apuesta a favor; registra por separado la cobertura en contra.');
      if (singleBonus) leg.freebetReturnCash = e.freebetReturn.value === 'cash';
      else { leg.freebetAmount = amount; leg.freebetReturnCash = e.freebetReturn.value === 'cash'; }
    }
    return leg;
  });
  const freebetValue = singleBonus ? e.stake1.valueAsNumber : 0;
  const bet = {legs, isFreebetSingle:singleBonus, freebetValue, type:qualifying?QUALIFYING_BONUS:undefined};
  legs.forEach((leg,index) => { leg.profit = calculateActualProfit(bet, legs.map((_,j) => j === index ? 'won' : 'lost')); });
  return bet;
}
function refreshBetProfit(form) {
  const e = form.elements;
  const single = !twoLegKind(form.dataset.kind);
  const qualifying = form.dataset.kind === QUALIFYING_BONUS;
  const back = e.backCommission;
  const showBack = qualifying || form.dataset.kind===MIXED_FREEBET && e.freebetLeg.value==='1' && !isBetfairExchange({bookmaker:e.bookmaker1.value});
  back.closest('label').hidden = !showBack;
  back.closest('label').style.display = showBack ? '' : 'none';
  back.disabled = !showBack; back.required = showBack;
  for (const i of [1, 2]) {
    const wrap = form.querySelector('[data-exchange-editor="'+i+'"]');
    const isExchange = (i === 1 || !single) && isBetfairExchange({bookmaker:e['bookmaker'+i].value});
    const selector = e['exchangeSide'+i], rate = e['exchangeCommission'+i];
    const fixedLay = qualifying && i === 2;
    if (fixedLay) selector.value = 'lay';
    wrap.hidden = !isExchange; selector.disabled = !isExchange || fixedLay; rate.disabled = !isExchange; rate.required = isExchange;
    const lay = isExchange && (selector.value === 'lay' || (selector.value === 'auto' && /\b(?:contra|lay)\b/i.test(e['selection'+i].value)));
    let note = '';
    if (lay) {
      const odds = e['odds'+i].valueAsNumber, size = e['stake'+i].valueAsNumber, pct = rate.valueAsNumber;
      note = 'Introduce la cuota En contra tal como aparece en Betfair y el importe de la apuesta, no la responsabilidad.';
      if (odds > 1 && pct >= 0 && pct <= 100) {
        const effective = 1 + (1 - pct / 100) / (odds - 1);
        note += ' Cuota equivalente neta: ' + effective.toLocaleString('es-ES', {minimumFractionDigits:3, maximumFractionDigits:3}) + '.';
        if (size > 0) note += ' Responsabilidad: ' + money(size * (odds - 1)) + '.';
      }
    }
    wrap.querySelector('[data-exchange-preview]').textContent = note;
    e['profit'+i].value = '';
    e['odds'+i].min = '1.001';
  }
  const status = form.querySelector('#bet-auto-profit-note');
  try {
    const bet = registrationLegs(form);
    bet.legs.forEach((leg,i) => { e['profit'+(i+1)].value = leg.profit.toFixed(2); });
    status.textContent = single ? 'Neto estimado si ganas. Si cambia la liquidación oficial, revisa el resultado registrado.' : 'Cada importe es el neto de toda la surebet si gana esa apuesta y pierde la otra. Anulaciones o liquidaciones parciales pueden cambiarlo.';
    if (qualifying) status.textContent = 'Cada importe es el neto estimado de la operación. El bono aún no está cobrado y no se suma al resultado.';
    if (bet.legs.filter(isBetfairExchange).length > 1) status.textContent += ' Si ambas apuestas de Exchange son del mismo mercado, la comisión real se aplica al saldo neto del mercado.';
  } catch (error) { status.textContent = error.message; }
}
function setupFullBetEditor(form) {
  const panel = document.createElement('div');
  panel.id = 'full-bet-edit';
  panel.hidden = true;
  panel.innerHTML = '<div class="form-row"><label>Estado del registro<select name="editResult" disabled><option value="pending">Pendiente</option><option value="won">Ganada</option><option value="lost">Perdida</option><option value="void">Anulada</option></select></label><label>Neto ya liquidado (€)<input type="number" step="0.01" name="editActualProfit" disabled></label></div><label>Día en que terminó el evento<input type="date" name="editEventFinishedDate" disabled></label><label>Nota (opcional)<textarea name="editNote" maxlength="1200" rows="2" disabled></textarea></label><p class="form-hint" data-full-edit-hint></p>';
  form.querySelector('#bet-auto-profit-note').after(panel);
  const singleResult = form.elements.result.closest('.single-result-row');
  singleResult.insertAdjacentHTML('beforeend', '<label style="display:none">Día en que terminó el evento (si fue distinto)<input type="date" name="newEventFinishedDate" disabled></label>');
  form.elements.result.addEventListener('change', () => updateFullBetEditor(form));
  form.elements.editResult.addEventListener('change', () => {
    if (editingBet) form.elements.editActualProfit.value = form.elements.editResult.value === editingBet.result ? (editingBet.actualProfit ?? 0) : '';
    updateFullBetEditor(form);
  });
}
function updateFullBetEditor(form) {
  const fields = form.elements;
  const panel = form.querySelector('#full-bet-edit');
  const editing = Boolean(editingBet);
  panel.hidden = !editing;
  fields.editResult.disabled = fields.editNote.disabled = !editing;
  const showCash = editing && ['won','lost'].includes(fields.editResult.value);
  const label = fields.editActualProfit.closest('label');
  label.hidden = !showCash;
  label.style.display = showCash ? '' : 'none';
  fields.editActualProfit.disabled = !showCash;
  fields.editActualProfit.required = showCash;
  const finishDate = fields.editEventFinishedDate;
  const showFinishDate = editing && isSettledResult(fields.editResult.value);
  finishDate.closest('label').style.display = showFinishDate ? '' : 'none';
  finishDate.disabled = !showFinishDate;
  finishDate.max = madridDay(new Date().toISOString());
  const newFinishDate = fields.newEventFinishedDate;
  const showNewDate = !editing && isSettledResult(fields.result.value);
  newFinishDate.max = finishDate.max;
  newFinishDate.disabled = !showNewDate;
  newFinishDate.closest('label').style.display = showNewDate ? '' : 'none';
  if (showFinishDate && !finishDate.value) finishDate.value = reportDay(editingBet) || madridDay(new Date(fields.eventAt.value).toJSON()) || '';
  form.querySelector('.form-actions [type="submit"]').textContent = editing ? 'Guardar cambios' : 'Guardar apuesta';
}
function localEventTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (!Number.isFinite(d.getTime())) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function openFullBetEditor(id) {
  const bet = bets.find(item => String(item.id) === String(id));
  if (!bet) return;
  if (bet.legs.length > 2 || bet.legs.length < 1 || bet.legs.filter(leg => freebetAmount(leg)).length > 1) {
    const toast = $('#toast');
    toast.textContent = 'Este registro usa un formato de apuesta antiguo no compatible con la edición completa. No se ha modificado.';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
    return;
  }
  pendingCaptureId = null; pendingCaptureName = ''; pendingCaptureOcrText = ''; pendingReceiptBatch = null;
  const bonusIndex = bet.legs.findIndex(leg => freebetAmount(leg) > 0);
  const legacyBonusIndex = bet.type === 'Freebet' && bet.legs.length === 2 ? bet.legs.findIndex(leg => /\b(?:freebet|apuesta gratuita)\b/i.test(leg.selection || '')) : -1;
  const chosenLeg = bonusIndex >= 0 ? bonusIndex : legacyBonusIndex;
  const singleBonus = bet.legs.length === 1 && (bet.isFreebetSingle || bet.type === 'Freebet' || chosenLeg === 0);
  const kind = bet.type === QUALIFYING_BONUS ? QUALIFYING_BONUS : bet.legs.length === 2 ? chosenLeg < 0 ? 'Surebet' : MIXED_FREEBET : singleBonus ? 'Freebet simple' : 'Apuesta simple';
  const prefill = {event:bet.event, player:bet.player, sport:bet.sport, date:bet.date, eventAt:localEventTime(bet.eventAt), editResult:['pending','won','lost','void'].includes(bet.result) ? bet.result : 'pending', editActualProfit:bet.actualProfit ?? 0, editEventFinishedDate:reportDay(bet) || '', editNote:bet.note || ''};
  if (kind === QUALIFYING_BONUS || kind === MIXED_FREEBET && chosenLeg===0) prefill.backCommission = bet.legs[0].backCommissionPct ?? 0;
  if (kind === QUALIFYING_BONUS) prefill.expectedFreebet = bet.expectedFreebet ?? '';
  const bonus = singleBonus ? 0 : chosenLeg;
  if (bonus >= 0) {
    prefill.freebetLeg = String(bonus + 1);
    prefill.freebetReturn = bet.legs[bonus].freebetReturnCash === true ? 'cash' : 'no';
  }
  bet.legs.forEach((leg,index) => {
    const i = index + 1;
    prefill['bookmaker'+i] = leg.bookmaker;
    prefill['selection'+i] = leg.selection;
    prefill['odds'+i] = leg.odds;
    prefill['stake'+i] = index === bonus ? freebetAmount(leg) || (singleBonus ? Number(bet.freebetValue) : 0) || leg.stake : leg.stake;
    if (isBetfairExchange(leg)) {
      prefill['exchangeSide'+i] = isExchangeLay(leg) ? 'lay' : 'back';
      prefill['exchangeCommission'+i] = Number((exchangeCommission(leg) * 100).toFixed(2));
    }
  });
  openModal(prefill, kind, bet);
}
function applyBetFormKind(form, selectedKind) {
  const kind = selectedKind === 'Freebet' ? 'Freebet simple' : selectedKind;
  form.dataset.kind = kind;
  form.elements.betKind.value = kind.startsWith('Freebet') ? 'Freebet' : kind;
  $('#modal-title').textContent = editingBet ? 'Editar apuesta' : kind.startsWith('Freebet') ? 'Registrar freebet' : kind === 'Apuesta simple' ? 'Registrar apuesta simple' : kind === QUALIFYING_BONUS ? 'Registrar apuesta para obtener un bono' : 'Registrar surebet';
  const single = !twoLegKind(kind);
  form.classList.toggle('single-mode', single);
  form.classList.toggle('freebet-mode', kind === 'Freebet simple');
  form.elements.result.closest('.single-result-row').hidden = !single || Boolean(editingBet);
  form.elements.result.value = 'pending';
  updateFreebetInputs(form);
  form.querySelector('[data-leg-editor="second"]').hidden = single;
  ['selection2','odds2','stake2'].forEach(name => { form.elements[name].required = !single; });
  for (const i of [1, 2]) syncBookmakerPicker(form, i);
  updateFullBetEditor(form);
  refreshBetProfit(form);
}
function openModal(prefill = {}, kind = 'Surebet', existing = null) {
  editingBet = existing;
  const form = $('#bet-form'); form.reset(); form.elements.date.value = todayKey();
  applyBetFormKind(form, kind);
  $('#modal-title').textContent = editingBet ? 'Editar apuesta' : kind.startsWith('Freebet') ? 'Registrar freebet' : kind === 'Apuesta simple' ? 'Registrar apuesta simple' : kind === QUALIFYING_BONUS ? 'Registrar apuesta para obtener un bono' : 'Registrar surebet';
  const soon = new Date(Date.now() + 3600000); soon.setMinutes(0, 0, 0);
  form.elements.eventAt.value = `${soon.getFullYear()}-${String(soon.getMonth() + 1).padStart(2, '0')}-${String(soon.getDate()).padStart(2, '0')}T${String(soon.getHours()).padStart(2, '0')}:00`;
  Object.entries(prefill).forEach(([name, value]) => { if (value !== undefined && (value !== '' || (pendingCaptureId && (name === 'eventAt' || name === 'freebetReturn' || name === 'backCommission' || /^exchangeCommission[12]$/.test(name) || kind === QUALIFYING_BONUS))) && form.elements[name]) form.elements[name].value = value; });
  restoreBookmakerPickers(form);
  updateFreebetInputs(form);
  updateFullBetEditor(form);
  refreshBetProfit(form);
  form.querySelector('[data-full-edit-hint]').textContent = existing && (existing.captureId || existing.capturePath) ? 'La captura adjunta se conserva. El neto ya liquidado no cambia salvo que lo edites aquí.' : 'El neto ya liquidado no cambia salvo que lo edites aquí.';
  let hint = $('#capture-link-hint');
  if (!hint) { hint = document.createElement('div'); hint.id = 'capture-link-hint'; hint.className = 'form-hint capture-linked-hint'; form.prepend(hint); }
  hint.hidden = !pendingCaptureId;
  hint.textContent = pendingCaptureId ? `La captura «${pendingCaptureName}» quedará adjunta. Revisa los datos reconocidos antes de guardar.` : '';
  const cloudCaptureChoice = form.querySelector('.cloud-upload-choice');
  cloudCaptureChoice.nextElementSibling.hidden = Boolean(existing);
  cloudCaptureChoice.hidden = !pendingCaptureId;
  cloudCaptureChoice.querySelector('b').textContent = pendingReceiptBatch?.ids.length > 1 ? 'Guardar las dos capturas en mi cuenta privada' : 'Guardar la captura adjunta en mi cuenta';
  form.elements.uploadCaptureCloud.disabled = !(pendingCaptureId && cloudUser);
  cloudCaptureChoice.querySelector('small').textContent = pendingCaptureId && !cloudUser ? 'Conecta tu cuenta para guardar la imagen y abrirla desde otros dispositivos.' : 'Opcional · privada y accesible desde tus otros dispositivos. La lectura OCR se hace en este dispositivo.';
  let ocrSummary = $('#capture-ocr-summary');
  if (!ocrSummary) { ocrSummary = document.createElement('details'); ocrSummary.id = 'capture-ocr-summary'; ocrSummary.className = 'capture-ocr-summary'; hint.after(ocrSummary); }
  ocrSummary.hidden = !pendingCaptureOcrText;
  ocrSummary.innerHTML = pendingCaptureOcrText ? `<summary>Ver texto leído de la captura</summary><pre>${escapeHtml(pendingCaptureOcrText)}</pre>` : '';
  $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false'); form.elements.event.focus();
}
function closeModal() {
  const returnId = dailyEditorReturnId;
  dailyEditorReturnId = null;
  editingBet = null;
  $('#modal').classList.remove('open');
  $('#modal').setAttribute('aria-hidden', 'true');
  pendingCaptureId = null; pendingCaptureName = ''; pendingCaptureOcrText = ''; pendingReceiptBatch = null;
  if (returnId !== null) {
    const source = $$('#daily-results-bets [data-edit-daily-bet]').find(button => button.dataset.editDailyBet === returnId);
    (source || $('#daily-results-date'))?.focus({preventScroll:true});
  }
}
// Bet4fun: private cash transfer log (never added to betting or earnings calculations).
const movementUI = (() => {
  const page = $('#page-movimientos'), form = $('#movement-form'), month = $('#movement-month'), filter = $('#movement-filter');
  const status = $('#movement-status'), list = $('#movement-list'), summary = $('#movement-summary');
  let rows = [], identity = null, version = 0, loaded = false, busy = false, editing = null, pendingId = null;
  const setStatus = (message, error=false) => { status.textContent = message; status.dataset.error = String(error); };
  const cents = row => Math.round(Number(row.amount)*100);
  const sum = items => items.reduce((x,r) => { x[r.movement_type] += cents(r); return x; }, {deposit:0, withdrawal:0});
  const fmt = cents => money(cents/100);
  const dateText = value => new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
  const ready = () => Boolean(identity && cloudUser?.id === identity && cloud && loaded);
  const controls = () => {
    for(const input of form.elements) input.disabled = busy || !ready();
    $('#movement-refresh').disabled = busy || !identity;
    month.disabled = busy;
    filter.disabled = busy || !loaded;
  };
  function resetForm(){
    editing=null; pendingId=null; form.reset(); form.elements.movement_date.value=todayKey(); $('#movement-form-title').textContent='Registrar movimiento';
    form.querySelector('[type=submit]').textContent='Guardar movimiento'; $('#movement-cancel').hidden=true;
  }
  function render(){
    const selected = filter.value;
    const groups = new Map();
    for(const row of rows){const key=row.bookmaker.toLocaleLowerCase('es');if(!groups.has(key)) groups.set(key,{name:row.bookmaker,items:[]});groups.get(key).items.push(row);}
    const names = new Map(BOOKMAKER_CHOICES.map(n=>[n.toLocaleLowerCase('es'),n]));
    for(const group of groups.values()) names.set(group.name.toLocaleLowerCase('es'),group.name);
    const sorted = [...names.entries()].sort((a,b)=>a[1].localeCompare(b[1],'es'));
    $('#movement-houses').replaceChildren(...sorted.map(([_,name])=>new Option(name,name)));
    filter.replaceChildren(new Option('Todas las casas',''),...sorted.map(([key,name])=>new Option(name,key)));
    filter.value=names.has(selected)?selected:'';
    const items = filter.value ? rows.filter(r=>r.bookmaker.toLocaleLowerCase('es')===filter.value) : rows;
    const total = sum(items);
    $('#movement-in').textContent=loaded?fmt(total.deposit):'—';
    $('#movement-out').textContent=loaded?fmt(total.withdrawal):'—';
    $('#movement-net').textContent=loaded?fmt(total.deposit-total.withdrawal):'—';
    $('#movement-count').textContent=loaded ? items.length+' movimiento(s)' : '';
    summary.innerHTML=loaded ? [...groups.values()].sort((a,b)=>a.name.localeCompare(b.name,'es')).map(g=>{
      const t=sum(g.items);
      return '<div class="movement-item"><div class="movement-item-title"><strong>'+escapeHtml(g.name)+'</strong><span>'+g.items.length+' movimiento(s)</span></div><div class="movement-item-data"><div><small>Depositado</small><b>'+fmt(t.deposit)+'</b></div><div><small>Retirado</small><b>'+fmt(t.withdrawal)+'</b></div><div><small>Neto</small><b>'+fmt(t.deposit-t.withdrawal)+'</b></div></div></div>';
    }).join('') || '<p class="subtitle">No hay movimientos este mes.</p>' : '';
    list.innerHTML=loaded?items.map(r=>'<div class="movement-item"><div class="movement-item-title"><strong>'+escapeHtml(r.bookmaker)+'</strong><span>'+dateText(r.movement_date)+'</span></div><div class="movement-item-title"><span>'+(r.movement_type==='deposit'?'Depósito':'Retirada')+'</span><b class="movement-amount">'+fmt(cents(r))+'</b></div>'+(r.concept?'<p>'+escapeHtml(r.concept)+'</p>':'')+'<div class="movement-actions"><button type="button" class="secondary-button" data-movement-edit="'+escapeHtml(r.id)+'">Editar</button><button type="button" class="secondary-button" data-movement-delete="'+escapeHtml(r.id)+'">Borrar</button></div></div>').join('') || '<p class="subtitle">No hay movimientos para este filtro.</p>' : '';
    controls();
  }
  async function load(){
    if(!identity || !cloud || cloudUser?.id!==identity){loaded=false;rows=[];render();setStatus('Inicia sesión con Google para guardar movimientos privados.');return;}
    const period=month.value;if(!/^\d{4}-\d{2}$/.test(period)){loaded=false;rows=[];render();setStatus('Selecciona un mes válido.',true);return;}
    const last=new Date(period+'-01T00:00:00Z');last.setUTCMonth(last.getUTCMonth()+1);
    const next=last.toISOString().slice(0,10), owner=identity, token=++version;
    loaded=false; rows=[]; render(); setStatus('Cargando movimientos…');
    try{
      const gathered=[];
      for(let offset=0;;offset+=500){
        const {data,error}=await cloud.from('bet4fun_cash_movements').select('id,movement_date,bookmaker,movement_type,amount,concept,updated_at').eq('user_id',owner).gte('movement_date',period+'-01').lt('movement_date',next).order('movement_date',{ascending:false}).order('id').range(offset,offset+499);
        if(token!==version || identity!==owner || month.value!==period) return;
        if(error) throw error;
        gathered.push(...(data||[]));if((data||[]).length<500) break;
      }
      rows=gathered;loaded=true;render();setStatus('Movimientos privados sincronizados.');
    }catch(error){if(token!==version)return;loaded=false;rows=[];render();setStatus('No se pudieron cargar los movimientos. Pulsa Actualizar.',true);}
  }
  async function mutate(action,row){
    if(!ready()||busy)return;
    const owner=identity;busy=true;controls();setStatus('Guardando…');
    try{
      let req=cloud.from('bet4fun_cash_movements');
      if(action==='insert') req=req.insert({user_id:owner,...row});
      else if(action==='update'){const {id,previousUpdated,...changes}=row;req=req.update(changes).eq('user_id',owner).eq('id',id).eq('updated_at',previousUpdated);}
      else req=req.delete().eq('user_id',owner).eq('id',row.id).eq('updated_at',row.updated_at);
      const {data,error}=await req.select('id');
      if(identity!==owner||cloudUser?.id!==owner)return;
      if(error) throw error;if(data?.length!==1)throw Error('El movimiento cambió; actualiza y vuelve a intentarlo.');
      resetForm();
      if(action!=='delete')month.value=row.movement_date.slice(0,7);
      await load();
      if(loaded && identity===owner)setStatus(action==='delete'?'Movimiento borrado.':'Movimiento guardado.');
    }catch(error){if(identity===owner)setStatus('No se ha podido confirmar el cambio. '+(error.message||'Pulsa Actualizar antes de repetir.'),true);}
    finally{if(identity===owner){busy=false;controls();}}
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();if(!ready()||busy)return;
    const values=Object.fromEntries(new FormData(form)); const bookmaker=String(values.bookmaker).trim();
    const amount=Number(values.amount);
    if(!bookmaker||!Number.isFinite(amount)||amount<=0||!/^\d{4}-\d{2}-\d{2}$/.test(values.movement_date)||values.movement_date>todayKey()){setStatus('Indica una casa, fecha no futura e importe superior a cero.',true);return;}
    const canonical=[...BOOKMAKER_CHOICES,...rows.map(r=>r.bookmaker)].find(n=>n.toLocaleLowerCase('es')===bookmaker.toLocaleLowerCase('es'))||bookmaker;
    const row={bookmaker:canonical,movement_date:values.movement_date,movement_type:values.movement_type,amount:amount.toFixed(2),concept:String(values.concept).trim(),updated_at:new Date().toISOString()};
    if(editing)void mutate('update',{...row,id:editing.id,previousUpdated:editing.updated_at});else void mutate('insert',{...row,id:(pendingId ||= crypto.randomUUID())});
  });
  list.addEventListener('click',e=>{
    const button=e.target.closest('button[data-movement-edit],button[data-movement-delete]');if(!button||!ready()||busy)return;
    const row=rows.find(r=>r.id===(button.dataset.movementEdit||button.dataset.movementDelete));if(!row)return;
    if(button.dataset.movementDelete){if(confirm('¿Borrar este movimiento de '+row.bookmaker+'? No afecta a tu cuenta en la casa.'))void mutate('delete',row);return;}
    editing=row;for(const name of ['movement_type','bookmaker','movement_date','amount','concept'])form.elements[name].value=row[name]??'';
    $('#movement-form-title').textContent='Editar movimiento';form.querySelector('[type=submit]').textContent='Guardar cambios';$('#movement-cancel').hidden=false;form.scrollIntoView({block:'center',behavior:'smooth'});form.elements.movement_type.focus({preventScroll:true});
  });
  $('#movement-cancel').addEventListener('click',resetForm);
  $('#movement-refresh').addEventListener('click',()=>{resetForm();void load();});
  month.addEventListener('change',()=>{resetForm();void load();});
  filter.addEventListener('change',render);
  month.value=monthKeyNow();resetForm();render();
  return {session(user){
    const id=user?.id||null;if(identity===id)return;
    identity=id;version++;busy=false;loaded=false;rows=[];filter.value='';resetForm();render();setStatus(id?'Selecciona Movimientos para cargar tus datos.':'Inicia sesión con Google para guardar movimientos privados.');
    if(id&&page.classList.contains('active-page'))void load();
  },open(){if(!busy)void load();}};
})();

function createManualBonusUI() {
  let panel, form, status, rows=[], identity=null, version=0, loaded=false, editing=null, pendingId=null, busy=false;
  const labels={pending:'Pendiente',received:'Confirmado',cancelled:'Anulado'};
  const key=s=>String(s||'').trim().toLocaleLowerCase('es');
  const ready=()=>Boolean(loaded && identity && cloud && cloudUser?.id===identity);
  const sum=items=>money(items.reduce((total,row)=>total+Math.round(Number(row.amount)*100),0)/100);
  const formatDate=value=>!dateKey(value)?'—':new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
  const setStatus=(message,error=false)=>{if(status){status.textContent=message; status.classList.toggle('is-error',error);}};
  const actualValid=row=>row.status==='received'&&dateKey(row.actual_date)&&row.actual_date<=madridDay(new Date().toISOString())&&row.actual_amount!=null&&Number.isSafeInteger(Math.round(Number(row.actual_amount)*100))&&Number(row.actual_amount)>=0;
  const actualSum=items=>money(items.filter(actualValid).reduce((total,row)=>total+Math.round(Number(row.actual_amount)*100),0)/100);
  function syncActualFields(){if(!form)return;const active=form.elements.status.value==='received';for(const el of [form.elements.actual_date,form.elements.actual_amount]){el.closest('label').hidden=!active;el.disabled=!active||busy||!ready();el.required=active;}if(active){if(!form.elements.actual_date.value)form.elements.actual_date.value=madridDay(new Date().toISOString());if(form.elements.actual_amount.value==='')form.elements.actual_amount.value=form.elements.amount.value;}}
  const controls=()=>{
    if(!panel)return;
    for(const input of form.elements)input.disabled=busy||!ready();syncActualFields();
    $$('[data-bonus-new]').forEach(button=>button.disabled=busy||!ready());
    $$('[data-bonus-edit]').forEach(button=>button.disabled=busy||!ready());
    panel.querySelector('[data-bonus-close]').disabled=busy;
  };
  function resetForm(){
    editing=null; pendingId=null; if(!form)return;
    if(panel.open)panel.close();form.reset(); form.elements.expected_date.value=todayKey();form.elements.status.value='pending';syncActualFields();
    form.querySelector('[data-bonus-edit-status]').hidden=true;
    panel.querySelector('[data-bonus-form-title]').textContent='Registrar bono';
  }
  function showForm(row=null){
    if(!ready()||busy)return;
    resetForm();editing=row;pendingId=row?.id||crypto.randomUUID();
    form.elements.bookmaker.value=row?.bookmaker||'';
    form.elements.expected_date.value=row?.expected_date||todayKey();
    form.elements.amount.value=row?.amount||'';
    form.elements.status.value=row?.status||'pending';form.elements.actual_date.max=madridDay(new Date().toISOString());form.elements.actual_date.value=row?.actual_date||'';form.elements.actual_amount.value=row?.actual_amount??'';syncActualFields();
    form.querySelector('[data-bonus-edit-status]').hidden=!row;
    panel.querySelector('[data-bonus-form-title]').textContent=row?'Editar bono':'Registrar bono';
    if(!panel.open)panel.showModal();setStatus('');form.elements.bookmaker.focus();
  }
  function renderList(filtered=$('#filter-type')?.value||'Todas'){
    const pendingHost=$('#pending-bonus-list'), finishedHost=$('#finished-bonus-list');
    const eligible=ready()&&(filtered==='Todas'||filtered==='Bono')?[...rows].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at))):[];
    const pending=eligible.filter(row=>row.status==='pending'),finished=eligible.filter(row=>row.status!=='pending');
    const card=row=>{
      const late=row.status==='pending'&&row.expected_date<madridDay(new Date().toISOString());
      const amountLabel=actualValid(row)?'Ganancia real':row.status==='cancelled'?'Importe previsto (anulado)':'Ganancia prevista';
      return '<article class="expected-bonus-card"><div class="expected-bonus-title"><div><span class="bf-bonus-tag">Bono</span><strong>'+escapeHtml(row.bookmaker)+'</strong></div><div class="bf-bonus-value"><small>'+amountLabel+'</small><strong>'+escapeHtml(actualValid(row)?actualSum([row]):sum([row]))+'</strong></div></div><div class="expected-bonus-meta"><span>Registrado: '+formatDate(madridDay(row.created_at))+'</span><span>Fecha esperada: '+formatDate(row.expected_date)+'</span>'+(actualValid(row)?'<span>Obtenido: '+formatDate(row.actual_date)+'</span><span>Previsto: '+escapeHtml(sum([row]))+'</span>':row.status==='received'?'<span>Falta confirmar fecha e importe real</span>':'')+'<span class="expected-bonus-state '+escapeHtml(row.status)+'">'+escapeHtml(labels[row.status]||'Pendiente')+(late?' · retrasado':'')+'</span></div><button type="button" class="secondary-button" data-bonus-edit="'+escapeHtml(row.id)+'">Editar / cambiar estado</button></article>';
    };
    for(const [host,items,label] of [[pendingHost,pending,'Bonos pendientes'],[finishedHost,finished,'Bonos finalizados']])if(host){host.hidden=!items.length;host.innerHTML=items.length?'<h3>'+label+'</h3>'+items.map(card).join(''):'';}
    if(pendingHost&&syncFailed&&identity&&(filtered==='Todas'||filtered==='Bono')){pendingHost.hidden=false;pendingHost.innerHTML='<p class="subtitle">No se pudieron cargar los bonos. <button class="secondary-button" type="button" data-bonus-retry>Reintentar</button></p>';}
    controls();return {pending:pending.length,finished:finished.length};
  }
  function render(){renderList();controls();}
  function mount(){
    if(panel)return;
    panel=document.createElement('dialog');panel.id='expected-bonuses';panel.setAttribute('aria-labelledby','bonus-dialog-title');
    panel.innerHTML=`<div class="expected-bonus-head"><div><div class="eyebrow">NUEVO REGISTRO</div><h2 id="bonus-dialog-title" data-bonus-form-title>Registrar bono</h2></div><button type="button" class="close-button" data-bonus-close aria-label="Cerrar">×</button></div><form data-bonus-form><div class="expected-bonus-fields"><label>Casa de apuestas<input name="bookmaker" list="expected-bonus-houses" required maxlength="90" autocomplete="off" placeholder="Selecciona o escribe"></label><datalist id="expected-bonus-houses"></datalist><label>Fecha esperada<input name="expected_date" type="date" required></label><label>Ganancia esperada (€)<input name="amount" type="number" inputmode="decimal" min="0.01" max="9999999999.99" step="0.01" required></label><label data-bonus-edit-status hidden>Estado<select name="status"><option value="pending">Pendiente</option><option value="received">Confirmado</option><option value="cancelled">Anulado</option></select></label><label hidden>Fecha en que obtuviste la ganancia<input type="date" name="actual_date" disabled></label><label hidden>Ganancia real obtenida (€)<input type="number" inputmode="decimal" name="actual_amount" min="0" max="9999999999.99" step="0.01" disabled></label></div><div class="expected-bonus-actions"><button type="button" class="secondary-button" data-bonus-cancel>Cancelar</button><button type="submit" class="primary-button">Guardar bono</button></div><p class="subtitle">El importe previsto suma al potencial en la fecha de alta. Al confirmarlo, indica la ganancia real y la fecha efectiva. No anotes de nuevo la misma ganancia como apuesta.</p><p data-bonus-status role="status" aria-live="polite"></p></form>`;
    const style=document.createElement('style');style.textContent=`
.bf-register-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-width:0}
.bf-register-actions>button{min-height:44px;min-width:0;white-space:normal}
#expected-bonuses{box-sizing:border-box;width:min(92vw,570px);max-width:92vw;max-height:90dvh;overflow:auto;padding:20px;border:1px solid #d6d9d3;border-radius:12px;background:#fcfbf7;color:#27342c;box-shadow:0 12px 40px #18252055}
#expected-bonuses::backdrop{background:#15231bea}
#expected-bonuses [hidden],.bf-bonus-list[hidden]{display:none!important}
#expected-bonuses .expected-bonus-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:12px}
#expected-bonuses h2,#expected-bonuses p,.bf-bonus-list h3{margin:0;overflow-wrap:anywhere}
#expected-bonuses [data-bonus-form]{display:grid;gap:12px;min-width:0}
#expected-bonuses .expected-bonus-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px;min-width:0}
#expected-bonuses label{display:grid;gap:4px;min-width:0}
#expected-bonuses input,#expected-bonuses select{width:100%;min-width:0;max-width:100%;min-height:44px;font-size:16px;box-sizing:border-box}
#expected-bonuses .expected-bonus-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
#expected-bonuses button,.bf-bonus-list button{min-height:44px;white-space:normal;overflow-wrap:anywhere;max-width:100%}
#expected-bonuses [data-bonus-status]{font-size:.85rem;color:#355643}#expected-bonuses [data-bonus-status].is-error{color:#a13430}
.bf-bonus-list{display:grid;gap:8px;padding:12px;min-width:0}
.bf-bonus-list>.expected-bonus-card{border:1px solid #d6d9d3;border-left:4px solid #c18b3b;background:#fbfaf4;border-radius:9px;padding:12px;min-width:0;display:grid;gap:9px}
.bf-bonus-list .expected-bonus-title,.bf-bonus-list .expected-bonus-meta{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;overflow-wrap:anywhere}
.bf-bonus-list .expected-bonus-title>div{display:grid;gap:3px;min-width:0}.bf-bonus-list .bf-bonus-value{text-align:right;color:#254d3f}.bf-bonus-list .bf-bonus-value small{font-size:.72rem;color:#586359}
.bf-bonus-list .bf-bonus-tag{font-size:.72rem;letter-spacing:.04em;text-transform:uppercase;color:#775322;font-weight:800}
.bf-bonus-list .expected-bonus-meta{justify-content:flex-start;align-items:center;font-size:.81rem;color:#536257;gap:6px 12px}
.bf-bonus-list .expected-bonus-state{font-size:.77rem;padding:3px 8px;border-radius:20px;background:#f8eed5;color:#74551b}
.bf-bonus-list .expected-bonus-state.received{background:#e2f0e5;color:#24593e}
.bf-bonus-list .expected-bonus-state.cancelled{background:#eceeea;color:#5a625b}
.bf-bonus-list .expected-bonus-card button{justify-self:start}
@media(max-width:600px){#page-dashboard>.page-heading{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;min-width:0}#page-dashboard>.page-heading>div:first-child{width:100%;min-width:0}.bf-register-actions{flex:0 0 100%;width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.bf-register-actions>button{width:100%;font-size:.8rem;padding:8px 6px}#expected-bonuses{padding:14px}#expected-bonuses .expected-bonus-actions>button{flex:1}.bf-bonus-list{padding:8px}}
`;
    document.head.append(style);document.body.append(panel);
    form=panel.querySelector('[data-bonus-form]'); status=panel.querySelector('[data-bonus-status]');
    panel.querySelector('#expected-bonus-houses').replaceChildren(...BOOKMAKER_CHOICES.map(name=>new Option(name,name)));
    $$('[data-bonus-new]').forEach(button=>button.addEventListener('click',()=>showForm()));
    panel.querySelector('[data-bonus-close]').addEventListener('click',()=>{if(!busy)resetForm()});
    panel.addEventListener('cancel',event=>{event.preventDefault();if(!busy)resetForm()});
    form.elements.status.addEventListener('change',syncActualFields);
    form.querySelector('[data-bonus-cancel]').addEventListener('click',()=>{if(!busy)resetForm()});
    for(const host of [$('#pending-bonus-list'),$('#finished-bonus-list')])host?.addEventListener('click',event=>{if(event.target.closest('[data-bonus-retry]')){void load();return;}const btn=event.target.closest('[data-bonus-edit]');if(btn)showForm(rows.find(r=>r.id===btn.dataset.bonusEdit));});
    form.addEventListener('submit',async event=>{
      event.preventDefault(); if(!ready()||busy)return;
      const owner=identity, values=Object.fromEntries(new FormData(form)), amount=Math.round(Number(values.amount)*100)/100;
      const bookmakerInput=String(values.bookmaker||'').trim();
      const bookmaker=[...BOOKMAKER_CHOICES,...rows.map(r=>r.bookmaker)].find(name=>key(name)===key(bookmakerInput))||bookmakerInput;
      const expected=values.expected_date;
      if(!bookmaker||bookmaker.length>90||!Number.isFinite(amount)||amount<=0||amount>9999999999.99||!/^\d{4}-\d{2}-\d{2}$/.test(expected)||!form.checkValidity()){
        setStatus('Indica casa, fecha válida e importe mayor que cero.',true);return;
      }
      if(rows.some(r=>r.id!==pendingId&&key(r.bookmaker)===key(bookmaker)&&r.expected_date===expected&&Math.round(Number(r.amount)*100)===Math.round(amount*100))){
        setStatus('Ya existe un bono con esa casa, fecha e importe. Edítalo en la lista.',true);return;
      }
      const nextStatus=editing?values.status:'pending', actual=nextStatus==='received'?Math.round(Number(values.actual_amount)*100)/100:null, effective=nextStatus==='received'?dateKey(values.actual_date):null;
      if(nextStatus==='received'&&(!effective||effective>madridDay(new Date().toISOString())||String(values.actual_amount??'').trim()===''||!Number.isFinite(actual)||actual<0||actual>9999999999.99)){setStatus('Indica la fecha efectiva y la ganancia real (puede ser cero).',true);return;}
      const payload={bookmaker,expected_date:expected,amount,status:nextStatus,actual_date:effective,actual_amount:actual,updated_at:new Date().toISOString()};
      busy=true;controls();setStatus('Guardando bono…');
      try{
        let req=cloud.from('bet4fun_expected_bonuses');
        req=editing?req.update(payload).eq('user_id',owner).eq('id',editing.id).eq('updated_at',editing.updated_at):req.insert({id:pendingId,user_id:owner,...payload});
        const {data,error}=await req.select('id');
        if(identity!==owner||cloudUser?.id!==owner)return;
        if(error)throw error;
        if(data?.length!==1)throw Error('El registro cambió. Actualiza la lista.');
        const wasNew=!editing;resetForm();await load();if(identity===owner&&loaded){if(wasNew){$('#filter-type').value='Todas';showPage('apuestas');}if(nextStatus!=='pending')$('.finished-bets-panel').open=true;renderRows();const toast=$('#toast');if(toast){toast.textContent='Bono guardado.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800);}}
        if(identity===owner&&cloudUser?.id===owner){try{localStorage.setItem('bet4fun-expected-bonuses-updated:'+owner,crypto.randomUUID());}catch{}}
      }catch(error){if(identity===owner)setStatus(error?.code==='23505'?'Ya existe ese bono; actualiza la lista.':'No se pudo confirmar el cambio. '+(error.message||'Actualiza antes de repetir.'),true);}
      finally{if(identity===owner){busy=false;controls();}}
    });
    resetForm();render();
  }
  let lastLoad=0, fetching=false, syncFailed=false;
  const rerenderBalance=()=>{if(cloudLoaded&&cloudUser?.id===identity)updateDashboard();};
  function receivedRows(){if(!ready())return [];const latest=new Map();for(const row of rows){if(!row.id)continue;const prior=latest.get(row.id);if(!prior||String(row.updated_at||'')>=String(prior.updated_at||''))latest.set(row.id,row);}return [...latest.values()].filter(actualValid);}
  function receivedDays(){const grouped=new Map();for(const row of receivedRows()){const day=row.actual_date,old=grouped.get(day)||{amountCents:0,count:0};grouped.set(day,{amountCents:old.amountCents+Math.round(Number(row.actual_amount)*100),count:old.count+1});}return grouped;}
  function pendingDays(){
    const grouped=new Map(), latest=new Map();
    if(!ready())return grouped;
    for(const row of rows){if(!row.id)continue;const prior=latest.get(row.id);if(!prior||String(row.updated_at||'')>=String(prior.updated_at||''))latest.set(row.id,row);}
    for(const row of latest.values()){
      const date=madridDay(row.created_at), amount=Math.round(Number(row.amount)*100);
      if(row.status!=='pending'||!date||!Number.isSafeInteger(amount)||amount<=0)continue;
      const prior=grouped.get(date)||{amountCents:0,count:0};grouped.set(date,{amountCents:prior.amountCents+amount,count:prior.count+1});
    }
    return grouped;
  }
  async function load(){
    if(!identity||!cloud||cloudUser?.id!==identity){loaded=false;rows=[];resetForm();render();setStatus('Inicia sesión con Google para guardar bonos privados.');return;}
    const owner=identity, token=++version;
    fetching=true;render();setStatus('Cargando bonos…');
    try{
      const gathered=[];
      for(let offset=0;;offset+=500){
        const {data,error}=await cloud.from('bet4fun_expected_bonuses').select('id,bookmaker,expected_date,amount,status,created_at,updated_at,actual_date,actual_amount').eq('user_id',owner).order('expected_date',{ascending:true}).order('id').range(offset,offset+499);
        if(token!==version||identity!==owner||cloudUser?.id!==owner)return;
        if(error)throw error;gathered.push(...(data||[]));if((data||[]).length<500)break;
      }
      rows=gathered;loaded=true;syncFailed=false;lastLoad=Date.now();render();setStatus('Bonos privados sincronizados.');rerenderBalance();
    }catch(error){if(token!==version)return;loaded=false;syncFailed=true;rows=[];render();setStatus('No se pudieron cargar los bonos. Pulsa Actualizar.',true);rerenderBalance();}
    finally{if(token===version)fetching=false;}
  }
  function session(user){
    const next=user?.id||null;if(next===identity)return;
    identity=next;version++;rows=[];loaded=false;busy=false;fetching=false;syncFailed=false;lastLoad=0;resetForm();render();if(identity||panel)load();
  }
  function refresh(force=false){if(!identity||busy||fetching)return;if(force||Date.now()-lastLoad>=10000)void load();}
  function open(){mount();if(identity!==(cloudUser?.id||null))session(cloudUser);else if(identity)refresh(true);}
  return {session,open,renderList,count:()=>ready()?rows.length:0,pendingDays,receivedRows,receivedDays,refresh,hasSyncError:()=>syncFailed};
}
const manualBonusUI=createManualBonusUI();manualBonusUI.open();
window.addEventListener('focus',()=>manualBonusUI.refresh(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)manualBonusUI.refresh(true);});
window.addEventListener('storage',event=>{if(cloudUser&&event.key==='bet4fun-expected-bonuses-updated:'+cloudUser.id)manualBonusUI.refresh(true);});
setInterval(()=>{if(!document.hidden&&($('#page-dashboard')?.classList.contains('active-page')||$('#page-apuestas')?.classList.contains('active-page')))manualBonusUI.refresh();},15000);
function showPage(name) {
  const expensesPage = name === 'gastos';
  if (expensesPage) name = 'datos';
  if (name === 'usuarios' && !isAdmin) name = 'dashboard';
  $$('.page').forEach(page => page.classList.toggle('active-page', page.id === `page-${name}`));
  $$('.nav-item').forEach(link => link.classList.toggle('active', link.dataset.page === name));
  $('#crumb-name').textContent = ({ dashboard: 'Resumen', apuestas: 'Mis apuestas', surebet: 'Apuesta Segura', promos: 'Freebets', datos: 'Datos', movimientos: 'Movimientos', capturas: 'Capturas', usuarios: 'Usuarios' })[name] || 'Resumen';
  history.replaceState(null, '', `#${expensesPage ? 'gastos' : name}`);
  if (expensesPage) requestAnimationFrame(() => $('#surebet-costs')?.scrollIntoView({block:'start'}));
  if (name === 'dashboard'||name==='apuestas') manualBonusUI.open();
  if (name === 'movimientos') movementUI.open();
  if (name === 'capturas') { setupReceiptCapture(); return renderCaptures(); }
  if (name === 'usuarios') return loadAdminUsers();
}

$('#today').textContent = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
renderProfile();
$('#profile-edit').addEventListener('click', openProfile);
$('#profile-edit-top').addEventListener('click', openProfile);
$('#profile-close').addEventListener('click', closeProfile);
$('#profile-cancel').addEventListener('click', closeProfile);
$('#profile-modal').addEventListener('click', event => { if (event.target === $('#profile-modal')) closeProfile(); });
$('#profile-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  profile = { displayName: String(data.get('displayName') || '').trim(), email: String(data.get('email') || '').trim(), initials: String(data.get('initials') || '').trim() };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  renderProfile(); closeProfile();
});
$('#cloud-login').addEventListener('click', loginWithGoogle);
$('#cloud-account').addEventListener('click', async () => {
  if (!cloudUser) { await loginWithGoogle(); return; }
  const { error } = await cloud.auth.signOut();
  if (error) setCloudStatus(`No se pudo cerrar sesión: ${error.message}`, true);
});
$$('.nav-item').forEach(link => link.addEventListener('click', e => { e.preventDefault(); showPage(link.dataset.page); }));
$('#admin-users-refresh').addEventListener('click', loadAdminUsers);
$$('[data-page-link]').forEach(link => link.addEventListener('click', () => showPage(link.dataset.pageLink)));
$$('[data-open-form]').forEach(button => button.addEventListener('click', () => openModal({}, button.dataset.kind || 'Surebet')));
setupMixedFreebetControls($('#bet-form'));
setupBookmakerPickers($('#bet-form'));
setupBetProfitPreview($('#bet-form'));
setupFullBetEditor($('#bet-form'));
$('#bet-form').elements.betKind.addEventListener('change', event => applyBetFormKind($('#bet-form'), event.target.value));
$('#close-modal').addEventListener('click', closeModal); $('#cancel-modal').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeProfile(); } });
$('#bet-form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (form.dataset.saving === 'true') return;
  form.dataset.saving = 'true';
  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Guardando…';
  const toast = $('#toast');
  toast.textContent = 'Guardando apuesta…'; toast.classList.add('show');
  let bet, previous = null, changed = false, localCaptureId = null, uploadCapture = false, uploadIds = [];
  const editTarget = editingBet;
  try {
    const data = new FormData(form);
    const eventAt = new Date(data.get('eventAt'));
    const reviewAfter = new Date(eventAt.getTime() + 3 * 60 * 60 * 1000);
    localCaptureId = pendingCaptureId;
    if (!editTarget && pendingReceiptBatch && bets.some(item=>pendingReceiptBatch.hashes.some(hash=>item.captureFingerprints?.includes(hash)))) throw new Error('Una de estas capturas ya está vinculada a otra apuesta.');
    uploadCapture = data.get('uploadCaptureCloud') === 'on' && Boolean(localCaptureId && cloudUser);
    if (uploadCapture) uploadIds = pendingReceiptBatch?.ids || [localCaptureId];
    const kind = form.dataset.kind, mixed = kind === MIXED_FREEBET, single = !twoLegKind(kind), isFreebetSingle = kind === 'Freebet simple';
    if (editTarget && !bets.includes(editTarget)) throw new Error('El registro cambió mientras lo editabas. Ciérralo y vuelve a abrirlo.');
    const result = editTarget ? data.get('editResult') : single ? data.get('result') : 'pending';
    if (kind === QUALIFYING_BONUS && (!String(data.get('event')).trim() || !String(data.get('selection1')).trim() || !String(data.get('selection2')).trim() || !data.get('date') || !Number.isFinite(eventAt.getTime()))) throw new Error('Completa el evento, las selecciones y las fechas.');
    const expectedInput = form.elements.expectedFreebet;
    const expectedFreebet = kind === QUALIFYING_BONUS && expectedInput.value !== '' ? expectedInput.valueAsNumber : null;
    if (expectedFreebet !== null && (!Number.isFinite(expectedFreebet) || expectedFreebet <= 0 || !expectedInput.validity.valid)) {
      throw new Error('Introduce un importe válido para la freebet esperada.');
    }
    const { legs, freebetValue } = registrationLegs(form);
    let actualProfit = ['pending','void'].includes(result) ? 0 : editTarget ? form.elements.editActualProfit.valueAsNumber : calculateActualProfit({legs, isFreebetSingle, freebetValue}, [result]);
    if (!Number.isFinite(actualProfit)) throw new Error('Indica el neto ya liquidado.');
    actualProfit = Number(actualProfit.toFixed(2));
    bet = { id: crypto.randomUUID(), date: data.get('date'), eventDate: String(data.get('eventAt')).slice(0, 10), eventAt: eventAt.toISOString(), reviewAfter: reviewAfter.toISOString(), event: data.get('event').trim(), player: data.get('player').trim(), sport: data.get('sport').trim(), type: kind === QUALIFYING_BONUS ? QUALIFYING_BONUS : kind === 'Surebet' || mixed ? 'Surebet' : kind.startsWith('Freebet') ? 'Freebet' : 'Apuesta simple', isFreebetSingle, freebetValue, expectedFreebet, result, actualProfit, verifiedAt: result === 'pending' ? null : new Date().toISOString(), placed: true, promoEligible: kind === QUALIFYING_BONUS, promoStatus: kind === QUALIFYING_BONUS ? 'pending' : 'none', captureId: cloudUser ? null : localCaptureId, capturePath: null, legs };
    if (!editTarget && pendingReceiptBatch) {
      bet.captureFingerprints = pendingReceiptBatch.hashes;
      bet.receiptCaptureIds = pendingReceiptBatch.ids;
    }
    if (!editTarget && isSettledResult(result)) bet.eventFinishedDate = dateKey(data.get('newEventFinishedDate')) || eventDay(bet);
    if (editTarget) {
      previous = editTarget;
      const settlementChanged = result !== previous.result || actualProfit !== Number(previous.actualProfit || 0);
      const note = String(data.get('editNote') || '').trim();
      const scheduledTimeChanged = String(data.get('eventAt')) !== localEventTime(previous.eventAt);
      bet.legs = legs.map((leg,i) => {
        const old = previous.legs[i] || {};
        const sameSelection = old.selection === leg.selection && old.bookmaker === leg.bookmaker && old.exchangeSide === leg.exchangeSide;
        const revised = {...old, ...leg, region:old.bookmaker === leg.bookmaker ? old.region || 'ES' : 'ES'};
        for (const k of ['freebetAmount','freebetReturnCash','exchangeSide','exchangeCommissionPct','backCommissionPct','receiptGross','receiptStake','receiptOdds']) if (!Object.hasOwn(leg,k)) delete revised[k];
        if (result === 'pending' || settlementChanged || !sameSelection) delete revised.outcome;
        return revised;
      });
      bet = {...previous, ...bet, id:previous.id, captureId:previous.captureId, capturePath:previous.capturePath, placed:previous.placed, promoEligible:previous.type === QUALIFYING_BONUS || kind !== QUALIFYING_BONUS ? previous.promoEligible : true, promoStatus:previous.type === QUALIFYING_BONUS || kind !== QUALIFYING_BONUS ? previous.promoStatus : 'pending',
        eventAt:scheduledTimeChanged ? bet.eventAt : previous.eventAt, eventDate:scheduledTimeChanged ? bet.eventDate : previous.eventDate,
        reviewAfter:scheduledTimeChanged ? bet.reviewAfter : previous.reviewAfter,
        eventFinishedDate:isSettledResult(result) ? dateKey(data.get('editEventFinishedDate')) : null,
        verifiedAt:!isSettledResult(result) ? null : isSettledResult(previous.result) ? previous.verifiedAt : bet.verifiedAt,
        verificationMethod:settlementChanged ? (result === 'pending' ? null : 'manual') : previous.verificationMethod,
        note, noteCreatedAt:note ? previous.noteCreatedAt || new Date().toISOString() : '', noteMonth:note ? previous.noteMonth || monthKeyNow() : ''};
      bets = bets.map(item => item === previous ? bet : item);
    } else bets.push(bet);
    changed = true;
    await save();
    form.reset(); closeModal();
    toast.textContent = previous ? 'Cambios guardados' : cloudUser ? 'Apuesta sincronizada con tu cuenta' : 'Apuesta guardada en este dispositivo'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800);
    if (uploadCapture) {
      const failures = [];
      for (const [index, id] of uploadIds.entries()) {
        try { await uploadCaptureForBet(id, bet, index === 0); }
        catch (error) { failures.push(error.message); }
      }
      toast.textContent = failures.length ? `Apuesta guardada. No se pudieron subir ${failures.length} de ${uploadIds.length} capturas: ${failures[0]}`
        : uploadIds.length > 1 ? 'Las dos capturas se guardaron en tu cuenta privada' : 'Captura guardada en tu cuenta privada';
      toast.classList.add('show');
    }
  } catch (error) {
    if (changed) {
      bets = previous ? bets.map(item => item === bet ? previous : item) : bets.filter(item => item.id !== bet.id);
      localStorage.setItem(cloudUser ? `${STORAGE_KEY}:${cloudUser.id}` : STORAGE_KEY, JSON.stringify(bets)); updateDashboard();
    }
    toast.textContent = `No se pudo guardar: ${error.message}`; toast.classList.add('show');
  } finally {
    delete form.dataset.saving;
    submitButton.disabled = false;
    submitButton.textContent = editingBet ? 'Guardar cambios' : 'Guardar apuesta';
  }
});

$('#filter-type').addEventListener('change', renderRows);
$('#all-rows').addEventListener('click', updateQuickResult);
$('#finished-rows').addEventListener('click', event => {
  const button = event.target.closest('[data-reopen-bet]');
  if (button) void reopenBet(button);
});
setupExpensePanel();
$('#cost-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget, data = new FormData(form), amount = Number(data.get('amount'));
  const provider = data.get('provider'), brand = expenseBrand(provider), concept = String(data.get('concept') || '').trim(), date = dateKey(data.get('date'));
  if (!date || (!brand && !(provider === 'other' && concept)) || !Number.isFinite(amount) || amount <= 0) return;
  const item = { id: crypto.randomUUID(), date, provider, concept:concept || brand.label, amount };
  expenses.push(item);
  const localKey = cloudUser ? `${EXPENSES_KEY}:${cloudUser.id}` : EXPENSES_KEY;
  localStorage.setItem(localKey, JSON.stringify(expenses));
  updateDashboard();
  const status = $('#cost-status');
  try {
    if (cloudUser && cloud && cloudLoaded) {
      const metadata = { ...(cloudUser.user_metadata || {}), bet4fun_access_costs: expenses };
      const { data: updated, error } = await cloud.auth.updateUser({ data: metadata });
      if (error) throw error;
      cloudUser = updated.user;
    }
    status.textContent = cloudUser ? 'Gasto guardado y sincronizado con tu cuenta.' : 'Gasto guardado en este dispositivo. Inicia sesión para sincronizarlo.';
    form.reset(); form.elements.date.value = todayKey();
  } catch (error) {
    expenses = expenses.filter(entry => entry.id !== item.id);
    localStorage.setItem(localKey, JSON.stringify(expenses)); updateDashboard();
    status.textContent = `No se pudo guardar el gasto: ${error.message}`;
  }
});
$('#cost-list').addEventListener('click', async event => {
  const button = event.target.closest('[data-delete-expense]'); if (!button) return;
  const item = expenses.find(entry => entry.id === button.dataset.deleteExpense); if (!item) return;
  if (!window.confirm(`¿Eliminar el gasto «${item.concept}» de ${money(item.amount)}?`)) return;
  const previous = expenses;
  expenses = expenses.filter(entry => entry.id !== item.id);
  const localKey = cloudUser ? `${EXPENSES_KEY}:${cloudUser.id}` : EXPENSES_KEY;
  localStorage.setItem(localKey, JSON.stringify(expenses)); updateDashboard();
  try {
    if (cloudUser && cloud && cloudLoaded) {
      const metadata = { ...(cloudUser.user_metadata || {}), bet4fun_access_costs: expenses };
      const { data, error } = await cloud.auth.updateUser({ data: metadata });
      if (error) throw error;
      cloudUser = data.user;
    }
    $('#cost-status').textContent = 'Gasto eliminado.';
  } catch (error) {
    expenses = previous; localStorage.setItem(localKey, JSON.stringify(expenses)); updateDashboard();
    $('#cost-status').textContent = `No se pudo eliminar: ${error.message}`;
  }
});
$('#cost-form').elements.date.value = todayKey();

$('#notes-month').addEventListener('change', renderNoteAnalysis);
showPage(location.hash === '#gastos' ? 'gastos' : location.hash.slice(1) && $(`#page-${location.hash.slice(1)}`) ? location.hash.slice(1) : 'dashboard');
updateDashboard(); setInterval(updateDashboard, 30000);

function openCaptureDb() {
  if (captureDbPromise) return captureDbPromise;
  captureDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open('bet4fun-local-files', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('screenshots', { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error);
  });
  return captureDbPromise;
}
async function captureRequest(mode, action) {
  const db = await openCaptureDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('screenshots', mode), store = tx.objectStore('screenshots');
    let request;
    try { request = action(store); } catch (error) { reject(error); return; }
    if (request) { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }
    tx.oncomplete = () => { if (!request) resolve(); };
    tx.onerror = () => reject(tx.error);
  });
}
function showCaptureToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  const status=$('#receipt-import [data-receipt-status]');
  if(captureReadInProgress && status && /^(?:Mejorando lectura|Preparando lectura|Comprobando cuotas)/.test(message)){
    status.textContent=message;
  }
}
let tesseractPromise;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (!tesseractPromise) tesseractPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    script.onload = () => { if (window.Tesseract) resolve(window.Tesseract); else { script.remove(); tesseractPromise = null; reject(new Error('No se pudo iniciar el lector de imágenes. Vuelve a intentarlo.')); } };
    script.onerror = () => { script.remove(); tesseractPromise = null; reject(new Error('No se pudo cargar el lector de imágenes. Vuelve a pulsar Leer y revisar capturas.')); };
    document.head.append(script);
  });
  return tesseractPromise;
}
function groupOcrLines(words) {
  const ordered = (words || []).filter(word => word.text?.trim() && word.bbox).slice().sort((a, b) => a.bbox.y0 - b.bbox.y0 || a.bbox.x0 - b.bbox.x0);
  const lines = [];
  ordered.forEach(word => {
    const y = (word.bbox.y0 + word.bbox.y1) / 2;
    const height = word.bbox.y1 - word.bbox.y0;
    let line = lines.find(item => Math.abs(item.y - y) < Math.max(12, Math.min(height, item.height) * 0.7));
    if (!line) { line = { y, height, words: [] }; lines.push(line); }
    line.words.push(word);
    line.y = line.words.reduce((sum, item) => sum + (item.bbox.y0 + item.bbox.y1) / 2, 0) / line.words.length;
    line.height = line.words.reduce((sum, item) => sum + item.bbox.y1 - item.bbox.y0, 0) / line.words.length;
  });
  return lines.sort((a, b) => a.y - b.y).map(line => {
    const sorted = line.words.sort((a, b) => a.bbox.x0 - b.bbox.x0);
    return { y: line.y, words: sorted, text: sorted.map(word => word.text).join(' ') };
  });
}
function titleCaseName(value) {
  const parts = String(value || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 2 && parts[0] === parts[0].toLocaleUpperCase('es-ES') && parts[1] !== parts[1].toLocaleUpperCase('es-ES')) parts.reverse();
  return parts.map(part => part.charAt(0).toLocaleUpperCase('es-ES') + part.slice(1).toLocaleLowerCase('es-ES')).join(' ');
}
function reconcileTotalThresholds(rows) {
  if (rows.length !== 2) return;
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const highPattern = /\btotal\s*(?:(?:>=|≥|>)\s*)?7\b/i;
  const lowPattern = /\b(?:inferior(?:\s+a)?|under|menos\s+de)\s*6[.,]5\b/i;
  const high = rows.find(row => highPattern.test(row.selection));
  const low = rows.find(row => lowPattern.test(row.selection));
  if (!high || !low) return;
  const highContext = normalize(high.selection).replace(/\btotal\s*(?:(?:>=|≥|>)\s*)?7\b/i, '').replace(/[^a-z0-9]/g, '');
  const lowContext = normalize(low.selection).replace(/\b(?:inferior(?:\s+a)?|under|menos\s+de)\s*6[.,]5\b/i, '').replace(/[^a-z0-9]/g, '');
  if (!highContext || highContext !== lowContext) return;
  high.selection = high.selection.replace(/\btotal\s*(?:(?:>=|≥|>)\s*)?7\b/i, 'Total ≥7');
}
function captureOddsMatch(leg, value) {
  return Number.isFinite(value) && value > 1 && value <= 1000 &&
    Number.isFinite(leg.total) && Number.isFinite(leg.profit) && leg.stake > 0 &&
    Math.abs(value * leg.stake - leg.total - leg.profit) <= .011;
}
function parseCaptureBet(words, rawText, imageWidth) {
  const lines = groupOcrLines(words);
  const clean = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const allText = String(rawText || lines.map(line => line.text).join('\n'));
  const dateMatch = allText.match(/\b(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\D{0,12}(\d{1,2}):(\d{2})/);
  const sportPattern = /baloncesto|basketball|basket|futbol|football|soccer|hockey|floorball|tenis|tennis|beisbol|baseball|rugby|voleibol|volleyball|balonmano|handball|golf|boxeo|boxing|mma|ufc|dardos|darts|formula\s*1|\bf1\b|ciclismo|cycling|natacion|swimming|atletismo|\bnba\b|\bnfl\b|\bmlb\b|\bnhl\b|laliga|premier\s+league|champions\s+league/i;
  // Keep the percentage/ROI column out of event lines. A large percentage
  // on the same baseline can otherwise split the names or hide the title.
  const croppedHeader = groupOcrLines(words.filter(word => word.bbox.x0 < (Number(imageWidth) || 1) * .86));
  const tableY = lines.find(line => ['cuota','apuesta','beneficio'].every(key => line.words.some(word => clean(word.text).replace(/[^a-z]/g, '') === key)))?.y ?? Infinity;
  const headerLines = croppedHeader.filter(line => line.y < tableY);
  const competition = line => sportPattern.test(clean(line.text.split(/\s*[/|]\s*/)[0])) && /[/|]/.test(line.text);
  const mobileChrome = value => /\b(?:lowi|movistar|vodafone|orange|yoigo|o2|5g|4g|wifi|lte)\b|\b\d{1,2}:\d{2}\b/i.test(value);
  const titleText = line => line.text.replace(/\s+/g, ' ').replace(/\s+\d+(?:[.,]\d+)?\s*%.*$/, '').trim();
  const eventIndex = headerLines.findIndex(line => {
    const title = titleText(line);
    return /\p{L}.*\s(?:vs\.?|[-–—])\s.*\p{L}/iu.test(title) && title.length > 9 &&
      !competition(line) && !mobileChrome(title) && !/\b(?:superior|inferior|over|under|m[aá]s de|menos de)\s+(?:a\s+)?\d/i.test(title);
  });
  const event = eventIndex >= 0 ? titleText(headerLines[eventIndex]) : '';
  const heading = eventIndex > 0 ? headerLines.slice(0, eventIndex).reverse().find(line => line.text.trim() && !/\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|evento en|cuota|apuesta|roi/i.test(line.text) && !mobileChrome(line.text))?.text : '';
  const headingWords = String(heading || '').trim().split(/\s+/).filter(Boolean);
  const plausiblePlayer = headingWords.length >= 2 && headingWords.length <= 3 &&
    headingWords.every(word => /^[\p{L}][\p{L}'’.-]*$/u.test(word)) &&
    !/baloncesto|basket|futbol|football|tenis|tennis|nba|liga|champions|league|total|superior|inferior|servette|barcelona/i.test(heading);
  const player = plausiblePlayer ? titleCaseName(heading) : '';
  const sportLine = headerLines.find(competition) || headerLines.find((line, index) => index !== eventIndex && sportPattern.test(clean(line.text)));
  const sport = sportLine ? titleText(sportLine).replace(/^Futbol\b/i, 'Fútbol') : '';
  const date = dateMatch ? `${dateMatch[1]}-${dateMatch[2].padStart(2, '0')}-${dateMatch[3].padStart(2, '0')}` : '';
  const eventAt = dateMatch ? `${date}T${dateMatch[4].padStart(2, '0')}:${dateMatch[5]}` : '';
  const width = Number(imageWidth) || 1;
  const left = word => word.bbox.x0 / width, right = word => word.bbox.x1 / width;
  const cx = word => (left(word) + right(word)) / 2;
  const label = word => clean(word.text).replace(/[^a-z]/g, '');
  const header = lines.find(line => ['cuota','apuesta','beneficio'].every(key => line.words.some(word => label(word) === key)));
  const headerX = key => header ? cx(header.words.find(word => label(word) === key)) : 0;
  const selectionStart = header ? left(header.words.find(word => label(word) === 'cuota')) : 0.16;
  const stakeStart = headerX('apuesta'), profitStart = headerX('beneficio');
  const oddsLeft = selectionStart + (stakeStart - selectionStart) * .49;
  const oddsRight = stakeStart - .042;
  const stakeRight = Math.min(stakeStart + .125, (stakeStart + profitStart) / 2);
  const number = word => {
    const raw = String(word?.text || '').trim().replace(/[↑↓↗↘%€]+$/u, '').trim();
    return /^-?\d{1,7}(?:[.,]\d{1,3})?$/.test(raw) ? Number(raw.replace(',', '.')) : NaN;
  };
  // Join adjacent fragments of a single amount (e.g. "5 8" from the stake cell).
  const readStake = row => {
    const currency = row.find(w => /^(?:eur|€)$/i.test(w.text) && cx(w) >= stakeStart);
    const candidates = row.filter(w => cx(w) >= stakeStart - .023 && cx(w) < stakeRight &&
      (!currency || right(w) <= left(currency)) && number(w) >= 0);
    const fragments = [];
    for (const w of candidates) {
      const last = fragments.at(-1), gap = last ? left(w) - right(last.last) : Infinity;
      if (last && gap >= -.002 && gap <= .006 && /^\d+$/.test(w.text) && /^\d+$/.test(last.text)) {
        last.text += w.text; last.last = w;
      } else fragments.push({text:w.text,last:w});
    }
    return fragments.length === 1 ? number(fragments[0]) : NaN;
  };
  // Surebet displays three decimal places. Its arrow may touch the last
  // digit in OCR, and the decimal point may disappear. Keep each reading as
  // a candidate only; the captured stake, total and profit must validate it.
  const oddsCandidates = word => {
    const raw = String(word?.text || '').trim().replace(/[↑↓↗↘%€]+$/u, '').trim();
    const candidates = [number(word)];
    const decimal = raw.match(/^(\d{1,3}[.,]\d{3})\d{1,2}$/);
    if (decimal) candidates.push(Number(decimal[1].replace(',', '.')));
    if (/^\d{4,7}$/.test(raw)) {
      for (let i=1;i<=3;i++) {
        const trailing = raw.length - i - 3;
        if (trailing >= 0 && trailing <= 2) candidates.push(Number(raw.slice(0,i)+'.'+raw.slice(i,i+3)));
      }
    }
    return candidates.filter(n => n > 1 && n <= 1000);
  };
  const names = ['Jokerbet', 'Winamax', 'PokerStars', 'OlyBet', 'RETAbet', 'Wplay', 'bet365', 'Betfair', 'Betway', 'Bwin', 'Codere', 'Luckia', 'Marathonbet', '1xBet', 'Sportium', 'Pinnacle', 'Betano', 'Novibet', 'Suertia', 'CasinoBarcelona', 'Yaass Casino', 'YoSports', 'William Hill'];
  const normalizeBrand = value => clean(value).replace(/[^a-z0-9]/g, '');
  const aligned = header && oddsLeft < oddsRight && stakeStart < profitStart;
  const legRows = [];
  if (aligned) for (const line of lines) {
    const row = line.words;
    const bookText = row.filter(w => cx(w) < selectionStart - .012).map(w => w.text).join(' ');
    const bookmaker = names.find(name => normalizeBrand(bookText).includes(normalizeBrand(name)));
    if (!bookmaker) continue;
    const stake = readStake(row);
    const profits = row.filter(w => cx(w) >= profitStart - .014 && Number.isFinite(number(w)));
    const profit = profits.length === 1 ? number(profits[0]) : NaN;
    const oddsWords = row.filter(w => cx(w) >= oddsLeft && cx(w) < oddsRight && oddsCandidates(w).length);
    const decimalWord = oddsWords.find(w => /[.,]\d|^\d{4,7}$/.test(w.text));
    const selectionEnd = decimalWord ? left(decimalWord) - .008 : oddsLeft;
    let selection = row.filter(w => cx(w) >= selectionStart - .014 && cx(w) < selectionEnd)
      .map(w => w.text).join(' ').replace(/\b1\s*[.º°ª*"'‘’“”]*(?:er|o)?\s+(?:tiempo|tiemp|tiem|tie)\b/gi, '1.er tiempo').trim();
    if (/^(?:superior|inferior)(?: a)?$/i.test(selection)) selection = '';
    if (/:\s*si$/i.test(selection)) selection = selection.replace(/\bsi$/i, 'Sí');
    const middle = row.find(w => cx(w) >= selectionStart - .014) || row[0];
    const y = (middle.bbox.y0 + middle.bbox.y1) / 2;
    const rowHalf = Math.max(12, (middle.bbox.y1 - middle.bbox.y0) * .67);
    legRows.push({bookmaker, selection, stake, profit, y, oddsWords: oddsWords.flatMap(oddsCandidates),
      marketBox:{x0:(selectionStart-.014)*width,y0:y-rowHalf*1.25,x1:selectionEnd*width,y1:y+rowHalf*1.3},
      oddsBox:{x0:oddsLeft*width,y0:y-rowHalf,x1:oddsRight*width,y1:y+rowHalf}});
  }
  legRows.sort((a,b)=>a.y-b.y);
  const totalLine = lines.find(line => /\bapuesta\s+total\b/i.test(line.text));
  const printedTotal = aligned && totalLine ? readStake(totalLine.words) : NaN;
  // A focused stake input can turn one number into a letter (e.g. 9 -> q).
  // Restore one unreadable number only if the printed total, the other
  // stake and BOTH visible odds/profits independently agree to the cent.
  if (Number.isFinite(printedTotal) && legRows.length === 2) {
    const missing = legRows.filter(leg => !Number.isFinite(leg.stake));
    if (missing.length === 1) {
      const known = legRows.find(leg => leg !== missing[0]);
      const remainder = Math.round((printedTotal - known.stake) * 100) / 100;
      if (known.stake > 0 && remainder > 0 && legRows.every(leg =>
        [...new Set(leg.oddsWords)].filter(odds => captureOddsMatch({...leg, stake:leg === known ? known.stake : remainder, total:printedTotal}, odds)).length === 1
      )) missing[0].stake = remainder;
    }
  }
  // The stake input can clip its decimals. Repair only a literal
  // leading fragment and only when both visible outcomes corroborate it.
  if (Number.isFinite(printedTotal) && legRows.length === 2 &&
      legRows.every(leg => leg.stake > 0) &&
      Math.abs(legRows[0].stake + legRows[1].stake - printedTotal) > .011) {
    const repairs = legRows.map((leg, index) => {
      const other = legRows[1-index];
      const amount = Math.round((printedTotal - other.stake) * 100) / 100;
      const supported = (row, stake) => [...new Set(row.oddsWords)]
        .filter(odds => captureOddsMatch({...row, stake, total:printedTotal}, odds)).length === 1;
      return amount > 0 && amount.toFixed(2).startsWith(String(leg.stake)) &&
        supported(leg, amount) && supported(other,other.stake) ? {leg,amount} : null;
    }).filter(Boolean);
    if (repairs.length === 1) repairs[0].leg.stake = repairs[0].amount;
  }
  const total = legRows.length === 2 && legRows.every(leg => leg.stake > 0) ? legRows.reduce((n, leg) => n + leg.stake, 0) : NaN;
  const checkTotal = Number.isFinite(total) && (!Number.isFinite(printedTotal) || Math.abs(printedTotal-total)<.011);
  // The quote column moves left on compact mobile markets (1X2 and
  // handicaps). Locate literal quotes by BOTH observed outcomes, not a
  // fixed percentage of the table. Require complementary selections.
  if (checkTotal && legRows.length === 2 && legRows.some(leg =>
      !leg.oddsWords.some(value => captureOddsMatch({...leg,total},value)))) {
    const compact = legRows.map(leg => {
      const row = lines.find(line => Math.abs(line.y - leg.y) < 12 &&
        line.words.some(word => normalizeBrand(word.text) === normalizeBrand(leg.bookmaker)))?.words || [];
      const hits = row.filter(word => cx(word) >= selectionStart + .015 && cx(word) < oddsRight &&
        /^(?:\d{1,3}[.,]\d{3,5}|\d{4,7})(?:[↑↓↗↘])?$/u.test(word.text));
      const matches = [];
      for (const quote of hits) {
        const words = row.filter(word => cx(word) >= selectionStart - .014 && right(word) < left(quote));
        const selection = words.map(word => word.text).join(' ').trim().replace(/−/g,'-').replace(/^H[Iil]\s*\(/i,'H1(');
        const pick = selection.replace(/\s/g,'').toUpperCase();
        if (!/^(?:1|X|2|1X|X2|12)$/.test(pick) && !/^H[12]\s*\(\s*[+-]\s*\d+(?:[.,]\d+)?\s*\)(?:\s+.*)?$/i.test(selection)) continue;
        const values = [...new Set(oddsCandidates(quote))].filter(value => captureOddsMatch({...leg,total},value));
        if (values.length === 1) matches.push({selection,pick,value:values[0],x:cx(quote),quote});
      }
      return matches.length === 1 ? matches[0] : null;
    });
    const opposites = { '1':'X2', 'X2':'1', '2':'1X', '1X':'2', 'X':'12', '12':'X' };
    const handicap = selection => selection.match(/^H([12])\s*\(\s*([+-])\s*(\d+(?:[.,]\d+)?)\s*\)(.*)$/i);
    const complementary = (a,b) => {
      if(opposites[a.pick]===b.pick) return true;
      const one=handicap(a.selection),two=handicap(b.selection);
      return Boolean(one&&two&&one[1]!==two[1]&&one[2]!==two[2]&&
        Number(one[3].replace(',','.'))===Number(two[3].replace(',','.'))&&
        clean(one[4]).trim()===clean(two[4]).trim());
    };
    if (compact.every(Boolean) && complementary(compact[0],compact[1]) &&
        Math.abs(compact[0].x - compact[1].x) < .02) {
      legRows.forEach((leg,index) => {
        const item=compact[index];
        leg.selection = /^(?:1|X|2|1X|X2|12)$/.test(item.pick)?item.pick:item.selection;
        leg.oddsWords = [item.value];
        leg.marketBox.x1 = item.quote.bbox.x0 - width*.008;
        leg.oddsBox.x0 = item.quote.bbox.x0 - width*.003;
        leg.oddsBox.x1 = item.quote.bbox.x1 + width*.003;
      });
    }
  }
  for (const leg of legRows) {
    // Profit validates an observed quote; it is never used to invent one.
    leg.total = checkTotal ? total : !Number.isFinite(total) && leg.stake < printedTotal ? printedTotal : NaN;
    const matches = [...new Set(leg.oddsWords)].filter(value => captureOddsMatch(leg,value));
    leg.odds = matches.length === 1 ? matches[0] : null;
  }
  reconcileTotalThresholds(legRows);
  legRows.sort((a, b) => a.y - b.y);
  const fields = { event, player, sport, eventAt };
  if (legRows.length <= 2) legRows.forEach((leg, index) => {
    const number = index + 1;
    fields[`bookmaker${number}`] = leg.bookmaker;
    fields[`selection${number}`] = leg.selection;
    fields[`odds${number}`] = leg.odds?.toString() || '';
    fields[`stake${number}`] = (checkTotal || !Number.isFinite(printedTotal) || leg.odds !== null) && Number.isFinite(leg.stake) ? leg.stake.toString() : '';
  });
  return { fields, legCount: legRows.length, legRows, lines, printedTotal, text: allText };
}
function recoverWideSurebetMarket(results, imageWidth, imageHeight) {
  // A wide Surebet table may clip a focused amount or move the quote just
  // outside its nominal column. Combine only literal readings across OCR
  // passes, and require the complete two-outcome arithmetic to agree.
  if (!(imageWidth>imageHeight*1.6) || !Array.isArray(results)) return null;
  const normalized=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
  const candidates=results.map(r=>r.parsed).filter(p=>p.legCount===2 && /baloncesto|basketball|f[uú]tbol|football|soccer/i.test(p.fields.sport) &&
    p.fields.event && p.legRows.every(l=>l.bookmaker && !/betfair/i.test(l.bookmaker)));
  if (!candidates.length) return null;
  const chosen=candidates[0], brands=chosen.legRows.map(l=>l.bookmaker);
  const eventKey=normalized(chosen.fields.event);
  const aligned=candidates.filter(p=>normalized(p.fields.event)===eventKey && p.legRows.every((l,i)=>l.bookmaker===brands[i]));
  if (aligned.length<2) return null;
  const byLeg=brands.map((_,i)=>aligned.map(p=>p.legRows[i]));
  const basketball=/baloncesto|basketball/i.test(chosen.fields.sport);
  const market=value=>basketball
    ? normalized(value).match(/^([12])\s*\^?\s*1\s*([-–—]?)\s*2\s+prorroga(?:\s+\d{1,3}[.,]\d{3})?$/)
    : normalized(value).match(/^(1x|x2|12|[12x])\s+1\s*\.?\s*(er|r|o|º|°)?\s+tiempo(?:\s+\d{1,3}[.,]\d{3})?$/);
  const picks=byLeg.map(legs=>legs.map(l=>market(l.selection)).filter(Boolean));
  if (picks.some(items=>!items.length || new Set(items.map(m=>m[1])).size!==1)) return null;
  const opposites={'1':'x2','x2':'1','2':'1x','1x':'2','x':'12','12':'x'};
  if (basketball) {
    if(picks[0][0][1]===picks[1][0][1] || !picks.flat().some(m=>m[2])) return null;
  } else {
    if(opposites[picks[0][0][1]]!==picks[1][0][1] ||
       !picks.every(items=>items.some(m=>m[2]==='er')) ||
       byLeg.some(legs=>legs.some(l=>/^(?:1x|x2|12|[12x])\s+2\s*\.?\s*(?:do|er|r|o|º|°)?\s+tiempo\b/.test(normalized(l.selection))))) return null;
  }
  const unique=(items,filter)=>[...new Set(items.filter(filter))];
  const amounts=byLeg.map(legs=>unique(legs.map(l=>l.stake),v=>Number.isFinite(v)&&v>0&&Math.abs(v*100-Math.round(v*100))<1e-5));
  const odds=byLeg.map(legs=>unique(legs.flatMap(l=>l.oddsWords),v=>Number.isFinite(v)&&v>1&&v<=1000));
  const profits=byLeg.map(legs=>unique(legs.map(l=>l.profit),v=>Number.isFinite(v)));
  const totals=unique(aligned.map(p=>p.printedTotal),v=>Number.isFinite(v)&&v>0);
  // Never synthesize a missing stake or price. Require each observed figure
  // to be supported independently by the other row and the printed total.
  if ([...amounts,...odds,...profits,totals].some(items=>!items.length)) return null;
  const combinations=new Map();
  for(const first of amounts[0]) for(const second of amounts[1]) for(const total of totals) {
    if(Math.abs(first+second-total)>.0051) continue;
    for(const o1 of odds[0]) for(const o2 of odds[1]) {
      if (!profits[0].some(profit=>captureOddsMatch({stake:first,total,profit},o1)) ||
          !profits[1].some(profit=>captureOddsMatch({stake:second,total,profit},o2))) continue;
      combinations.set([first,second,o1,o2].join('/'),{first,second,o1,o2,total});
    }
  }
  if(combinations.size!==1) return null;
  const row=combinations.values().next().value;
  const dates=unique(aligned.map(p=>p.fields.eventAt),v=>Boolean(v));
  const fields={...chosen.fields,eventAt:dates.length===1?dates[0]:'',
    selection1:basketball?`${picks[0][0][1]}¹⁻² Prórroga`:`${picks[0][0][1].toUpperCase()} 1.er tiempo`,
    selection2:basketball?`${picks[1][0][1]}¹⁻² Prórroga`:`${picks[1][0][1].toUpperCase()} 1.er tiempo`,
    stake1:String(row.first),stake2:String(row.second),odds1:String(row.o1),odds2:String(row.o2)};
  return {...chosen,fields,verified:true,wideMarket:true,text:aligned.map(p=>p.text).join('\n\n')};
}
function parseSurebetEventStart(value) {
  const match=String(value||'').replace(/\s*([-:])\s*/g,'$1').match(/\b(20\d{2}-\d{2}-\d{2})\s+([01]\d|2[0-3]):([0-5]\d)\b/);
  const iso=match?`${match[1]}T${match[2]}:${match[3]}`:'';
  const date=new Date(iso+'Z');
  return iso&&!Number.isNaN(date.getTime())&&date.toISOString().slice(0,16)===iso?iso:'';
}
function parseSurebetLayoutLay(parsed) {
  const clean=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const {lines,legRows,text}=parsed;
  const source=clean(lines.map(x=>x.text).join('\n')+'\n'+text);
  if (!/\bobligaciones\b/.test(source)||!/\bapuesta\s+a\s+favor\b/.test(source)||!/\bbetfair\b/.test(source)) return null;
  const back=legRows.find(l=>l.bookmaker!=='Betfair'), lay=legRows.find(l=>l.bookmaker==='Betfair');
  const fields={event:parsed.fields.event,eventAt:parsed.fields.eventAt,sport:parsed.fields.sport};
  if (back) fields['bookmaker'+(legRows.indexOf(back)+1)]=back.bookmaker;
  const li=lay?legRows.indexOf(lay)+1:2;
  fields['bookmaker'+li]='Betfair Exchange'; fields['exchangeSide'+li]='lay'; fields['exchangeCommission'+li]='';
  const base={kind:'Surebet',format:'surebet-layout-lay',fields,text,verified:false};
  if (legRows.length!==2||!back||!lay||!(back.stake>0&&lay.stake>0&&back.total>0) ||
      Math.abs(back.stake+lay.stake-back.total)>.011) return base;
  const mid=w=>(w.bbox.x0+w.bbox.x1)/2;
  const header=lines.find(line=>['cuota','apuesta','beneficio'].every(name=>line.words.some(w=>clean(w.text)===name)));
  if (!header) return base;
  const marketLeft=header.words.find(w=>clean(w.text)==='cuota').bbox.x0;
  const stakeCenter=mid(header.words.find(w=>clean(w.text)==='apuesta'));
  const stakeRight=mid(header.words.find(w=>clean(w.text)==='beneficio'));
  const obligation=lines.find(l=>l.y>lay.y&&/\bobligaciones\b/.test(clean(l.text)));
  const stakeLabel=lines.find(l=>l.y>(obligation?.y??Infinity)&&/\bapuesta\s+a\s+favor\b/.test(clean(l.text)));
  if (!stakeLabel) return base;
  const number=raw=>Number(String(raw).replace(',','.'));
  const layStakeValues=[...new Set(lines.filter(l=>l.y>obligation.y&&l.y<stakeLabel.y).flatMap(l=>l.words)
    .filter(w=>mid(w)>=stakeCenter-24&&mid(w)<(stakeCenter+stakeRight)/2&&/^\d{1,6}(?:[.,]\d{1,2})?$/.test(w.text))
    .map(w=>number(w.text)).filter(n=>n>0))];
  // When "Con comisión" is shown, Surebet displays TWO quotes: the
  // house's original quote at the left and a commission-adjusted equivalent
  // beside the stake. Never use the equivalent as a Betfair lay quote.
  // Read each commission from its own column and verify both net outcomes.
  const commissionHeader=header.words.find(w=>/^comisi[oóeé][nñ]$/i.test(w.text));
  const conHeader=header.words.find(w=>clean(w.text)==='con');
  if (commissionHeader || conHeader) {
    const commissionLeft=(conHeader||commissionHeader).bbox.x0;
    const commissionRight=commissionLeft+(stakeCenter-commissionLeft)*.55;
    const rowFor=leg=>lines.reduce((best,l)=>Math.abs(l.y-leg.y)<Math.abs((best?.y??Infinity)-leg.y)?l:best,null)?.words||[];
    const readRate=row=>{
      const words=row.filter(w=>mid(w)>=commissionLeft-12 && mid(w)<commissionRight);
      const rates=[];
      for(let i=0;i<words.length;i++){
        const literal=String(words[i].text).trim().match(/^(\d{1,3}(?:[.,]\d{1,2})?)\s*%$/)?.[1] ||
          (words[i+1]?.text.trim()==='%' && String(words[i].text).trim().match(/^(\d{1,3}(?:[.,]\d{1,2})?)$/)?.[1]);
        if(literal) rates.push(number(literal));
      }
      const unique=[...new Set(rates.filter(n=>Number.isFinite(n)&&n>=0&&n<=100))];
      return unique.length===1?unique[0]:NaN;
    };
    const quoteCandidates=word=>{
      // OCR sometimes reads a red/green arrow as 4, 1 or %. Consider
      // only a literal 3-decimal quote (or its missing-separator form).
      const raw=String(word.text).trim().replace(/[↑↓↗↘%]+$/u,'');
      const values=[];
      const decimal=raw.match(/^(\d{1,3}[.,]\d{3})\d{0,2}$/);
      if(decimal) values.push(number(decimal[1]));
      if(/^\d{4,7}$/.test(raw)) for(let i=1;i<=3;i++){
        const tail=raw.length-i-3;
        if(tail>=0&&tail<=2)values.push(Number(raw.slice(0,i)+'.'+raw.slice(i,i+3)));
      }
      return [...new Set(values.filter(n=>n>1&&n<=1000))];
    };
    const quoteRows=(row,isLay)=>row.flatMap(w=>{
      if(mid(w)<marketLeft||mid(w)>=commissionLeft-5)return [];
      const rawPick=row.filter(x=>mid(x)>=marketLeft-12 && x.bbox.x1<=w.bbox.x0).map(x=>x.text).join(' ').trim();
      const contra=/[-–—]?\s*contra\b/i;
      if(!rawPick || isLay&&!contra.test(rawPick) || !isLay&&contra.test(rawPick))return [];
      const pick=isLay?rawPick.replace(contra,'').trim():rawPick;
      return quoteCandidates(w).map(value=>({value,pick}));
    });
    const backRow=rowFor(back),layRow=rowFor(lay),backRate=readRate(backRow),layRate=readRate(layRow);
    const normalizePick=value=>clean(value).replace(/[,]/g,'.').replace(/\s+/g,'').replace(/[-–—]+$/,'');
    // Ordinary sportsbook back legs in the simple-Surebet form cannot
    // represent a nonzero back commission; leave the draft for review.
    if(backRate!==0||!Number.isFinite(layRate))return base;
    const candidates=quoteRows(backRow,false).filter(x=>captureOddsMatch(back,x.value)).flatMap(backQuote=>
      quoteRows(layRow,true).filter(x=>normalizePick(x.pick)===normalizePick(backQuote.pick)).flatMap(layQuote=>
        layStakeValues.filter(amount=>Math.abs(amount*(layQuote.value-1)-lay.stake)<=.0051 &&
          Number.isFinite(lay.profit)&&Math.abs(amount*(1-layRate/100)-back.stake-lay.profit)<=.011)
          .map(amount=>({backQuote,layQuote,amount}))));
    const unique=new Map(candidates.map(x=>[JSON.stringify([x.backQuote.value,x.layQuote.value,x.amount,normalizePick(x.backQuote.pick)]),x]));
    if(unique.size!==1)return base;
    const {backQuote,layQuote,amount}=[...unique.values()][0],bi=legRows.indexOf(back)+1;
    return {...base,verified:true,fields:{...fields,
      ['selection'+bi]:backQuote.pick,['odds'+bi]:backQuote.value,['stake'+bi]:back.stake,
      ['selection'+li]:'En contra: '+layQuote.pick,['odds'+li]:layQuote.value,
      ['stake'+li]:amount,['exchangeCommission'+li]:layRate}};
  }
  const quotes=(leg,isLay)=>{
    const row=lines.reduce((best,l)=>Math.abs(l.y-leg.y)<Math.abs((best?.y??Infinity)-leg.y)?l:best,null);
    if (!row) return [];
    return row.words.flatMap(w=>{
      if (mid(w)<marketLeft||mid(w)>=stakeCenter-22) return [];
      const literal=w.text.match(/^(\d{1,3}[.,]\d{2,3})(?:[↑↓↗↘])?$/u)?.[1];
      if (!literal) return [];
      const value=number(literal);
      if (!(value>1&&value<=1000)) return [];
      const rawPick=row.words.filter(x=>mid(x)>=marketLeft-12&&x.bbox.x1<w.bbox.x0).map(x=>x.text).join(' ').trim();
      const pick=isLay?rawPick.replace(/\s*[-–—]?\s*contra\b.*$/i,'').trim():rawPick;
      if (!pick||isLay&&!/\bcontra\b/i.test(rawPick)) return [];
      return [{value,pick}];
    });
  };
  const b=quotes(back,false).filter(x=>captureOddsMatch(back,x.value));
  const l=quotes(lay,true);
  const knownCompact=x=>/^(?:1|X|2|1X|X2|12)$/i.test(x);
  const matches=b.flatMap(backQuote=>l.flatMap(layQuote=>layStakeValues
    .filter(amount=>Math.abs(amount*(layQuote.value-1)-lay.stake)<=.0051)
    .filter(()=>!(knownCompact(backQuote.pick)||knownCompact(layQuote.pick))||backQuote.pick.toUpperCase()===layQuote.pick.toUpperCase())
    .map(amount=>({backQuote,layQuote,amount}))));
  if (matches.length!==1) return base;
  const {backQuote,layQuote,amount}=matches[0], bi=legRows.indexOf(back)+1;
  return {...base,verified:true,fields:{...fields,
    ['selection'+bi]:backQuote.pick,['odds'+bi]:backQuote.value,['stake'+bi]:back.stake,
    ['selection'+li]:'En contra: '+layQuote.pick,['odds'+li]:layQuote.value,['stake'+li]:amount}};
}
function surebetLayoutLayHint(extracted) {
  return extracted.verified
    ? 'Surebet.com: importe y responsabilidad de Betfair comprobados por separado. Revisa las selecciones, la fecha y la comisión antes de guardar.'
    : 'Surebet.com: he detectado una cobertura en contra, pero no cuadran cuota, importe y responsabilidad. Completa los campos en blanco sin usar la responsabilidad como importe.';
}
function parseWinamaxSupercuota(words, rawText, imageWidth) {
  const clean = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const raw = String(rawText || '');
  const lines = groupOcrLines(words);
  const titlePattern = /\b(?:la\s+gran\s+super\s*cuota|super\s*cuota\s+dorada)\b/i;
  const amountPattern = /\bimporte\b/i;
  const returnPattern = /\bganancias?\s+potenciales?\b/i;
  const rawLines = raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const graphicTitle = lines.find(line => titlePattern.test(clean(line.text)));
  const graphicAmount = lines.find(line => amountPattern.test(clean(line.text)));
  const graphicReturn = lines.find(line => returnPattern.test(clean(line.text)));
  const titleIndex = rawLines.findIndex(line => titlePattern.test(clean(line)));
  const labelCount = rawLines.filter(line => titlePattern.test(clean(line))).length;
  if ((!graphicTitle && titleIndex < 0) || labelCount > 1 || !(amountPattern.test(clean(raw)) || returnPattern.test(clean(raw)) || (graphicAmount && graphicReturn))) return null;
  const fields = { event: 'Supercuota Dorada', eventAt: '', bookmaker1: 'Winamax' };
  const title = graphicTitle?.text || rawLines[titleIndex] || '';
  const competition = (title.split(/super\s*cuota(?:\s+dorada)?\s*[:·–-]?\s*/i)[1] || '')
    .replace(/[^\p{L}\d)( .-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 62);
  if (competition) fields.event += ' · ' + competition;
  if (/\bcopa\s+del\s+rey\b|\bfutbol\b|\bfootball\b/.test(clean(competition))) fields.sport = 'Fútbol · ' + competition;
  else if (competition) fields.sport = competition;

  const moneyTokens = text => [...new Set([...text.matchAll(/(?:^|[^\d.,])(\d{1,6}[.,]\d{2})\s*(?:€|EUR)?(?![\d.,])/gi)].map(m=>Number(m[1].replace(',','.'))))];
  const fromLabel = (pattern, graphic) => {
    const index = rawLines.findIndex(line => pattern.test(clean(line)));
    const chunks = [];
    if (graphic) chunks.push(graphic.text.split(pattern)[1] || '');
    if (index >= 0) {
      chunks.push(rawLines[index].split(pattern)[1] || '');
      if (/^\d{1,6}[.,]\d{2}\s*(?:€|EUR)?\s*$/i.test(rawLines[index+1] || '')) chunks.push(rawLines[index+1]);
      // Some sparse OCR reads only the line break between the two label words.
    }
    const nums = [...new Set(chunks.flatMap(moneyTokens))];
    return nums.length === 1 && nums[0] > 0 ? nums[0] : NaN;
  };
  const stake = fromLabel(amountPattern,graphicAmount), gross = fromLabel(returnPattern,graphicReturn);
  if (Number.isFinite(stake)) fields.stake1 = stake;
  const leftLines = graphicTitle && graphicAmount ? lines.filter(line => line.y > graphicTitle.y && line.y < graphicAmount.y) : [];
  const left = leftLines.map(line=>line.words.filter(w=>w.bbox.x0 < imageWidth * .79).map(w=>w.text).join(' '));
  const amountIndex = rawLines.findIndex(line => amountPattern.test(clean(line)));
  const fromRaw = titleIndex >= 0 && amountIndex > titleIndex ? rawLines.slice(titleIndex+1,amountIndex) : [];
  const tidy = arr => arr.join(' ').replace(/(?:^|\s)\d{1,4}[.,]\d{2,3}(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  const selection = tidy(left) || tidy(fromRaw);
  if (/\p{L}/u.test(selection) && selection.length > 10) fields.selection1 = selection;
  // The ticket's footer is the registration date, not the kick-off. Do not copy its time to eventAt.
  const months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const date = clean(raw).match(/\b(?:[01]?\d|2[0-3])[:.][0-5]\d\s*[-–—]\s*(\d{1,2})\s+(?:de\s+)?([a-z]+)\s+(?:de\s+)?(20\d{2})\b/);
  if (date && months.includes(date[2])) {
    const y = Number(date[3]), m = months.indexOf(date[2])+1, d = Number(date[1]);
    const validation = new Date(Date.UTC(y,m-1,d));
    if (validation.getUTCMonth() === m-1 && validation.getUTCDate() === d) fields.date = date[3]+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  }
  // Cropped or dark badges are often missed by OCR. The gross return and the
  // cash stake independently corroborate the odds. Refuse mismatched badges,
  // non-cash/freebet tickets and returns that do not round back to exact cents.
  const badgeWords = leftLines.flatMap(line=>line.words.filter(w=>w.bbox.x0 >= imageWidth * .79).map(w=>w.text));
  const visibleOdds = [...new Set(badgeWords.map(s=>s.match(/^\D?(\d{1,3}[.,]\d{1,3})\D?$/)?.[1]).filter(Boolean).map(s=>Number(s.replace(',','.'))))];
  if (stake > 0 && gross > stake && !/\b(?:freebet|apuesta gratuita)\b/i.test(clean(raw))) {
    const ratio = Math.round(gross / stake * 1000) / 1000;
    const goodOdds = value => value > 1 && value <= 1000 && Math.round(value * stake * 100) === Math.round(gross * 100);
    const matching = visibleOdds.filter(goodOdds);
    const odds = matching.length === 1 ? matching[0] : visibleOdds.length === 0 && goodOdds(ratio) ? ratio : NaN;
    if (Number.isFinite(odds)) {
      fields.odds1 = odds;
      fields.profit1 = Math.round((gross - stake) * 100) / 100;
    }
  }
  return { kind:'Apuesta simple', format:'winamax-supercuota', fields, verified:Boolean(fields.selection1 && fields.stake1 && fields.odds1), text:raw };
}
async function prepareCaptureImage(blob, full = false, stronger = false) {
  const bitmap = await createImageBitmap(blob);
  // Phone screenshots contain status and browser bars plus a large blank page.
  // OCR the Surebet viewport at higher effective resolution when the image is portrait.
  const portrait = bitmap.height > bitmap.width * 1.35;
  // The Android image picker can deliver a cropped screenshot without
  // the browser chrome. Do not cut away the actual table in that case.
  let hasTopChrome = portrait && !full;
  if (hasTopChrome) {
    const sample=document.createElement('canvas');
    sample.width=96; sample.height=48;
    const sc=sample.getContext('2d',{willReadFrequently:true});
    sc.drawImage(bitmap,0,0,bitmap.width,Math.max(1,Math.round(bitmap.height*.065)),0,0,96,48);
    const pixels=sc.getImageData(0,0,96,48).data;
    let light=0,count=0;
    for(let y=0;y<48;y++) for(let x=6;x<90;x++){
      const i=(y*96+x)*4;
      if(pixels[i]>218&&pixels[i+1]>218&&pixels[i+2]>218)light++;
      count++;
    }
    if(light/count>.72)hasTopChrome=false;
  }
  const cropY = hasTopChrome ? Math.round(bitmap.height * 0.105) : 0;
  const cropHeight = portrait && !full ? Math.min(bitmap.height - cropY, Math.round(Math.max(bitmap.height * .36,bitmap.width*.63))) : bitmap.height;
  const scale = full ? Math.min(2.2, 2600 / Math.max(bitmap.width, cropHeight)) : Math.min(6, Math.max(2, 2200 / bitmap.width), 2600 / Math.max(bitmap.width, cropHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(cropHeight * scale);
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(bitmap, 0, cropY, bitmap.width, cropHeight, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < image.data.length; i += 4) {
    const gray = image.data[i] * 0.299 + image.data[i + 1] * 0.587 + image.data[i + 2] * 0.114;
    const contrast = Math.max(0, Math.min(255, (gray - 128) * (stronger ? 1.8 : 1.24) + 128));
    image.data[i] = image.data[i + 1] = image.data[i + 2] = contrast;
  }
  context.putImageData(image, 0, 0);
  return { canvas, originalWidth: canvas.width / scale, cropY };
}
function receiptDatedEvent(dayText, now = new Date()) {
  const part=dayText.match(/\b(?:(dom|lun|mar|mie|jue|vie|sab)\.?\s+)?(\d{1,2})\s+(ene|feb|mar|abr|may|jun|jul|ago|sep(?:t)?|oct|nov|dic)\.?(?:\s+(20\d{2}))?\s+([01]\d|2[0-3]):([0-5]\d)\b/i);
  if (!part) return null;
  const months=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const weekdays=['dom','lun','mar','mie','jue','vie','sab'];
  const month=months.indexOf(part[3].slice(0,3).toLowerCase()), day=Number(part[2]), year=Number(part[4]), current=now.getFullYear();
  const options=(year?[year]:[current-1,current,current+1]).map(y=>new Date(y,month,day,12))
    .filter(d=>d.getMonth()===month&&d.getDate()===day&&(!part[1]||d.getDay()===weekdays.indexOf(part[1].toLowerCase()))&&(year||Math.abs(d-now)<60*86400000));
  if (options.length!==1) return null;
  const date=options[0];
  return {eventDate:`${date.getFullYear()}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`,time:`${part[5]}:${part[6]}`};
}
function receiptSoccer(text,src) {
  const v=x=>Number(String(x||'').replace(',','.'))||0;
  let m, teams=[], selection='', bookmaker='', eventDate='', time='', sport='', stake=0, odds=0, gross=0;
  if (/olybet/i.test(src) && /doble\s+oportunidad/i.test(src) && /mi\s+seleccion\s*:/i.test(src)) {
    const lines=src.split(/\n/).map(x=>x.trim()).filter(Boolean);
    const market=lines.findIndex(x=>/doble\s+oportunidad/i.test(x));
    const event=lines.slice(0,market).reverse().find(x=>/\s\/\s/.test(x))?.replace(/^[^A-Za-z]+/,'').replace(/^[A-Za-z]\s{2,}(?=[A-Za-z])/,'').replace(/\s+/g,' ');
    teams=(event||'').split(/\s+\/\s+/);
    selection=src.match(/mi\s+seleccion\s*:\s*([^\n]+(?:\n(?!(?:resultado|apuesta)\b)[A-Za-z][^\n]*)?)/i)?.[1]?.trim()||'';
    const meta=lines.slice(0,market).find(x=>/futbol\s*-/i.test(x))||'';
    const dated=receiptDatedEvent(meta);
    eventDate=dated?.eventDate||'';
    time=dated?.time||meta.match(/\b([01]\d|2[0-3]):[0-5]\d\b/)?.[0]||'';
    sport='Fútbol';
    m=src.match(/apuesta\s+cuota\s+ganancia\s+potencial\s+(\d{1,6}[.,]\d{2})\s*€\s+(\d{1,3}[.,]\d{2,3})\s+(\d{1,7}[.,]\d{2})\s*€/i);
    if (!m) return null;
    [stake,odds,gross]=m.slice(1).map(v);
    bookmaker='OlyBet';
    selection=selection?`Doble oportunidad: ${selection}`:'';
  } else if (/(?:winamax|mis\s+apuestas\s+en\s+el\s+partido)/i.test(src)) {
    m=src.match(/(?:^|\n)\s*resultado\s+([^\n]*?[A-Za-z][^\n]*?)\s*[\[|:]?\s*(\d{1,3}[.,]\d{2,3})\s*(?:[\]|])?\s*\n/i);
    if (!m) return null;
    selection=m[1].replace(/[\s|[\]:()]+$/,'').trim().replace(/\s+/g,' '); odds=v(m[2]);
    const match=src.slice(0,src.indexOf(m[0])).match(/(?:^|\n)\s*([A-Za-z][A-Za-z0-9 .’'-]+?)\s+([01]\d|2[0-3]):[0-5]\d\s+([A-Za-z][A-Za-z0-9 .’'-]+?)\s*(?=\n|$)/i);
    if (!match) return null;
    const eventLine=match[0].trim();
    time=eventLine.match(/\b([01]\d|2[0-3]):[0-5]\d\b/)?.[0]||'';
    teams=eventLine.split(/\s+\d{2}:\d{2}\s+/).map(x=>x.trim());
    stake=v(src.match(/importe\s+(\d{1,6}[.,]\d{2})\s*€/i)?.[1]);
    gross=v(src.match(/ganancias?\s+potencia(?:l(?:es)?)?\s+(\d{1,7}[.,]\d{2})\s*€/i)?.[1]);
    bookmaker='Winamax';
    selection=`Resultado: ${selection}`;
  }
  if (!(bookmaker && teams.length===2 && teams.every(t=>t&&receiptTeamKey(t).length) && selection && stake>0 && odds>1 && odds<=100 && gross>0 && Math.abs(odds*stake-gross)<=.011)) return null;
  return {bookmaker,teams,selection,date:'',eventDate,time,sport,side:'',line:0,odds,stake,gross,text};
}
function receiptBonusTicket(text, src, bookmakerHint='') {
  const num = raw => Number(String(raw || '').replace(',', '.'));
  const lines=src.split(/\n/).map(x=>x.trim()).filter(Boolean);
  const original=String(text||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
  const eventTeams = line => (line||'').trim().match(/^([\p{L}][\p{L}\d .’'-]+?)\s+[-–—]\s+([\p{L}][\p{L}\d .’'-]+?)(?:\s+\d{1,3}[.,]\d{2,3})?$/u)?.slice(1) || [];
  const selectionLabel = (side, line) => `${side==='over'?'Más':'Menos'} de ${String(line).replace('.',',')} goles`;
  if ((/betfair(?:\s+exchange|\.es\/exch)/i.test(src) || bookmakerHint==='Betfair Exchange') && /\bigualada\b/i.test(src)) {
    const knownMarketIndex=lines.findIndex(x=>/mas\s*\/\s*menos\s+de\s+\d{1,2}[.,]\d\s+goles\b/i.test(x));
    const matched=lines.findIndex((x,i)=>i>knownMarketIndex&&/\bigualada\b/i.test(x)&&!/no\s+igualada|parcial/i.test(x));
    if (matched<2) return null;
    const marketIndex=knownMarketIndex>=1&&matched-knownMarketIndex<6?knownMarketIndex:matched-(/^(?:[0Oo]?1)$/.test(lines[matched-1])?2:1);
    const teams=eventTeams(original[marketIndex-1]);
    const marketLabel=lines[marketIndex]||'';
    const goalsMarket=marketLabel.match(/mas\s*\/\s*menos\s+de\s+(\d{1,2}[.,]\d)\s+goles\b/i);
    const block=lines.slice(marketIndex,matched+11).join('\n');
    const slips=[...block.matchAll(/apuestas?\s+en\s+contra\s+([^\n]+)\n[^\n]*?\bpara\s*€?\s*(\d{1,6}[.,]\d{2})\s*(?:€)?\s+con\s+riesgo\s+de\s+(\d{1,3}[.,]\d{1,3})\s*,\s*€?\s*(\d{1,6}[.,]\d{2})/gi)];
    if (slips.length!==1 || /sin\s+igualar|no\s+igualada|parcial(?:mente)?\s+igualada/i.test(block) || teams.length!==2) return null;
    const [,label,amount,price,liability]=slips[0];
    const stake=num(amount), odds=num(price), risk=num(liability);
    const goalsPick=label.trim().match(/^(mas|menos)\s+(?:de\s+)?(\d{1,2}[.,]\d)\s+goles$/i);
    if (!(stake>0 && odds>1 && odds<=1000 && risk>0 && Math.abs(stake*(odds-1)-risk)<=.011)) return null;
    if (goalsMarket && (!goalsPick || num(goalsPick[2])!==num(goalsMarket[1]))) return null;
    const line=goalsPick?num(goalsPick[2]):0;
    const side=goalsPick?(goalsPick[1].toLowerCase()==='mas'?'over':'under'):'';
    const selection=goalsPick?selectionLabel(side,line):label.trim();
    if (selection.length>90 || !/[\p{L}\d]/u.test(selection)) return null;
    return {bookmaker:'Betfair Exchange',exchangeSide:'lay',teams,selection:`En contra: ${selection}`,date:'',line,side,stake,odds,risk,text};
  }
  if (/yo\s*sports?(?:\.es)?\b/i.test(src) && /apuesta\s+se\s+ha\s+realizado/i.test(src) && /total\s+de\s+goles/i.test(src)) {
    const i=lines.findIndex(x=>/^(mas|menos)\s+de\s+\d{1,2}[.,]\d\b/i.test(x));
    const pick=lines[i]?.match(/^(mas|menos)\s+de\s+(\d{1,2}[.,]\d)\b/i);
    const teams=eventTeams(original[i-1]);
    const slip=src.match(/cuotas\s+totales\s*:[\s\S]{0,135}?(\d{1,3}[.,]\d{2,3})\s+(\d{1,6}[.,]\d{2})\s*€\s+(\d{1,7}[.,]\d{2})\s*€/i);
    if (!pick || teams.length!==2 || !slip) return null;
    const [odds,stake,gross]=slip.slice(1).map(num);
    const printedOdds=lines[i-1].match(/\s+(\d{1,3}[.,]\d{2,3})$/)?.[1];
    if (!(stake>0 && odds>1 && odds<=1000 && gross>0 && Math.abs(stake*odds-gross)<=.011) || (printedOdds && num(printedOdds)!==odds)) return null;
    const line=num(pick[2]), side=pick[1].toLowerCase()==='mas'?'over':'under';
    const date=receiptDatedEvent(src.slice(src.search(/apuesta\s+se\s+ha\s+realizado/i),src.search(/apuesta\s+se\s+ha\s+realizado/i)+125).replace(/(20\d{2})\s*,/g,'$1'))?.eventDate||'';
    return {bookmaker:'YoSports',teams,selection:selectionLabel(side,line),date,line,side,odds,stake,gross,text};
  }
  return null;
}
function buildBonusReceiptDraft(tickets) {
  const lay=tickets.find(t=>t.bookmaker==='Betfair Exchange' && t.exchangeSide==='lay');
  const back=tickets.find(t=>t.bookmaker!=='Betfair Exchange');
  if (tickets.length!==2 || !back || !lay || !receiptSameEvent(back,lay) || !back.side || !back.line ||
      back.side!==lay.side || back.line!==lay.line || !back.selection.endsWith('goles')) {
    throw new Error('Los resguardos deben mostrar el mismo partido y la misma selección de goles: a favor en la casa del bono y en contra en Betfair Exchange.');
  }
  const fields={event:back.teams.join(' – '),eventAt:'',sport:'Fútbol',bookmaker1:back.bookmaker,bookmaker2:lay.bookmaker,
    selection1:back.selection,selection2:lay.selection,odds1:back.odds,odds2:lay.odds,stake1:back.stake,stake2:lay.stake,exchangeSide2:'lay'};
  if (back.date) fields.date=back.date;
  return {fields,tickets:[back,lay],hint:'Resguardos leídos. Confirma la hora del partido y la comisión de Betfair (no aparecen en los resguardos). Si conoces el importe del bono, añádelo antes de guardar.'};
}
function receiptParse(text, bookmakerHint = '') {
  const cleanOCR = x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u00a0/g,' ');
  const src=cleanOCR(text);
  const bonusTicket=receiptBonusTicket(text,src,bookmakerHint);
  if (bonusTicket) return bonusTicket;
  const soccer=receiptSoccer(text,src);
  if (soccer) return soccer;
  const number=x=>Number(String(x||'').replace(',','.')) || 0;
  let m=src.match(/(?:mas|menos)\s*\/\s*(?:mas|menos)\s+de\s+(\d{2,3}[.,]\d+)\s+puntos[^\n]*\n[\s\n]*(m[aá]s|menos)\s+de\s*\(?\s*(\d{1,2}[.,]\d{2,3})/i);
  const po=Boolean(m && /detalle de la hoja de apuesta/i.test(src)), win=src.match(/total\s+de\s+puntos[\s:]+(mas|menos)\s+de\s+(\d{2,3}[.,]\d+)\s*[\s|:\[\]]*(\d{1,2}[.,]\d{2,3})/i);
  if (!po && !win) return null;
  let teams=[];
  if (po) {
    const header=src.slice(0,src.indexOf(m[0])).split('\n').map(l=>l.trim()).filter(l=>/^[\p{L}][\p{L}\d.'’ -]+$/u.test(l)&&l.split(' ').length>1);
    teams=header.slice(-2);
  } else {
    const before=src.slice(0,src.indexOf(win[0]));
    teams=[...before.matchAll(/([A-Za-z][A-Za-z. '’-]*?)\s*\(F\)/gi)].map(x=>x[1].trim());
  }
  const time=po?'':src.slice(0,src.indexOf(win[0])).match(/\b([01]\d|2[0-3]):[0-5]\d\b/)?.[0]||'';
  const date=po?src.match(/\b(\d{2})\/(\d{2})\/(20\d{2})\s+\d{2}:\d{2}:\d{2}\b/):null;
  const amount=po?src.match(/apuesta(?:\s+tota(?:l|i)?)?\s+(\d{1,5}[.,]\d{2})\s*€/i):src.match(/importe\s+(\d{1,5}[.,]\d{2})\s*€/i);
  const payout=src.match(/ganancias?\s+potencia(?:l(?:es)?)?\s+(\d{1,6}[.,]\d{2})\s*€/i);
  const direction=po?m[2]:win[1], line=number(po?m[1]:win[2]), odds=number(po?m[3]:win[3]), stake=number(amount?.[1]), gross=number(payout?.[1]);
  // Use the market leg odds, never a separate, rounded aggregate labeled "Cuota".
  if (!(odds>1 && odds<=100 && stake>0 && line>0)) return null;
  if (gross && Math.abs(odds*stake-gross)>.011) return null;
  return {bookmaker:po?'PokerStars':'Winamax', teams, date:date?`${date[3]}-${date[2]}-${date[1]}`:'', time, line,
    side:/menos/i.test(direction)?'under':'over', odds, stake, gross, text};
}
function receiptTeamKey(name) {
  return String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>=4&&!['volley','femenina','femenino','women','istanbul'].includes(w));
}
function receiptSameEvent(a,b) {
  if (a.teams.length!==2 || b.teams.length!==2) return false;
  const match=(x,y)=>receiptTeamKey(x).some(k=>receiptTeamKey(y).includes(k));
  return match(a.teams[0],b.teams[0])&&match(a.teams[1],b.teams[1]) || match(a.teams[0],b.teams[1])&&match(a.teams[1],b.teams[0]);
}
function receiptSoccerOutcomes(ticket, teams) {
  if (!ticket.selection || teams.length!==2) return null;
  const type=ticket.selection.match(/^(Resultado|Doble oportunidad):\s*(.+)$/i);
  if (!type) return null;
  const labels=type[2].split(/\s+o\s+/i);
  if (labels.length!==(/^resultado$/i.test(type[1])?1:2)) return null;
  const outcomes=labels.map(label=>{
    if (/^empate$/i.test(label.trim())) return 'draw';
    const keys=receiptTeamKey(label), matches=teams.map((team,i)=>receiptTeamKey(team).some(key=>keys.includes(key))?String(i):null).filter(Boolean);
    return matches.length===1 ? matches[0] : null;
  });
  return outcomes.every(Boolean)&&new Set(outcomes).size===labels.length?outcomes:null;
}
function buildReceiptDraft(tickets) {
  const [first,second]=tickets;
  const fields={eventAt:''};
  if (second && (!receiptSameEvent(first,second) || first.bookmaker===second.bookmaker)) throw new Error('Las capturas no identifican el mismo encuentro en dos casas distintas. Comprueba los dos resguardos.');
  const dates=[...new Set(tickets.map(t=>t.date).filter(Boolean))];
  const times=[...new Set(tickets.map(t=>t.time).filter(Boolean))];
  const date=dates.length===1?dates[0]:'';
  const time=times.length===1?times[0]:'';
  const official=tickets.find(t=>t.eventDate && t.teams.length===2);
  const eventDates=[...new Set(tickets.map(t=>t.eventDate).filter(Boolean))];
  if (second && (eventDates.length>1 || times.length>1)) throw new Error('Las capturas muestran fechas u horas de inicio distintas. Comprueba los resguardos.');
  const eventTicket=official||first;
  if (eventTicket.teams.length===2) fields.event=eventTicket.teams.join(' – ');
  if (official?.sport) fields.sport=official.sport;
  if (date) fields.date=date;
  if (eventDates[0] && time) fields.eventAt=`${eventDates[0]}T${time}`;
  else if (second && date && time) fields.eventAt=`${date}T${time}`;
  tickets.forEach((ticket,index)=>{
    const i=index+1;
    fields['bookmaker'+i]=ticket.bookmaker;
    fields['selection'+i]=ticket.selection || `${ticket.side==='under'?'Menos':'Más'} de ${String(ticket.line).replace('.',',')} puntos`;
    fields['odds'+i]=ticket.odds; fields['stake'+i]=ticket.stake;
  });
  const upper=tickets.find(t=>t.side==='over'), lower=tickets.find(t=>t.side==='under');
  let warning='';
  if (second && (first.selection || second.selection)) {
    const a=receiptSoccerOutcomes(first,eventTicket.teams), b=receiptSoccerOutcomes(second,eventTicket.teams);
    if (!a || !b) warning='No se ha podido validar que las selecciones cubran los tres resultados (local, empate y visitante). Revísalas antes de guardar.';
    else if (new Set([...a,...b]).size!==3) warning='Estas selecciones no cubren todos los resultados. Hay al menos un resultado en el que perderían las dos.';
    else if (a.some(outcome=>b.includes(outcome))) warning='Estas selecciones se solapan: hay al menos un resultado en el que podrían ganar las dos.';
  }
  if (second && upper && lower) {
    const from=Math.floor(upper.line)+1, through=Math.ceil(lower.line)-1;
    if (from<=through) warning=`Pueden ganar las dos si el total es ${from===through?from:`de ${from} a ${through}`} puntos. Al liquidar puedes marcar ambos resultados como ganados.`;
    else if (upper.line>lower.line) warning='Los límites dejan un posible tramo sin cobertura. Revisa las selecciones antes de guardar.';
  }
  if (second && first.side && first.side===second.side) warning='Las dos capturas están en el mismo sentido. Revísalas: no son selecciones opuestas.';
  return {fields, warning, proposedDate:Boolean(fields.eventAt && !eventDates[0]), eventDateFromReceipt:Boolean(fields.eventAt && eventDates[0])};
}
function buildSimpleLayDraft(tickets, explicit) {
  const hasLay=tickets.some(t=>t?.exchangeSide==='lay');
  if (!explicit && !hasLay) return null;
  if (tickets.length!==2) throw new Error('Para esta surebet sube dos capturas: la apuesta a favor y la cobertura en contra.');
  const lays=tickets.filter(t=>t?.exchangeSide==='lay');
  if (lays.length>1) throw new Error('Estas dos capturas son de apuestas en contra. Sube un resguardo a favor y otro en contra.');
  const lay=lays[0];
  const layIndex=lay?tickets.indexOf(lay):1;
  const back=tickets[1-layIndex];
  if (!lay && tickets[layIndex]) throw new Error('La segunda captura se ha leído como una apuesta a favor. Revisa el orden o desmarca la cobertura en contra.');
  if (back?.bookmaker==='Betfair Exchange') throw new Error('No se han podido separar las dos apuestas de Exchange. Comprueba los resguardos.');
  if (lay && back) {
    if (!receiptSameEvent(back,lay) || back.eventDate && lay.eventDate && back.eventDate!==lay.eventDate || back.time && lay.time && back.time!==lay.time)
      throw new Error('Los resguardos no coinciden en el encuentro o en su inicio. Compruébalos antes de registrarlos.');
    if (lay.side && back.side && /\bgoles$/i.test(back.selection||'') && (back.side!==lay.side || back.line!==lay.line))
      throw new Error('En una cobertura lay la selección debe ser la misma en ambos resguardos: a favor en una casa y en contra en Betfair. Aquí no coinciden.');
  }
  const i=layIndex+1;
  const fields={eventAt:'',['bookmaker'+i]:'Betfair Exchange',['exchangeSide'+i]:'lay',['exchangeCommission'+i]:''};
  const reference=[back,lay].find(t=>t?.teams?.length===2);
  if (reference) fields.event=reference.teams.join(' – ');
  if (back?.eventDate && back.time) fields.eventAt=`${back.eventDate}T${back.time}`;
  if (back?.date) fields.date=back.date;
  if (back?.sport || lay?.side) fields.sport=back?.sport||'Fútbol';
  tickets.forEach((ticket,index)=>{
    if (!ticket) return;
    const n=index+1;
    fields['bookmaker'+n]=ticket.bookmaker;
    fields['selection'+n]=ticket.selection || `${ticket.side==='under'?'Menos':'Más'} de ${String(ticket.line).replace('.',',')} puntos`;
    fields['odds'+n]=ticket.odds; fields['stake'+n]=ticket.stake;
  });
  const partial=!lay||!back;
  const hint=(partial?'Lectura parcial: completa los campos en blanco. ':'Resguardos leídos. ')+
    'Confirma que es el mismo encuentro, mercado y selección. En Betfair, indica el importe apostado (no la responsabilidad) y comprueba la comisión.';
  return {fields,hint,tickets:tickets.map((ticket,index)=>ticket?{...ticket,selection:fields['selection'+(index+1)]}:null)};
}
async function readReceiptFile(file, worker) {
  const {canvas}=await prepareCaptureImage(file,true);
  const versions=[];
  for (const mode of ['6','11']) {
    await worker.setParameters({tessedit_pageseg_mode:mode,preserve_interword_spaces:'1',user_defined_dpi:'220'});
    const {data}=await worker.recognize(canvas);
    versions.push(String(data.text||''));
  }
  if (!versions.some(text=>receiptParse(text)) && versions.some(text=>/betfair(?:\s+exchange|\.es)/i.test(text))) {
    // The light pink selection on Exchange disappears in regular grayscale.
    const bitmap=await createImageBitmap(file);
    try {
      const auxiliary=document.createElement('canvas');
      const scale=Math.min(2,2600/Math.max(bitmap.width,bitmap.height));
      auxiliary.width=Math.round(bitmap.width*scale); auxiliary.height=Math.round(bitmap.height*scale);
      const ctx=auxiliary.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(bitmap,0,0,auxiliary.width,auxiliary.height);
      const pixels=ctx.getImageData(0,0,auxiliary.width,auxiliary.height);
      for (let i=0;i<pixels.data.length;i+=4) {
        const c=pixels.data[i+1]<220?0:255;
        pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=c;
      }
      ctx.putImageData(pixels,0,0);
      await worker.setParameters({tessedit_pageseg_mode:'6'});
      const {data}=await worker.recognize(auxiliary);
      const parsed=receiptParse(String(data.text||''),'Betfair Exchange');
      if (parsed?.exchangeSide==='lay') return {...parsed,text:[...versions,data.text].join('\n\n')};
    } finally { bitmap.close?.(); }
  }
  const combined=versions.map((text,i)=>{
    const parsed=receiptParse(text);
    if (!parsed) return null;
    const other=receiptParse(versions[1-i]);
    const raw=versions[1-i];
    if (other?.bookmaker===parsed.bookmaker && other.odds===parsed.odds && other.stake===parsed.stake && other.side===parsed.side && other.line===parsed.line) {
      if (!parsed.time) parsed.time=other.time;
      if (!parsed.date) parsed.date=other.date;
      if (!parsed.eventDate) parsed.eventDate=other.eventDate;
      if (parsed.teams.length!==2) parsed.teams=other.teams;
    }
    // Winamax's sparse mode can read the start time but separate the odds into
    // another region. Trust the extra time only when both team labels also occur.
    if (parsed.bookmaker==='Winamax' && !parsed.time && parsed.teams.length===2 &&
        parsed.teams.every(t=>raw.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(t.toLowerCase()))) {
      parsed.time=raw.match(/\b([01]\d|2[0-3]):[0-5]\d\b/)?.[0]||'';
    }
    parsed.text=versions.join('\n\n');
    return parsed;
  }).filter(Boolean);
  return combined.sort((a,b)=>((b.teams.length-a.teams.length)*10 + Number(Boolean(b.date||b.time))-Number(Boolean(a.date||a.time))))[0]||null;
}
function freebetCalculatorHint(extracted) {
  return '«Apuesta Gratuita» detectada: la freebet se usó en la apuesta a favor. ' +
    (extracted.verified ? 'Importes y cuotas comprobados con la calculadora. ' : 'No he podido contrastar todos los importes; completa los campos en blanco. ') +
    'Confirma las casas y completa el evento, sus selecciones y la fecha. La captura es una simulación, no un resguardo.';
}
function setupReceiptCapture() {
  const upload=$('#upload-zone');
  if (!upload || $('#receipt-import')) return;
  const panel=document.createElement('form');
  panel.className='panel'; panel.id='receipt-import';
  panel.style.cssText='padding:16px;margin-bottom:16px;display:grid;gap:12px';
  panel.innerHTML=`<div><h2>Registrar desde capturas</h2><p>Elige el tipo primero. Revisarás los datos antes de guardar.</p></div>
    <label>Tipo de apuesta<select name="kind" required><option value="">Elige el tipo</option><option value="Surebet">Surebet simple</option><option value="${MIXED_FREEBET}">${MIXED_FREEBET}</option><option value="Apuesta simple">Apuesta simple</option><option value="${QUALIFYING_BONUS}">${QUALIFYING_BONUS}</option></select></label>
    <label data-receipt-source hidden>Formato<select name="format" disabled><option value="individual">Resguardos de cada casa</option><option value="combined">Una captura conjunta de la calculadora</option></select></label>
    <label data-receipt-lay style="display:flex;align-items:center;gap:8px" hidden><input name="useLay" type="checkbox" style="width:auto;min-width:16px" disabled> Una apuesta es en contra (lay) en Betfair Exchange</label>
    <small data-receipt-lay-help hidden>Sube primero la apuesta a favor y después la apuesta en contra. La cuota y el importe se revisan antes de guardar.</small>
    <div data-receipt-files hidden><div class="form-row"><label>Primera captura<input name="first" type="file" accept="image/png,image/jpeg,image/webp" disabled></label><label data-receipt-second>Segunda captura<input name="second" type="file" accept="image/png,image/jpeg,image/webp" disabled></label></div></div>
    <p data-receipt-status role="status" aria-live="polite"></p><button class="primary-button" type="submit" disabled>Leer y revisar capturas</button>`;
  upload.before(panel);
  const e=panel.elements, source=panel.querySelector('[data-receipt-source]'), fileBox=panel.querySelector('[data-receipt-files]'), second=panel.querySelector('[data-receipt-second]'), status=panel.querySelector('[data-receipt-status]'), button=panel.querySelector('button');
  const update=()=>{
    const chosen=Boolean(e.kind.value);
    const pair=twoLegKind(e.kind.value);
    const two=pair && e.format.value!=='combined';
    source.hidden=!pair; source.style.display=pair?'':'none'; e.format.disabled=!pair;
    const simple=e.kind.value==='Surebet';
    const layLabel=panel.querySelector('[data-receipt-lay]'), layHelp=panel.querySelector('[data-receipt-lay-help]');
    layLabel.hidden=!simple; layLabel.style.display=simple?'flex':'none'; e.useLay.disabled=!simple;
    layHelp.hidden=!(simple && two && e.useLay.checked);
    fileBox.hidden=!chosen; second.hidden=!two; second.style.display=two?'':'none';
    e.first.disabled=!chosen; e.first.required=chosen; e.second.disabled=!two; e.second.required=two;
    button.disabled=!chosen;
  };
  panel.addEventListener('change',event=>{
    if(event.target===e.kind) e.format.value=e.kind.value==='Surebet'?'combined':'individual';
    update();
  }); update();
  panel.addEventListener('submit',async event=>{
    event.preventDefault();
    if (captureReadInProgress) {status.textContent='Ya hay una captura en lectura.';return;}
    let kind=e.kind.value;
    const combined=twoLegKind(kind)&&e.format.value==='combined';
    const explicitLay=kind==='Surebet'&&e.useLay.checked;
    const raw=[e.first.files[0], e.second.disabled?null:e.second.files[0]].filter(Boolean);
    const expected=twoLegKind(kind)&&!combined?2:1;
    if (raw.length!==expected || raw.some(file=>!['image/png','image/jpeg','image/webp'].includes(file.type))) {status.textContent='Selecciona las capturas JPG, PNG o WEBP que pide el formulario.';return;}
    captureReadInProgress=true; button.disabled=true; e.kind.disabled=true; e.format.disabled=true; e.useLay.disabled=true; e.first.disabled=true; e.second.disabled=true;
    status.textContent='Leyendo capturas…';
    let worker;
    try {
      const hashes=await Promise.all(raw.map(async file=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('')));
      if (new Set(hashes).size!==hashes.length) throw new Error('Las dos capturas son el mismo archivo.');
      if (bets.some(bet=>hashes.some(h=>bet.captureFingerprints?.includes(h)))) throw new Error('Una de estas capturas ya está vinculada a otra apuesta.');
      let draft, hint, text, receiptTickets, calculatorFreebet=false;
      if (combined) {
        const extracted=kind===QUALIFYING_BONUS ? await readBonusCalculator(raw[0]) : await readCapture({blob:raw[0]},explicitLay);
        calculatorFreebet=extracted.kind===MIXED_FREEBET && extracted.format==='vilibets-calculator';
        if (calculatorFreebet) {kind=MIXED_FREEBET; e.kind.value=kind;}
        if (kind==='Surebet' && extracted.format==='surebet-layout-lay') {
          draft=extracted.fields; text=extracted.text; hint=surebetLayoutLayHint(extracted);
        } else if (explicitLay && !calculatorFreebet) {
          if (extracted.kind===QUALIFYING_BONUS && Number(extracted.fields?.backCommission)>0)
            throw new Error('La calculadora muestra comisión en la apuesta a favor. Usa los dos resguardos y revisa ese importe antes de registrar.');
          const safe=extracted.kind===QUALIFYING_BONUS?extracted.fields:{event:extracted.fields?.event,sport:extracted.fields?.sport,eventAt:extracted.fields?.eventAt};
          draft={...safe,eventAt:safe?.eventAt||'',bookmaker2:'Betfair Exchange',exchangeSide2:'lay'};
          if (extracted.kind!==QUALIFYING_BONUS) draft.exchangeCommission2='';
          text=extracted.text;
          hint=extracted.kind===QUALIFYING_BONUS && extracted.verified
            ? 'Apuesta a favor y cobertura lay leídas. Confirma la casa, el encuentro, las selecciones y la comisión antes de guardar.'
            : 'No he podido contrastar las dos apuestas de la calculadora. Completa los datos en blanco; para Betfair usa el importe apostado, no la responsabilidad.';
        } else {
        if (extracted.kind===QUALIFYING_BONUS && kind!==QUALIFYING_BONUS) throw new Error('La imagen corresponde a una apuesta para obtener un bono. Selecciona ese tipo.');
        if (kind===QUALIFYING_BONUS && extracted.kind!==QUALIFYING_BONUS) throw new Error('No he reconocido la calculadora de bono. Puedes usar el importador clásico para revisarla a mano.');
        if (!extracted.fields?.bookmaker2 && kind!==QUALIFYING_BONUS && kind!=='Surebet') throw new Error('La captura no identifica dos apuestas. Usa dos resguardos o el importador clásico.');
        draft={...extracted.fields,eventAt:extracted.fields?.eventAt||''}; text=extracted.text;
        const missing=['event','bookmaker1','bookmaker2','selection1','selection2','odds1','odds2','stake1','stake2'].filter(k=>!draft[k]);
        hint=calculatorFreebet ? freebetCalculatorHint(extracted) : kind===QUALIFYING_BONUS
          ? (extracted.verified ? 'Importes contrastados con la calculadora. Usa el importe lay, no la responsabilidad. Completa la casa del bono, el evento, las selecciones y la fecha.' : 'No he podido contrastar los importes de la calculadora. Completa los datos en blanco desde la imagen y revisa antes de guardar.')
          : (missing.length ? 'Lectura parcial: '+missing.length+' campos no confirmados. Usa la captura original sin reducir si puedes; los datos que faltan se pueden completar aquí.' : 'Captura conjunta leída. Cuotas e importes contrastados. Revisa las selecciones.')+(draft.eventAt ? '' : ' Falta la hora de inicio: introdúcela antes de guardar.');
        }
      } else {
        const tesseract=await loadTesseract();
        worker=await tesseract.createWorker('spa+eng',1);
        const tickets=[];
        for (const file of raw) tickets.push(await readReceiptFile(file,worker));
        const layDraft=kind==='Surebet'?buildSimpleLayDraft(tickets,explicitLay):null;
        if (layDraft) {
          draft=layDraft.fields; text=tickets.map(t=>t?.text||'').join('\n\n');
          receiptTickets=layDraft.tickets; hint=layDraft.hint;
        } else if (tickets.some(t=>!t)) {
          if (raw.length!==1) throw new Error('No he podido contrastar ambos resguardos. Sube capturas completas y legibles; puedes seguir usando el importador clásico para registrar a mano.');
          const legacy=await readCapture({blob:raw[0]});
          const fields=legacy.fields||{};
          if (fields.bookmaker2 || legacy.kind===QUALIFYING_BONUS) throw new Error('La captura corresponde a una apuesta doble. Selecciona ese tipo.');
          draft={...fields,eventAt:fields.eventAt||''}; text=legacy.text;
          hint='Lectura parcial. Revisa los datos y completa el evento y los campos en blanco.';
        } else {
          if (kind===QUALIFYING_BONUS) {
            const result=buildBonusReceiptDraft(tickets);
            draft=result.fields; text=tickets.map(t=>t.text).join('\n\n');
            receiptTickets=result.tickets; hint=result.hint;
          } else {
          if (tickets.some(t=>t.exchangeSide==='lay')) throw new Error('Para importar esta cobertura en contra elige «Surebet simple» o «Apuesta para obtener un bono», según cómo se hizo.');
          const result=buildReceiptDraft(tickets);
          draft=result.fields; text=tickets.map(t=>t.text).join('\n\n');
          receiptTickets=tickets.map((ticket,index)=>({...ticket,selection:draft['selection'+(index+1)]}));
          hint=[result.warning,result.eventDateFromReceipt?'Inicio del evento leído del resguardo. La fecha de registro es independiente: revísala antes de guardar.':result.proposedDate?'La fecha del evento está propuesta con el día del resguardo y la hora del otro. Confírmala.':'Confirma por separado el día de registro y el inicio del evento.','Comprueba los datos antes de guardar.'].filter(Boolean).join(' ');
          }
        }
      }
      const savedFiles=await captureRequest('readonly',store=>store.getAll());
      const ids=[];
      for (const [index,file] of raw.entries()) {
        const prior=savedFiles.find(item=>item.fingerprint===hashes[index]);
        const id=prior?.id||crypto.randomUUID();
        if (!prior) await captureRequest('readwrite',store=>store.add({id,name:file.name,type:file.type,blob:file,fingerprint:hashes[index],createdAt:new Date().toISOString()}));
        ids.push(id);
      }
      pendingCaptureId=ids[0]; pendingCaptureName=raw.map(f=>f.name).join(' y ');
      pendingCaptureOcrText=text;
      pendingReceiptBatch={ids,hashes,tickets:receiptTickets};
      openModal(draft,kind);
      if (kind===MIXED_FREEBET && !calculatorFreebet) {
        const form=$('#bet-form');
        form.elements.freebetLeg.selectedIndex=-1;
        updateFreebetInputs(form); refreshBetProfit(form);
        hint+=' Indica en qué casa usaste la freebet y si devuelve el importe del bono.';
      }
      $('#capture-link-hint').textContent=hint;
      status.textContent='Listas para revisar. No se ha guardado ninguna apuesta.';
      await renderCaptures();
    } catch (error) {
      status.textContent=error.message||'No se pudieron leer las capturas.';
    } finally {
      if (worker) await worker.terminate().catch(()=>{});
      captureReadInProgress=false; e.kind.disabled=false; update();
    }
  });
}
function parseQualifyingCapture(rawText, allowMobile = false, groupedText = '', forceFreebet = false, forceBonus = false) {
  const cleanText = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2212\u2013]/g, '-').replace(/comisi[06]n/g,'comision');
  const clean = cleanText(rawText), grouped = cleanText(groupedText);
  const mobile = allowMobile && /vilibets/i.test(clean) && /\bnormal\b/.test(clean) && /\bsimple\b/.test(clean) &&
    /cuotas?\s*a\s*favor/.test(clean) && /cuotas?\s*en\s*contra/.test(clean) && /cantidad\s*a\s*apostar/.test(clean);
  if (!(mobile || /calculadora\s*normal/.test(clean) || (/resultados\s*de\s*la\s*operacion/.test(clean) && /cuotas?\s*a\s*favor/.test(clean) && /cuotas?\s*en\s*contra/.test(clean)))) return null;
  const isFreebet = !forceBonus && (forceFreebet || /(?:apuesta\s*gratuita|\bfree\s*bet\b)/.test(clean+'\n'+grouped));
  const kind = isFreebet ? MIXED_FREEBET : QUALIFYING_BONUS;
  const fields = { eventAt:'', bookmaker2:'Betfair Exchange', exchangeSide2:'lay', exchangeCommission2:'', backCommission:'',
    ...(isFreebet ? {freebetLeg:'1', freebetReturn:''} : {}) };
  const blank = {kind,fields,verified:false,format:'vilibets-calculator'};
  const read = label => {
    const re = new RegExp(label.source + String.raw`[ \t]*[:=]?[ \t]*[.(]?[ \t]*([0-9]{1,6}(?:[.,:/][0-9]{1,3})?)(?:[o)](?=\s|%))?(?![0-9.,:/])`);
    for (const source of [grouped, clean, clean.replace(/\n+/g,' ')]) {
      const m = source.match(re);
      if (m) return Number(m[1].replace(/[,:/]/,'.'));
    }
    return NaN;
  };
  const stake1 = read(/cantidad\s+(?:de\s+)?apuesta\b/);
  const odds1 = read(/cuotas?\s*a\s*favor\b/);
  const backCommission = read(/comisi[o0]n\s*a\s*favor\b/);
  const odds2 = read(/cuotas?\s*en\s*contra\b/);
  const stake2 = read(/cantidad\s*a\s*apostar\b/);
  const exchangeCommission2 = read(/comisi[o0]n\s*en\s*contra\b/);
  const liability = read(/riesgo\b/);
  const readRows = source => {
    const rows = source.slice(Math.max(0,source.search(/resultados\s*de\s*la\s*operacion/))).match(/si\s+(?:la\s+)?casa\s+de\s+apuestas[\s\S]+/);
    return rows ? [...rows[0].matchAll(/([+-]?\s*\d{1,6}(?:[.,]\d{2})?)\s*€/g)].map(m=>{
      const digits=m[1].replace(/\s/g,'').replace(',','.');
      // A missed separator can be restored only when the outcome table and all input checks agree.
      return Number(digits) / (!digits.includes('.') && /[+-]\d{3,}/.test(digits) ? 100 : 1);
    }) : [];
  };
  const variants = [readRows(grouped),readRows(clean)].filter(values=>values.length===6);
  const valid=stake1>0 && stake2>0 && odds1>1 && odds1<=1000 && odds2>1 && odds2<=1000 &&
    backCommission>=0 && backCommission<=100 && exchangeCommission2>=0 && exchangeCommission2<=100 && liability>0;
  if (mobile && !isFreebet && !variants.length && !/resultados\s*de\s*la\s*operacion/.test(clean) &&
      valid && Math.abs(stake2*(odds2-1)-liability)<=.005001) {
    return {...blank,fields:{...fields,stake1,odds1,backCommission,odds2,exchangeCommission2,stake2},verified:true};
  }
  if (!valid || !variants.length) return blank;
  const possible = (n, odds = false) => {
    const value = String(n);
    return [...new Set([n, /^\d{2,}\./.test(value) ? Number(value.slice(1)) : n, odds && /^\d{3,5}$/.test(value) ? n/100 : n])];
  };
  const supported = new Map();
  const equalCent = (x,y) => Math.abs(x-y) <= .005001;
  for (const back of possible(odds1,true)) for (const layOdds of possible(odds2,true)) for (const layStake of possible(stake2)) {
    if (!(back > 1 && layOdds > 1 && layStake > 0)) continue;
    const backProfit = stake1 * (back - 1) * (1 - backCommission / 100);
    const layProfit = layStake * (1 - exchangeCommission2 / 100);
    const layRisk = layStake * (layOdds - 1);
    const backLoss = isFreebet ? 0 : -stake1;
    for (const returnCash of isFreebet ? [false,true] : [false]) {
      const backWin = backProfit + (returnCash ? stake1 : 0);
      if (variants.some(values=>[ [layRisk,liability], [backWin,values[0]], [-layRisk,values[1]], [backWin-layRisk,values[2]], [backLoss,values[3]], [layProfit,values[4]], [layProfit+backLoss,values[5]] ].every(([x,y])=>equalCent(x,y)))) {
        supported.set([back,layOdds,layStake,returnCash].join('/'),{odds1:back,odds2:layOdds,stake2:layStake,...(isFreebet ? {freebetReturn:returnCash?'cash':'no'} : {})});
      }
    }
  }
  if (supported.size !== 1) return blank;
  return {...blank,fields:{...fields,stake1,backCommission,odds2,exchangeCommission2,...supported.values().next().value},verified:true};
}
async function readBonusCalculator(file) {
  const empty={kind:QUALIFYING_BONUS,fields:{eventAt:'',bookmaker2:'Betfair Exchange',exchangeSide2:'lay',exchangeCommission2:'',backCommission:''},verified:false,format:'vilibets-calculator'};
  let worker, ended=false, timer, passes=[];
  const read=async()=>{
    const api=await loadTesseract();
    if (ended) return empty;
    worker=await api.createWorker('spa+eng',1);
    if (ended) { void worker.terminate().catch(()=>{}); return empty; }
    const {canvas}=await prepareCaptureImage(file,true);
    for(const mode of ['6','11']) {
      if (ended) break;
      showCaptureToast(mode==='6'?'Leyendo importes de la calculadora…':'Contrastando los importes de la calculadora…');
      await worker.setParameters({tessedit_pageseg_mode:mode,preserve_interword_spaces:'1',user_defined_dpi:'220'});
      const {data}=await worker.recognize(canvas);
      if (ended) break;
      const raw=String(data.text||'');
      const grouped=groupOcrLines(data.words||[]).map(line=>line.text).join('\n');
      passes.push({raw,grouped});
      for (const one of passes) for (const two of passes) {
        const candidate=parseQualifyingCapture(two.raw,true,one.grouped+'\n'+one.raw+'\n'+two.grouped,false,true);
        if (candidate?.verified) return {...candidate,text:passes.map(p=>p.raw).join('\n\n')};
      }
    }
    return {...empty,text:passes.map(p=>p.raw).join('\n\n')};
  };
  try {
    return await Promise.race([read(),new Promise(resolve=>{timer=setTimeout(()=>resolve({...empty,text:passes.map(p=>p.raw).join('\n\n')}),20000)})]);
  } catch {
    return {...empty,text:passes.map(p=>p.raw).join('\n\n')};
  } finally {
    ended=true; clearTimeout(timer);
    if (worker) void worker.terminate().catch(()=>{});
  }
}
async function readCapture(file, qualifyingMobile = false) {
  const tesseract = await loadTesseract();
  let worker;
  try {
    const { canvas, originalWidth, cropY } = await prepareCaptureImage(file.blob, qualifyingMobile);
    worker = await tesseract.createWorker('spa+eng', 1, { logger: message => {
      if (message.status === 'recognizing text' && Number.isFinite(message.progress)) showCaptureToast(`Mejorando lectura · ${Math.round(message.progress * 100)}%`);
      else if (message.status === 'loading language traineddata') showCaptureToast('Preparando lectura de texto…');
    } });
    await worker.setParameters({ preserve_interword_spaces: '1', user_defined_dpi: '220' });
    const results = [];
    let qualifying = null, winamax = null, surebetLay = null;
    const calculatorPasses = [];
    for (const [mode, stronger] of qualifyingMobile ? [['6',false],['11',false]] : [['11',false],['6',false],['6',true]]) {
      // Third pass only when important entry fields remain unreadable.
      if (stronger && (qualifying || winamax || surebetLay?.verified || !surebetLay && results.some(({parsed})=>parsed.legCount===2 && ['event','bookmaker1','bookmaker2','selection1','selection2','odds1','odds2','stake1','stake2'].every(k=>parsed.fields[k])))) break;
      const input=stronger ? (await prepareCaptureImage(file.blob,qualifyingMobile,true)).canvas : canvas;
      await worker.setParameters({ tessedit_pageseg_mode: mode });
      const result = await worker.recognize(input);
      const words = (result.data.words || []).map(({text,bbox})=>({text,bbox}));
      const ticket = parseWinamaxSupercuota(words,result.data.text,canvas.width);
      if (ticket?.verified && ticket.fields.date) return ticket;
      if (ticket && (!winamax || Object.keys(ticket.fields).length > Object.keys(winamax.fields).length)) winamax = ticket;
      const raw = String(result.data.text || '');
      const grouped = groupOcrLines(words).map(line=>line.text).join('\n');
      calculatorPasses.push({raw,grouped});
      const candidate = parseQualifyingCapture(raw,qualifyingMobile,grouped);
      if (candidate?.verified && candidate.kind===MIXED_FREEBET) return {...candidate,text:raw};
      if (candidate && (!qualifying || candidate.kind===MIXED_FREEBET && qualifying.kind!==MIXED_FREEBET ||
          candidate.kind===qualifying.kind && candidate.verified && !qualifying.verified)) qualifying = {...candidate,text:raw};
      const parsed = parseCaptureBet(words, result.data.text, input.width);
      const layoutLay=parseSurebetLayoutLay(parsed);
      if (layoutLay?.verified && layoutLay.fields.eventAt) return layoutLay;
      if (layoutLay && (!surebetLay || layoutLay.verified&&!surebetLay.verified || layoutLay.verified===surebetLay.verified && Object.values(layoutLay.fields).filter(Boolean).length>Object.values(surebetLay.fields).filter(Boolean).length)) surebetLay=layoutLay;
      const text = String(result.data.text || '');
      const score = (parsed.legCount <= 2 ? parsed.legCount * 50 : 0) + [1,2].filter(i => parsed.fields[`odds${i}`]).length * 100 + (parsed.fields.event ? 25 : 0) + (parsed.fields.eventAt ? 12 : 0) +
        (parsed.fields.bookmaker1 ? 12 : 0) + (parsed.fields.bookmaker2 ? 12 : 0) +
        (parsed.fields.stake1 ? 6 : 0) + (parsed.fields.stake2 ? 6 : 0) +
        Math.min(20, Math.round(Number(result.data.confidence || 0) / 5)) +
        (/\\b(?:apuesta|cuota|beneficio)\\b/i.test(text) ? 3 : 0);
      results.push({ parsed, score });
      const checked = (mode === '6' || !parsed.legRows.some(leg=>/^H[12]\s*\(/i.test(leg.selection))) && parsed.legCount === 2 && ['event','eventAt','bookmaker1','bookmaker2','selection1','selection2','odds1','odds2','stake1','stake2'].every(key => parsed.fields[key]);
      const wideMarket = !qualifying && !winamax && !surebetLay && recoverWideSurebetMarket(results,canvas.width,canvas.height);
      if (wideMarket) return wideMarket;
      if (checked && !qualifying && !winamax && !surebetLay) break;
    }
    if (qualifying?.kind===MIXED_FREEBET && !qualifying.verified) {
      // Sparse reading often separates a numeric input from its label. Combine
      // its physical rows with the other pass's outcome table and cross-check.
      for (const one of calculatorPasses) for (const two of calculatorPasses) {
        const candidate = parseQualifyingCapture(two.raw,qualifyingMobile,one.grouped+'\n'+two.grouped,true);
        if (candidate?.verified) return {...candidate,text:calculatorPasses.map(p=>p.raw).join('\n\n')};
      }
    }
    if (qualifying) return qualifying;
    if (!surebetLay && (winamax || results.every(({parsed})=>parsed.legCount===0) && canvas.height < canvas.width)) {
      const { canvas:fullCanvas } = await prepareCaptureImage(file.blob,true);
      await worker.setParameters({ tessedit_pageseg_mode: '6' });
      const result = await worker.recognize(fullCanvas);
      const fullTicket = parseWinamaxSupercuota(result.data.words || [],result.data.text,fullCanvas.width);
      if (fullTicket && (!winamax || Object.keys(fullTicket.fields).length > Object.keys(winamax.fields).length)) winamax = fullTicket;
    }
    if (winamax && !surebetLay) return winamax;
    const parsed = results.sort((a, b) => b.score - a.score)[0].parsed;
    const cropRead = async (x0,y0,x1,y1,{mode='7',whitelist='',invert=false,source=canvas,scale=2.5,channel=-1,threshold=0}={}) => {
      x0=Math.max(0,x0); y0=Math.max(0,y0);
      x1=Math.min(source.width,x1); y1=Math.min(source.height,y1);
      const crop=document.createElement('canvas');
      crop.width=Math.ceil((x1-x0)*scale)+24; crop.height=Math.ceil((y1-y0)*scale)+24;
      const context=crop.getContext('2d',{willReadFrequently:invert});
      context.fillStyle='#fff'; context.fillRect(0,0,crop.width,crop.height);
      context.drawImage(source,x0,y0,x1-x0,y1-y0,12,12,crop.width-24,crop.height-24);
      if(invert){
        const pixels=context.getImageData(12,12,crop.width-24,crop.height-24);
        let darkest=255, brightest=0;
        const gray=i=>channel>=0 ? pixels.data[i+channel] :
          pixels.data[i]*.299+pixels.data[i+1]*.587+pixels.data[i+2]*.114;
        for(let i=0;i<pixels.data.length;i+=4){
          const value=gray(i);
          darkest=Math.min(darkest,value); brightest=Math.max(brightest,value);
        }
        for(let i=0;i<pixels.data.length;i+=4){
          const value=255*(brightest-gray(i))/Math.max(1,brightest-darkest);
          pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=threshold ? (value>=threshold ? 255 : 0) : value;
        }
        context.putImageData(pixels,12,12);
      }
      await worker.setParameters({tessedit_pageseg_mode:mode,tessedit_char_whitelist:whitelist});
      const result=await worker.recognize(crop);
      return result.data.text.trim();
    };
    if (surebetLay) {
      const starts=new Set(results.map(r=>parseSurebetEventStart(r.parsed.text)).filter(Boolean));
      if (starts.size===1) surebetLay.fields.eventAt=[...starts][0];
      if (!starts.size && canvas.width>canvas.height) {
        const bitmap=await createImageBitmap(file.blob);
        try {
          const seen=new Map();
          for (const [channel,threshold] of [[-1,145],[0,140],[1,150]]) {
            const header=await cropRead(bitmap.width*.70,0,bitmap.width*.99,bitmap.height*.07,
              {source:bitmap,scale:4,invert:true,channel,threshold,whitelist:'0123456789-: +()'});
            const iso=parseSurebetEventStart(header);
            if (iso) seen.set(iso,(seen.get(iso)||0)+1);
            if (seen.size===1 && seen.get(iso)>=2) break;
          }
          if (seen.size===1 && [...seen.values()][0]>=2) surebetLay.fields.eventAt=[...seen.keys()][0];
        } finally { bitmap.close?.(); }
      }
      return surebetLay;
    }
    if (parsed.legCount === 2 && /surebet/i.test(parsed.text)) {
      const dateWords=results.flatMap(({parsed:pass})=>pass.lines
        .filter(line=>line.y<parsed.legRows[0].y && /\b\d{1,2}:\d{2}\b/.test(line.text))
        .flatMap(line=>line.words.filter(word=>/\d{4}[-/.]\d{1,2}[-/.]\d{1,2}/.test(word.text))));
      const yearWord=dateWords[0];
      if(yearWord && yearWord.bbox.y0 < parsed.legRows[0].y){
        const dates = new Set(results.map(r=>r.parsed.fields.eventAt).filter(Boolean));
        const validDate=iso=>Boolean(iso && Number(iso.slice(0,4)) <= new Date().getFullYear()+1 &&
          !Number.isNaN(Date.parse(iso+'Z')) && new Date(iso+'Z').toISOString().slice(0,16) === iso);
        if(dates.size !== 1 || !validDate(parsed.fields.eventAt)) {
          const bitmap=await createImageBitmap(file.blob);
          const portrait=bitmap.height > bitmap.width*1.35;
          const ratio=bitmap.width/canvas.width, offset=cropY;
          const {x0,y0,y1}=yearWord.bbox, h=y1-y0;
          const recovered=new Map();
          try {
            const profiles = [
              [0,155,'7',.018,.128,.73,.80],[1,0,'13',.018,.128,.73,.80],[-1,0,'13',.018,.128,.73,.80],
              [0,0,'13',.018,.128,.73,.80],[2,155,'13',.018,.128,.73,.80],
              [2,155,'7',.105,.162,.60,.55],[0,0,'13',.105,.162,.60,.55],
              [-1,0,'13',.036,.135,.53,.52],[1,145,'7',.036,.135,.73,.80]
            ];
            for(const [channel,threshold,mode,left,right,top,bottom] of profiles){
              const dateText=await cropRead((x0-canvas.width*left)*ratio,(y0-h*top)*ratio+offset,
                (x0+canvas.width*right)*ratio,(y1+h*bottom)*ratio+offset,
                {source:bitmap,scale:6,mode,invert:true,channel,threshold,whitelist:'0123456789-: +()'});
              const match=dateText.replace(/\s*([-:])\s*/g,'$1').match(/\b(20\d{2}-\d{2}-\d{2})\s+([0-2]\d:[0-5]\d)\b/);
              const iso=match ? match[1]+'T'+match[2] : '';
              if (validDate(iso)) recovered.set(iso,(recovered.get(iso)||0)+1);
              if (recovered.size===1 && [...recovered.values()][0]>=2) break;
            }
          } finally { bitmap.close?.(); }
          const confirmed=[...recovered].filter(([iso,count])=>count>=2 || dates.has(iso));
          parsed.fields.eventAt=confirmed.length===1 ? confirmed[0][0] : '';
        }
      }
      const handicap = /^H([12])\s*\(\s*([+−-])\s*(\d+(?:[.,]\d+)?)\s*\)/i;
      const markets=[];
      for(const [index,leg] of parsed.legRows.entries()){
        const alternate=results.flatMap(({parsed:pass})=>pass.legRows).filter(row=>
          row.bookmaker === leg.bookmaker && Math.abs(row.y-leg.y)<12);
        // Reuse a quote read in another pass only if this row's amounts check it.
        const odds=[...new Set(alternate.flatMap(row=>row.oddsWords))].filter(value=>captureOddsMatch(leg,value));
        if(odds.length===1 && !parsed.fields['odds'+(index+1)]) parsed.fields['odds'+(index+1)]=String(odds[0]);
        if(!handicap.test(leg.selection) || !leg.marketBox) continue;
        const b=leg.marketBox;
        const reread=await cropRead(b.x0,b.y0,b.x1,b.y1);
        const prior=leg.selection.match(handicap);
        const confirmations=[reread,...alternate.map(row=>row.selection)].filter(value=>{
          const next=value.match(handicap);
          return next && next[1]===prior[1] && next[2].replace('−','-')===prior[2].replace('−','-') &&
            Number(next[3].replace(',','.'))===Number(prior[3].replace(',','.'));
        });
        markets.push({index,prior,confirmations});
      }
      const normalizePeriod = value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
      const clearPeriod = /^prorroga\s+y\s+penalti(?:s)?\b/;
      const fuzzyPeriod = /^(?:[=.:]\s*)?(?:pr[oa][rnm][a-z]{2,6}\s+[yv]\s+pen[a-z]{2,6}|prorr[a-z]{2,6}\s+[yv]\s+pe[a-z]{3,7})\b/;
      const suffixes = ({prior,confirmations}) => confirmations.map(value=>normalizePeriod(value.replace(handicap,'')));
      const sameMarket=markets.length===2 && markets[0].prior[1]!==markets[1].prior[1] &&
        markets[0].prior[2].replace('−','-')!==markets[1].prior[2].replace('−','-') &&
        Number(markets[0].prior[3].replace(',','.'))===Number(markets[1].prior[3].replace(',','.'));
      const confirmedPair=sameMarket && markets.some(market=>suffixes(market).some(value=>clearPeriod.test(value)));
      for(const market of markets){
        const {index,prior}=market;
        const field='selection'+(index+1);
        const context=suffixes(market);
        const differentScope = context.some(value=>/\b(?:sin|no incluye|reglamentario|per[ií]odo)\b/.test(value));
        if(!differentScope && (context.some(value=>clearPeriod.test(value)) ||
          confirmedPair && context.some(value=>fuzzyPeriod.test(value)))) {
          parsed.fields[field]=prior[0]+' Prórroga y penaltis';
        } else if(confirmedPair && !differentScope) {
          parsed.fields[field]='';
        }
      }
    }
    // If a compact handicap is recognized but the quote was merged into
    // the selection (or lost a digit), crop the actual aligned quote cells.
    // Preserve the market only when both sides and both printed returns agree.
    if(parsed.legCount===2 && parsed.legRows.some((leg,i)=>!parsed.fields['odds'+(i+1)])) {
      const pairs=parsed.legRows.map(leg=>{
        const match=leg.selection.replace(/^H[Iil]\s*\(/i,'H1(').match(/^(H([12])\s*\(\s*([+−-])\s*(\d+(?:[.,]\d+)?)\s*\))\s+(\d{3,7}|\d{1,3}[.,]\d{2,5})$/i);
        if(!match)return null;
        const line=parsed.lines.find(line=>Math.abs(line.y-leg.y)<12&&line.words.some(w=>w.text===match[5]));
        const word=line?.words.find(w=>w.text===match[5]&&w.bbox.x0>leg.marketBox.x0);
        return word ? {match,word,leg}:null;
      });
      if(pairs.every(Boolean)&&pairs[0].match[2]!==pairs[1].match[2]&&
          pairs[0].match[3].replace('−','-')!==pairs[1].match[3].replace('−','-')&&
          Number(pairs[0].match[4].replace(',','.'))===Number(pairs[1].match[4].replace(',','.'))&&
          Math.abs(pairs[0].word.bbox.x0-pairs[1].word.bbox.x0)<canvas.width*.035){
        const x0=Math.min(...pairs.map(p=>p.word.bbox.x0))-canvas.width*.012;
        const x1=Math.min(...pairs.map(p=>p.word.bbox.x1))+canvas.width*.003;
        const recovered=[];
        for(const {leg,word} of pairs){
          const h=word.bbox.y1-word.bbox.y0;
          const values=new Set();
          const consider=raw=>{
            const v=String(raw).replace(/\s/g,'').replace(',','.');
            const all=[Number(v)];
            if(/^\d{4,6}$/.test(v))for(let i=1;i<=3;i++)if(v.length-i===3)all.push(Number(v.slice(0,i)+'.'+v.slice(i)));
            const trimmed=v.match(/^(\d{1,3}\.\d{3})\d{1,2}$/);
            if(trimmed)all.push(Number(trimmed[1]));
            for(const n of all)if(captureOddsMatch(leg,n))values.add(n);
          };
          consider(word.text);
          for(const mode of ['7','13']){
            if(values.size===1)break;
            const raw=await cropRead(x0,word.bbox.y0-h*.25,x1,word.bbox.y1+h*.28,
              {mode,scale:3.5,whitelist:'0123456789.,'});
            consider(raw);
          }
          recovered.push(values.size===1?[...values][0]:null);
        }
        if(recovered.every(Boolean)){
          pairs.forEach(({match,leg},i)=>{
            parsed.fields['selection'+(i+1)]=match[1].replace('−','-');
            parsed.fields['odds'+(i+1)]=String(recovered[i]);
            leg.odds=recovered[i];
          });
        }
      }
    }
    // Re-read each odds cell at higher magnification with a numeric-only
    // whitelist. Small Surebet screenshots often turn 1.680 into 1.08.
    for (const [index, leg] of parsed.legRows.entries()) {
      const box = leg.oddsBox;
      if (!box || leg.odds !== null || !Number.isFinite(leg.total) || !Number.isFinite(leg.profit) || parsed.legCount !== 2) continue;
      const padX = 0, padY = 0;
      const x0 = Math.max(0, box.x0 - padX), y0 = Math.max(0, box.y0 - padY);
      const x1 = Math.min(canvas.width, box.x1 + padX), y1 = Math.min(canvas.height, box.y1 + padY);
      const crop = document.createElement('canvas');
      crop.width = Math.max(1, Math.round((x1 - x0) * 3));
      crop.height = Math.max(1, Math.round((y1 - y0) * 3));
      crop.getContext('2d').drawImage(canvas, x0, y0, x1 - x0, y1 - y0, 0, 0, crop.width, crop.height);
      await worker.setParameters({ tessedit_pageseg_mode: '7', tessedit_char_whitelist: '0123456789.,' });
      const oddsResult = await worker.recognize(crop);
      const match = String(oddsResult.data.text || '').replace(/\s/g, '').match(/\d{1,3}[.,]\d{1,3}/);
      const value = match ? Number(match[0].replace(',', '.')) : NaN;
      if (captureOddsMatch(leg, value)) parsed.fields[`odds${index + 1}`] = value.toString();
    }
    return parsed;
  } finally {
    if (worker) await worker.terminate();
  }
}

// Remove only image references, never the bet, legs, result or fingerprint.
function detachDeletedCaptures(items, localIds, remoteIds, remotePaths) {
  let changed=false;
  for(const bet of items){
    if(localIds.has(bet.captureId)||remoteIds.has(bet.captureId)){bet.captureId=null;changed=true;}
    if(remoteIds.has(bet.captureFileId)||remotePaths.has(bet.capturePath)){
      bet.capturePath=null;bet.captureFileId=null;changed=true;
    }
    if(Array.isArray(bet.receiptCaptureIds)){
      const retained=bet.receiptCaptureIds.filter(id=>!localIds.has(id)&&!remoteIds.has(id));
      if(retained.length!==bet.receiptCaptureIds.length){bet.receiptCaptureIds=retained;changed=true;}
    }
  }
  return changed;
}
async function ownCloudCaptures(client,userId){
  const files=[];
  for(let offset=0;;offset+=500){
    const {data,error}=await client.from('captures').select('id,object_path').eq('user_id',userId).order('id').range(offset,offset+499);
    if(error)throw error;
    if(!Array.isArray(data))throw new Error('No se pudo comprobar el archivo privado.');
    files.push(...data);
    if(data.length<500)return files;
  }
}
let captureDeleteInProgress=false;
async function deleteAllCaptures(){
  const button=$('#delete-all-captures');
  if(captureDeleteInProgress||captureReadInProgress||!button)return;
  captureDeleteInProgress=true;button.disabled=true;
  const account=cloudUser?.id||null, client=cloud;
  const localIds=new Set(),remoteIds=new Set(),remotePaths=new Set();
  let total=0,problems=[],confirmed=false;
  try {
    if(account&&!cloudLoaded)throw new Error('Espera a que termine la sincronización.');
    const local=await captureRequest('readonly',store=>store.getAll());
    const remote=account&&client?await ownCloudCaptures(client,account):[];
    if((cloudUser?.id||null)!==account)throw new Error('La cuenta ha cambiado; vuelve a intentarlo.');
    total=local.length+remote.length;
    if(!total)return;
    const where=account?'de este dispositivo y de tu nube privada':'de este dispositivo';
    if(!window.confirm(`¿Borrar las ${total} capturas ${where}? Se eliminarán las imágenes y sus enlaces, pero no las apuestas, los resultados ni las estadísticas. Esta acción no se puede deshacer.`))return;
    confirmed=true;captureReadInProgress=true;
    $$('[data-delete-capture],[data-delete-cloud-capture],[data-incorporate-capture]').forEach(control=>{control.disabled=true;});
    for(const file of local){
      if((cloudUser?.id||null)!==account){problems.push('La cuenta ha cambiado.');break;}
      try {await captureRequest('readwrite',store=>store.delete(file.id));localIds.add(file.id);}
      catch(error){problems.push(error.message||'No se pudo borrar una imagen local.');}
    }
    // Only delete IDs from the confirmed snapshot, and scope every remote
    // request to this account. Never delete an entire bucket or a bets row.
    for(const file of remote){
      if(cloudUser?.id!==account){problems.push('La cuenta ha cambiado.');break;}
      if(typeof file.object_path!=='string'||!file.object_path.startsWith(account+'/')){
        problems.push('Ruta privada no confirmada.');continue;
      }
      try {
        const {error:storageError}=await client.storage.from('bet-captures').remove([file.object_path]);
        if(storageError)throw storageError;
        const {data,error}=await client.from('captures').delete().eq('user_id',account).eq('id',file.id).select('id');
        if(error)throw error;
        if(!data?.some(row=>row.id===file.id))throw new Error('No se pudo confirmar el borrado del registro.');
        remoteIds.add(file.id);remotePaths.add(file.object_path);
      } catch(error){problems.push(error.message||'No se pudo borrar una imagen de la nube.');}
    }
    if((cloudUser?.id||null)===account && detachDeletedCaptures(bets,localIds,remoteIds,remotePaths)){
      try {await save();} catch(error){problems.push('No se pudieron sincronizar todos los enlaces.');}
    }
    const deleted=localIds.size+remoteIds.size;
    showCaptureToast(problems.length?`Borradas ${deleted} de ${total}. Quedan capturas o enlaces pendientes. Tus apuestas se conservan.`:`Borradas ${deleted} capturas. Tus apuestas se conservan.`);
  }catch(error){showCaptureToast('No se pudo borrar: '+(error.message||'error de acceso'));}
  finally{
    if(confirmed)captureReadInProgress=false;
    captureDeleteInProgress=false;
    await renderCaptures();
  }
}
async function renderCaptures() {
  const grid = $('#capture-grid'); if (!grid) return;
  try {
    const files = await captureRequest('readonly', store => store.getAll());
    let remoteCaptures = [];
    if (cloud && cloudUser) {
      const { data, error } = await cloud.from('captures').select('id,bet_id,object_path,file_name,mime_type,size_bytes,created_at').eq('user_id',cloudUser.id).order('created_at', { ascending: false });
      if (error) throw error;
      remoteCaptures = await Promise.all((data || []).map(async capture => {
        const { data: signed, error: signError } = await cloud.storage.from('bet-captures').createSignedUrl(capture.object_path, 3600);
        return { ...capture, signedUrl: signError ? '' : signed?.signedUrl || '' };
      }));
    }
    captureObjectUrls.forEach(url => URL.revokeObjectURL(url)); captureObjectUrls = [];
    const totalFiles = files.length + remoteCaptures.length;
    $('#capture-count').textContent = `${totalFiles} ${totalFiles === 1 ? 'archivo' : 'archivos'}`;
    $('#capture-empty').textContent = 'Todavía no has subido capturas.';
    $('#capture-empty').classList.toggle('visible', !totalFiles);
    $('#delete-all-captures').disabled = !totalFiles || captureDeleteInProgress;
    const localCards = files.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(file => {
      const url = URL.createObjectURL(file.blob); captureObjectUrls.push(url);
      const linkedBet = bets.find(bet => bet.captureId === file.id || bet.captureFileId === file.id || bet.receiptCaptureIds?.includes(file.id));
      const action = linkedBet ? `<button class="capture-use linked" ${linkedBet.capturePath && linkedBet.captureFileId === file.id ? `data-open-cloud-file="${escapeHtml(linkedBet.capturePath)}"` : `data-open-bet-capture="${escapeHtml(file.id)}"`}>${linkedBet.capturePath && linkedBet.captureFileId === file.id ? 'Guardada en la nube · ' : 'Adjunta a '}${escapeHtml(linkedBet.event)}</button>` : `<button class="capture-use" data-incorporate-capture="${escapeHtml(file.id)}">Incorporar como apuesta</button>`;
      return `<article class="capture-card" data-capture-card="${escapeHtml(file.id)}"><img src="${url}" alt="Captura de ${escapeHtml(file.name)}"><div class="capture-info"><b title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</b><small>${shortDate(file.createdAt)}</small>${action}<button data-delete-capture="${escapeHtml(file.id)}" aria-label="Eliminar ${escapeHtml(file.name)}">Eliminar</button></div></article>`;
    }).join('');
    const cloudCards = remoteCaptures.map(file => {
      const linkedBet = bets.find(bet => bet.id === file.bet_id);
      const fileMeta = `${Math.max(1, Math.round(Number(file.size_bytes || 0) / 1024))} KB · En tu nube privada`;
      return `<article class="capture-card cloud-capture-card" data-cloud-capture-card="${escapeHtml(file.id)}">${file.signedUrl ? `<img src="${escapeHtml(file.signedUrl)}" alt="Captura de ${escapeHtml(file.file_name)}">` : '<div class="cloud-capture-placeholder">Imagen privada</div>'}<div class="capture-info"><b title="${escapeHtml(file.file_name)}">${escapeHtml(file.file_name)}</b><small>${fileMeta}</small>${linkedBet ? `<span class="capture-use linked">Adjunta a ${escapeHtml(linkedBet.event)}</span>` : ''}<button data-open-cloud-file="${escapeHtml(file.object_path)}">Abrir captura</button><button data-delete-cloud-capture="${escapeHtml(file.id)}" data-path="${escapeHtml(file.object_path)}" aria-label="Eliminar ${escapeHtml(file.file_name)}">Eliminar de la nube</button></div></article>`;
    }).join('');
    grid.innerHTML = localCards + cloudCards;
    $$('[data-incorporate-capture]').forEach(button => button.addEventListener('click', async () => {
      if (captureReadInProgress) return;
      captureReadInProgress = true;
      let file;
      $$('[data-incorporate-capture]').forEach(control=>{ control.disabled = true; });
      try {
        file = await captureRequest('readonly', store => store.get(button.dataset.incorporateCapture));
        if (!file) return;
        showCaptureToast('Analizando la captura…');
        const extracted = await readCapture(file);
        pendingCaptureId = file.id; pendingCaptureName = file.name;
        pendingCaptureOcrText = extracted.text;
        openModal(extracted.fields, extracted.kind || 'Surebet');
        if (extracted.kind === QUALIFYING_BONUS) {
          $('#capture-link-hint').textContent = extracted.verified
            ? 'Importes y cuotas comprobados con la captura. ¿Qué casa ofrece el bono? Completa también el evento, sus selecciones y la fecha.'
            : 'Calculadora de bono detectada, pero no cuadran todos los importes de la captura. Confirma la casa y rellena los datos a mano; no se ha guardado nada.';
          showCaptureToast('Apuesta para obtener un bono · revisa y completa los datos.');
          return;
        }
        if (extracted.kind === MIXED_FREEBET && extracted.format === 'vilibets-calculator') {
          $('#capture-link-hint').textContent = freebetCalculatorHint(extracted);
          showCaptureToast('Surebet con freebet · revisa y completa los datos.');
          return;
        }
        if (extracted.format==='surebet-layout-lay') {
          $('#capture-link-hint').textContent=surebetLayoutLayHint(extracted);
          showCaptureToast('Cobertura en contra detectada. Revisa antes de guardar.');
          return;
        }
        if (extracted.format === 'winamax-supercuota') {
          $('#capture-link-hint').textContent = extracted.verified
            ? 'Supercuota de Winamax · apuesta simple. El cobro potencial incluye el importe apostado. Indica el inicio del evento: la hora del pie del ticket es la de registro.'
            : 'Supercuota de Winamax · apuesta simple. Revisa los datos y completa los campos en blanco, incluido el inicio del evento.';
          showCaptureToast('Supercuota de Winamax detectada. Revisa antes de guardar.');
          return;
        }
        const complete = ['event','eventAt',...['bookmaker','selection','odds','stake'].flatMap(field=>[field+'1',field+'2'])].every(name=>extracted.fields[name]);
        if (!complete) $('#capture-link-hint').textContent = 'Lectura parcial. He dejado sin rellenar los campos que no he podido comprobar. Compáralos con la captura antes de guardar.';
        showCaptureToast(complete ? 'Datos leídos. Revísalos antes de guardar.' : 'Lectura parcial: completa o corrige los campos que falten.');
      } catch (error) {
        pendingCaptureId = file?.id ?? null; pendingCaptureName = file?.name ?? '';
        pendingCaptureOcrText = '';
        openModal(file ? {eventAt:''} : {});
        showCaptureToast('No se pudo leer la imagen. Puedes rellenar la apuesta manualmente.');
      } finally {
        captureReadInProgress = false;
        $$('[data-incorporate-capture]').forEach(control=>{ control.disabled = false; });
      }
    }));
    $$('[data-open-bet-capture]').forEach(button => button.addEventListener('click', () => openLinkedCapture(button.dataset.openBetCapture)));
    $$('[data-open-cloud-file]').forEach(button => button.addEventListener('click', () => openCloudCapture(button.dataset.openCloudFile)));
    $$('[data-delete-capture]').forEach(button => button.addEventListener('click', async () => {
      const id = button.dataset.deleteCapture;
      bets.filter(bet => bet.captureId === id || bet.receiptCaptureIds?.includes(id)).forEach(bet => { if (bet.captureId === id) bet.captureId = null; bet.receiptCaptureIds = (bet.receiptCaptureIds||[]).filter(fileId=>fileId!==id); });
      save(); await captureRequest('readwrite', store => store.delete(id)); renderCaptures();
    }));
    $$('[data-delete-cloud-capture]').forEach(button => button.addEventListener('click', async () => {
      const id = button.dataset.deleteCloudCapture, path = button.dataset.path;
      if (!window.confirm('¿Eliminar esta captura de tu almacenamiento en la nube?')) return;
      const { error: storageError } = await cloud.storage.from('bet-captures').remove([path]);
      if (storageError) { showCaptureToast(`No se pudo borrar: ${storageError.message}`); return; }
      const { error } = await cloud.from('captures').delete().eq('id', id);
      if (error) { showCaptureToast(`No se pudo borrar el registro: ${error.message}`); return; }
      bets.filter(bet => bet.captureFileId === id).forEach(bet => { bet.capturePath = null; bet.captureFileId = null; });
      await save(); renderCaptures();
    }));
  } catch (error) {
    $('#delete-all-captures').disabled = true;
    $('#capture-empty').textContent = 'No se pudieron cargar las capturas en este navegador.';
    $('#capture-empty').classList.add('visible');
  }
}
async function openLinkedCapture(id) {
  await showPage('capturas');
  const card = document.querySelector(`[data-capture-card="${CSS.escape(id)}"]`);
  if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.add('capture-highlight'); setTimeout(() => card.classList.remove('capture-highlight'), 1800); }
}
async function openCloudCapture(path) {
  if (!cloud || !cloudUser) return;
  const { data, error } = await cloud.storage.from('bet-captures').createSignedUrl(path, 3600);
  if (error) { showCaptureToast(`No se pudo abrir la captura: ${error.message}`); return; }
  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
}
async function uploadCaptureForBet(localId, bet, primary = true) {
  if (!cloudUser || !cloud) throw new Error('Inicia sesión antes de subir capturas.');
  const file = await captureRequest('readonly', store => store.get(localId));
  if (!file) throw new Error('No se encontró la captura en este dispositivo.');
  const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${cloudUser.id}/${bet.id}/${file.id}.${extension}`;
  const { error: uploadError } = await cloud.storage.from('bet-captures').upload(path, file.blob, { contentType: file.type, upsert: false });
  if (uploadError) throw uploadError;
  const { error: recordError } = await cloud.from('captures').insert({ id: file.id, user_id: cloudUser.id, bet_id: bet.id, object_path: path, file_name: file.name, mime_type: file.type, size_bytes: file.blob.size });
  if (recordError) { await cloud.storage.from('bet-captures').remove([path]); throw recordError; }
  if (primary || !bet.capturePath) { bet.capturePath = path; bet.captureFileId = file.id; bet.captureId = null; }
  await save(); await captureRequest('readwrite', store => store.delete(localId)); renderCaptures();
}
async function addCaptureFiles(fileList) {
  const files = [...fileList].filter(file => ['image/png', 'image/jpeg', 'image/webp'].includes(file.type));
  for (const file of files) await captureRequest('readwrite', store => store.add({ id: crypto.randomUUID(), name: file.name, type: file.type, blob: file, createdAt: new Date().toISOString() }));
  if (files.length) { renderCaptures(); const toast = $('#toast'); toast.textContent = `${files.length} captura${files.length === 1 ? '' : 's'} guardada${files.length === 1 ? '' : 's'} en este navegador`; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
}
$('#delete-all-captures').addEventListener('click', deleteAllCaptures);
const fileInput = $('#screenshot-files'), uploadZone = $('#upload-zone');
$('#choose-captures').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => { addCaptureFiles(fileInput.files); fileInput.value = ''; });
uploadZone.addEventListener('click', event => { if (event.target.closest('button')) return; fileInput.click(); });
uploadZone.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); fileInput.click(); } });
uploadZone.addEventListener('dragover', event => { event.preventDefault(); uploadZone.classList.add('drag-active'); });
uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-active'));
uploadZone.addEventListener('drop', event => { event.preventDefault(); uploadZone.classList.remove('drag-active'); addCaptureFiles(event.dataTransfer.files); });
initializeCloud().catch(error => { showCloudGate('No se pudo conectar con Google: ' + (error?.message || 'error inesperado'), true); setCloudStatus('Error de conexión', true); });




function mergeBet4funBackup(raw, current) {
  if (raw?.format !== 'bet4fun-bets-v1' || !Array.isArray(raw.bets) || raw.bets.length > 20000 || !Array.isArray(current)) throw new Error('Elige una copia válida de Bet4fun.');
  const result = current.slice();
  const ids = new Set(current.map(bet => bet.id));
  const fields = ['id','date','event','eventAt','eventDate','reviewAfter','type','sport','player','placed','promoEligible','promoStatus','result','actualProfit','isFreebetSingle','freebetValue','expectedFreebet','note','noteCreatedAt','noteMonth','verificationMethod','verifiedAt','eventFinishedDate'];
  const legFields = ['odds','stake','profit','region','outcome','bookmaker','selection','humanError','errorImpact','freebetAmount','freebetReturnCash','exchangeSide','exchangeCommissionPct','backCommissionPct','receiptGross','receiptStake','receiptOdds'];
  const pick = (obj, keys) => Object.fromEntries(keys.filter(k => Object.hasOwn(obj,k) && (obj[k] === null || ['string','number','boolean'].includes(typeof obj[k]))).map(k => [k,obj[k]]));
  let added = 0, skipped = 0;
  for (const data of raw.bets) {
    if (!data || typeof data.id !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(data.id) || typeof data.event !== 'string' || !data.event.trim() || typeof data.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !Array.isArray(data.legs) || !data.legs.length || data.legs.length > 50 || !data.legs.every(l => l && typeof l.bookmaker === 'string' && typeof l.selection === 'string' && [l.odds,l.stake,l.profit].every(v => typeof v === 'number' && Number.isFinite(v)))) throw new Error('La copia contiene una apuesta no válida. No se ha importado nada.');
    if (ids.has(data.id)) { skipped++; continue; }
    const bet = pick(data, fields);
    bet.placed = bet.placed ?? true;
    bet.promoEligible = bet.promoEligible ?? false;
    bet.promoStatus = bet.promoStatus || (bet.promoEligible ? 'pending' : 'none');
    bet.legs = data.legs.map(l => ({humanError:false,errorImpact:0,...pick(l,legFields)}));
    result.push(bet); ids.add(data.id); added++;
  }
  return {result,added,skipped};
}

(() => {
  const toolbar = document.querySelector('.period-row');
  if (!toolbar) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary-button';
  button.textContent = 'Importar copia';
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.json,application/json';
  picker.hidden = true;
  toolbar.append(button, picker);
  button.addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files?.[0];
    picker.value = '';
    if (!file) return;
    if (cloudUser) { window.alert('Para importar a este navegador, cierra sesión primero. Tus apuestas de la nube no se modificarán.'); return; }
    try {
      if (file.size > 8 * 1024 * 1024) throw new Error('La copia supera los 8 MB.');
      let backup;
      try { backup = JSON.parse(await file.text()); } catch { throw new Error('No se pudo leer el archivo JSON.'); }
      const initial = mergeBet4funBackup(backup, JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
      if (!initial.added) {
        window.alert('No hay apuestas nuevas en esta copia. No se ha cambiado nada.');
        return;
      }
      if (!window.confirm('Se añadirán ' + initial.added + ' apuestas y se omitirán ' + initial.skipped + ' duplicadas. Tus registros actuales se conservan. ¿Importar?')) return;
      const merged = mergeBet4funBackup(backup, JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
      if (merged.added !== initial.added || merged.skipped !== initial.skipped) throw new Error('Los registros cambiaron en otra pestaña. Vuelve a seleccionar la copia.');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged.result));
      bets = merged.result;
      updateDashboard();
      const toast = document.querySelector('#toast');
      if (toast) {
        toast.textContent = 'Importadas: ' + merged.added + ' · Duplicadas omitidas: ' + merged.skipped;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4500);
      }
    } catch (error) {
      window.alert(error?.message || 'No se pudo importar la copia.');
    }
  });
})();


