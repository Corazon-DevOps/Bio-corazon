import './style.css';

const SNIPPETS: Record<string, string[]> = {
  negocio: [
    '<span class="cm">// o seu negócio, organizado</span>',
    '<span class="kw">const</span> negocio = <span class="fn">corazon</span>({',
    '  site: <span class="str">"landing que converte"</span>,',
    '  pedidos: <span class="str">"cardápio + WhatsApp"</span>,',
    '  agenda: <span class="str">"online, 24h"</span>,',
    '  sistema: <span class="str">"gestão sem planilha"</span>,',
    '});',
    '',
    '<span class="kw">await</span> negocio.<span class="fn">vender</span>(); <span class="cm">// sem improviso</span>',
  ],
  conteudo: [
    '<span class="cm"># presença que constrói confiança</span>',
    '',
    '- social media com constância',
    '- vídeo que mostra o seu trabalho',
    '- conteúdo para quem compra,',
    '  não para quem só assiste',
    '',
    '<span class="str">> aparecer do jeito certo, toda semana</span>',
  ],
  automacao: [
    '{',
    '  <span class="str">"tarefas_repetidas"</span>: <span class="kw">false</span>,',
    '  <span class="str">"respostas"</span>: <span class="str">"automáticas"</span>,',
    '  <span class="str">"lembretes"</span>: <span class="str">"no WhatsApp"</span>,',
    '  <span class="str">"tempo_livre"</span>: <span class="str">"para vender"</span>',
    '}',
  ],
};

const code = document.getElementById('code')!;
const statusMsg = document.getElementById('status-msg')!;
function renderSnippet(key: string) {
  code.innerHTML = SNIPPETS[key]
    .map((l, i) => `<span class="line" style="animation-delay:${i * 70}ms">${l || '&nbsp;'}</span>`)
    .join('');
}
renderSnippet('negocio');
document.querySelectorAll<HTMLButtonElement>('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderSnippet(tab.dataset.tab!);
    statusMsg.textContent = `✓ ${tab.textContent} compilado sem erros`;
  });
});

// terminal typing
const words = ['--vender', '--organizar', '--agendar', '--atender'];
const typed = document.getElementById('typed')!;
let wi = 0, ci = 0, deleting = false;
setInterval(() => {
  const word = words[wi];
  ci += deleting ? -1 : 1;
  typed.textContent = word.slice(0, ci);
  if (!deleting && ci === word.length) { deleting = true; ci += 8; }
  if (deleting && ci <= 0) { deleting = false; wi = (wi + 1) % words.length; }
}, 90);

// marquee
const items = ['landing pages', 'lojas virtuais', 'cardápios digitais', 'agendamento online', 'automações', 'IA no WhatsApp', 'social media', 'videomaking'];
const track = document.getElementById('marquee')!;
const seq = items.map((i) => `<span>${i} <b>✦</b></span>`).join('');
track.innerHTML = seq + seq;

// reveal on scroll
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// decode effect on kickers
const chars = '!<>-_\\/[]{}—=+*^?#';
document.querySelectorAll<HTMLElement>('.decode').forEach((el) => {
  const target = el.dataset.text!;
  const obs = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    obs.disconnect();
    let frame = 0;
    const timer = setInterval(() => {
      el.textContent = target.split('').map((c, i) => (i < frame / 2 ? c : chars[Math.floor(Math.random() * chars.length)])).join('');
      if (++frame > target.length * 2) { el.textContent = target; clearInterval(timer); }
    }, 30);
  }, { threshold: 0.6 });
  obs.observe(el);
});

// magnetic buttons + editor tilt (somente com mouse)
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (finePointer) {
document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  });
  el.addEventListener('mouseleave', () => (el.style.transform = ''));
});
const editor = document.getElementById('editor')!;
editor.addEventListener('mousemove', (e) => {
  const r = editor.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  editor.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
});
editor.addEventListener('mouseleave', () => (editor.style.transform = ''));
}
