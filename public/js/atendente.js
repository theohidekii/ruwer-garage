/* ==========================================================
   ATENDENTE: chat flutuante. Conversa com a API de IA (LLM.endpoint).
   A chave da IA NUNCA fica aqui: ela mora no servidor (ver api/atendente.js).
   ========================================================== */
(function () {
const { $, waLink } = RUWER;
const LLM = { endpoint: '/api/atendente' };      // troque se o seu backend estiver em outro endereço
const hist = [];                                   // [{role:'user'|'assistant', content}]
let busy = false;

const btn = $('#atendBtn'), panel = $('#atend'), log = $('#atendLog');
const form = $('#atendForm'), input = $('#atendIn'), send = form.querySelector('button');
const sug = $('#atendSug');

function open(on) {
  panel.hidden = !on;
  btn.setAttribute('aria-expanded', String(on));
  if (on) setTimeout(() => input.focus(), 50);
}
btn.addEventListener('click', () => open(panel.hidden));
$('#atendX').addEventListener('click', () => { open(false); btn.focus(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
document.querySelectorAll('[data-atend]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(true); }));

function toEnd() { log.scrollTop = log.scrollHeight; }

function addMsg(who, text, cls) {
  const el = document.createElement('div');
  el.className = 'atend-m ' + (who === 'user' ? 'me' : 'bot') + (cls ? ' ' + cls : '');
  el.textContent = text;                               // textContent: nada vira HTML
  log.appendChild(el); toEnd();
  return el;
}

/* botão que leva ao formulário já com o relato do cliente na observação */
function formButton() {
  const row = document.createElement('div');
  row.className = 'atend-act';
  const b = document.createElement('a');
  b.className = 'btn sm light';
  b.href = '#contato';
  b.textContent = 'Ir para o formulário';
  b.addEventListener('click', e => {
    e.preventDefault();
    const f = document.getElementById('ctaForm');
    if (f) f.elements.msg.value = hist.filter(m => m.role === 'user').map(m => m.content).join('\n');
    open(false);
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
  });
  const w = document.createElement('a');
  w.className = 'btn sm';
  w.href = waLink('Olá! Vim pelo site da Ruwer Garage e quero falar com a equipe.');
  w.target = '_blank'; w.rel = 'noopener';
  w.textContent = 'Falar no WhatsApp';
  row.appendChild(b); row.appendChild(w);
  log.appendChild(row); toEnd();
}

function setBusy(on) {
  busy = on;
  input.disabled = on; send.disabled = on;
  log.setAttribute('aria-busy', String(on));
}

async function ask(text) {
  if (busy || !text.trim()) return;
  sug.hidden = true;
  hist.push({ role: 'user', content: text });
  addMsg('user', text);
  setBusy(true);
  const thinking = addMsg('assistant', 'Digitando…', 'sys');
  try {
    const r = await fetch(LLM.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: hist.slice(-12) })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    thinking.remove();
    const reply = (d.reply || 'Não consegui responder agora. Pode reformular?').toString();
    hist.push({ role: 'assistant', content: reply });
    addMsg('assistant', reply);
    if (d.gravidade !== null && d.gravidade !== undefined) formButton();
  } catch (err) {
    thinking.remove();
    addMsg('assistant', 'Não consegui falar com o atendente agora. Você pode tentar de novo ou chamar a equipe pelo WhatsApp.', 'err');
    formButton();
  }
  setBusy(false);
  input.focus();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const t = input.value.trim();
  if (!t) return;
  input.value = '';
  ask(t);
});
sug.querySelectorAll('.atend-chip').forEach(c => c.addEventListener('click', () => ask(c.textContent)));

addMsg('assistant', 'Olá! Sou o atendente virtual da Ruwer Garage. Posso tirar dúvidas sobre a oficina, as etapas do atendimento e dizer a gravidade do seu caso. Não damos diagnóstico pelo chat: a causa só é confirmada com medição na oficina.');
})();
