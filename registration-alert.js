/* Owner-only alert. Authorization and read receipts are enforced by Supabase. */
(() => {
  'use strict';
  const RPC = 'rentavio_registration_alert';
  const STORAGE = 'sb-mjqurmymjjfedxqpfvbl-auth-token';
  let client = null, identity = null, generation = 0, pending = false, allowed = true, snapshot = null, banner, message, dismiss;
  function hide() { if (banner) banner.hidden = true; snapshot = null; }
  function ensureBanner() {
    if (banner) return;
    const style = document.createElement('style');
    style.textContent = '#rentavio-registration-alert{position:fixed;z-index:1400;right:24px;bottom:24px;width:min(390px,calc(100vw - 32px));box-sizing:border-box;padding:16px;border:1px solid #c8daca;border-radius:14px;background:#f2f7ef;color:#243b2c;box-shadow:0 12px 34px rgba(20,40,28,.16);font:500 14px/1.45 system-ui,sans-serif;display:grid;grid-template-columns:1fr auto;gap:8px 12px;align-items:center}#rentavio-registration-alert[hidden]{display:none!important}#rentavio-registration-alert strong{display:block;font-size:15px;margin-bottom:3px}#rentavio-registration-alert p{margin:0;color:#43594a}#rentavio-registration-alert button{min-height:44px;background:#2d6648;border:0;border-radius:8px;color:white;font:600 13px system-ui;padding:8px 12px;cursor:pointer}#rentavio-registration-alert button:disabled{opacity:.55;cursor:wait}#rentavio-registration-alert button:focus-visible{outline:2px solid #1b442d;outline-offset:3px}@media(max-width:480px){#rentavio-registration-alert{right:16px;bottom:16px;grid-template-columns:1fr}#rentavio-registration-alert button{width:100%}}';
    document.head.append(style);
    banner = document.createElement('aside');
    banner.id = 'rentavio-registration-alert'; banner.hidden = true; banner.setAttribute('aria-label','Avisos privados de administración');
    const copy = document.createElement('div'), label = document.createElement('strong');
    label.textContent = 'Nuevos registros · Administración';
    message = document.createElement('p'); message.setAttribute('role','status');
    copy.append(label,message);
    dismiss = document.createElement('button'); dismiss.type = 'button'; dismiss.textContent = 'Marcar como visto';
    dismiss.addEventListener('click', () => { if (snapshot && !pending) void refresh(snapshot); });
    banner.append(copy,dismiss); document.body.append(banner);
  }
  async function refresh(ack = null) {
    if (!client || !identity || !allowed || pending) return;
    const version = generation;
    pending = true;
    if (dismiss) dismiss.disabled = true;
    try {
      const args = ack ? {p_ack_before:ack.snapshot_at,p_expected_count:ack.count} : {};
      const {data,error} = await client.rpc(RPC,args);
      if (version !== generation) return;
      if (error) {
        hide();
        if (error.code === '42501' || error.code === 'PGRST301') allowed = false;
        return;
      }
      if (!data || !Number.isSafeInteger(data.count) || data.count < 1 || typeof data.snapshot_at !== 'string') { hide(); return; }
      ensureBanner();
      snapshot = data;
      const date = data.latest_at && new Date(data.latest_at);
      const formatted = date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Madrid'}).format(date) : '';
      message.textContent = (data.count === 1 ? '1 nueva cuenta registrada.' : data.count + ' nuevas cuentas registradas.') + (formatted ? ' Última alta: ' + formatted + '.' : '');
      banner.hidden = false;
    } catch { if (version === generation) hide(); }
    finally { if (version === generation) { pending = false; if (dismiss) dismiss.disabled = false; } }
  }
  function connect(nextClient, user) {
    const next = user?.id || null;
    if (next === identity && nextClient === client) return;
    generation += 1; pending = false; allowed = true; hide();
    client = nextClient; identity = next;
    if (identity) setTimeout(() => void refresh(),0);
  }
  window.rentavioRegistrationAlert = {connect};
  setInterval(() => { if (!document.hidden) void refresh(); },60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void refresh(); });
  // Bet4fun reuses its own authenticated client. The public home page only
  // loads the library when an existing account session is present.
  if (document.body.dataset.rv === 'bet4fun') return;
  let hasSession = false;
  try { hasSession = !!localStorage.getItem(STORAGE); } catch {}
  if (!hasSession) return;
  const init = async () => {
    if (!window.supabase?.createClient) return;
    const homeClient = window.supabase.createClient('https://mjqurmymjjfedxqpfvbl.supabase.co','sb_publishable_lNdr2fKOZEPxUEJWnJVUog_Um2HXQ8E',{auth:{flowType:'pkce',detectSessionInUrl:false,persistSession:true,autoRefreshToken:true}});
    homeClient.auth.onAuthStateChange((_event,session) => setTimeout(() => connect(homeClient,session?.user),0));
    try {const {data,error} = await homeClient.auth.getSession(); if (!error) connect(homeClient,data?.session?.user);} catch {}
  };
  if (window.supabase?.createClient) void init();
  else {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = () => void init(); document.head.append(script);
  }
})();
