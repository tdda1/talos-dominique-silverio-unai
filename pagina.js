(() => {
const H = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* chegada: o paragrafo se escreve na parede e ela aparece. Nunca trava a rolagem e nunca passa de 2,4 s */
const im = $('.abre img'), minimo = new Promise(r => setTimeout(r, 1200)), foto = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
Promise.race([Promise.all([minimo, foto]), new Promise(r => setTimeout(r, 2400))]).then(() => H.classList.remove('chega'));

/* as outras imagens so vem depois da abertura: no primeiro toque ou rolagem, ou logo que a pagina termina de carregar */
const vem = () => $$('[data-src]').forEach(i => { if (!i.getAttribute('src')) i.src = i.dataset.src; i.removeAttribute('data-src'); });
['scroll', 'pointerdown', 'touchstart', 'keydown'].forEach(e => addEventListener(e, vem, { once: true, passive: true }));
addEventListener('load', () => setTimeout(vem, 900));

/* uma vez so, quando chega na tela */
const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); o.unobserve(x.target); } }), { threshold: .16 }); $$('.links li').forEach(e => o.observe(e));

/* o paragrafo sobe devagar, a luz atravessa as areas, a frase acende e a marca gira: tudo pela rolagem */
const marca = $('.marca'), luz = $('.luz'), anel = $('.anel'), partes = [[$('.area'), 0, 1], [$('.fim'), 0, 1]];
let V = innerHeight, L = innerWidth; const fr = $$('.le').map(e => { e.innerHTML = e.textContent.trim().split(/\s+/).map(p => `<span>${p}</span>`).join(' '); return { e, s: [...e.children], n: -1, t: 0, h: 1 }; });
function mede() { V = innerHeight; L = innerWidth; const y = scrollY; fr.forEach(f => { const r = f.e.getBoundingClientRect(); f.t = r.top + y; f.h = r.height; }); partes.forEach(p => { const r = p[0].getBoundingClientRect(); p[1] = r.top + y; p[2] = r.height; }); passo(); }
function passo() {
  const y = scrollY;
  if (!calmo) {
    if (y < V * 1.1) marca.style.transform = `translate3d(0,${(y * .32).toFixed(1)}px,0) scale(${(1 + Math.max(0, y) / V * .3).toFixed(4)})`;
    const [a, f] = partes.map(p => (y + V - p[1]) / (V + p[2]));
    if (a > -.1 && a < 1.1) luz.style.transform = `translate3d(${((a - .5) * L * 1.15).toFixed(1)}px,0,0)`;
    if (f > -.1) anel.style.transform = `rotate(${((f - .6) * 70).toFixed(2)}deg)`;
  }
  for (const f of fr) { const k = calmo ? f.s.length : Math.round(Math.max(0, Math.min(1, (y + V * .92 - f.t) / (f.h + V * .1))) * f.s.length); if (k !== f.n) { f.s.forEach((s, i) => s.classList.toggle('on', i < k)); f.n = k; } }
}
let ped = 0; addEventListener('scroll', () => { if (!ped) { ped = 1; requestAnimationFrame(() => { ped = 0; passo(); }); } }, { passive: true });
new ResizeObserver(mede).observe(document.body); addEventListener('load', mede);
})();
