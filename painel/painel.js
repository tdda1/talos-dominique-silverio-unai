/* Painel da Dominique, no modelo do Linktree: lista de links, liga e desliga, arrasta, e um botao Publicar.
   Demonstracao: guarda so neste aparelho. Na versao final, publica() grava no servidor. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], CH = 'dominique-painel-v5b', copia = x => JSON.parse(JSON.stringify(x));
const el = (t, p = {}, ...f) => { const e = document.createElement(t); for (const [k, v] of Object.entries(p)) if (v != null) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...f.flat().filter(x => x != null && x !== false)); return e; };
const sv = (d, vb = '0 0 30 18') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = d; return s; };
const SETA = () => sv('<path d="M2 4c8 2 10 11 13 11S20 6 28 4"/>'), PONTOS = () => sv([4, 13, 22].map(y => `<circle cx="4" cy="${y}" r="2"/><circle cx="12" cy="${y}" r="2"/>`).join(''), '0 0 16 26');
const limpo = t => (t || '').replace(/\s+/g, ' ').trim(), novoId = () => 'n' + Date.now().toString(36);

/* ---- para onde cada link leva: WhatsApp, Instagram ou outro endereco */
const so = t => (t || '').replace(/\D/g, ''), zap = n => { n = so(n); return n.length === 10 || n.length === 11 ? '55' + n : n.length > 11 ? n : ''; };
const linhas = t => (t || '').split('\n').map(limpo).filter(Boolean), bonito = n => { n = so(n).replace(/^55(?=\d{10,11}$)/, ''); return n.replace(/^(\d\d)(\d{4,5})(\d{4})$/, '$1 $2-$3'); };
const lePara = (h, eu, ig) => { if (/^mailto:/.test(h)) return { para: 'email' }; if (/^https:\/\/ig\.me\/m\//.test(h)) return { para: 'insta' }; const m = h.match(/^https:\/\/wa\.me\/(\d+)/); if (ig && h.replace(/\/$/, '') === 'https://www.instagram.com/' + ig) return { para: 'perfil' }; return m && m[1] === eu ? { para: 'zap', msg: new URL(h).searchParams.get('text') || '' } : { para: 'site', url: h }; };
const site = u => { u = limpo(u); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; } catch { return ''; } };
const conta = () => D.insta.replace(/^.*instagram\.com\//i, '').replace(/[@/\s].*$/, m => m[0] === '@' ? m.slice(1) : '').replace(/^@/, '');
const whats = l => l.para === 'zap', falar = m => zap(D.zap) ? `https://wa.me/${zap(D.zap)}?text=${encodeURIComponent(limpo(m) || 'Olá, Dra. Dominique! Vim pela sua página.')}` : '';
const mail = () => { const m = limpo(D.email); return /^[^\s@?&]+@[^\s@?&]+\.[a-z]{2,}$/i.test(m) ? m : ''; };
const destino = l => whats(l) ? falar(l.msg) : l.para === 'email' ? (mail() ? 'mailto:' + mail() : '') : l.para === 'insta' ? (conta() ? `https://ig.me/m/${conta()}` : '') : l.para === 'perfil' ? (conta() ? `https://www.instagram.com/${conta()}/` : '') : site(l.url);
const ehVideo = u => /instagram\.com\/reel\/|youtu\.be\/|youtube\.com\/(watch|shorts|live)|tiktok\.com\/.+\/video\/|vimeo\.com\/\d/.test(u || '');
const ondeVai = u => { if (!u) return 'Falta o endereço'; const x = new URL(u), h = x.hostname.replace(/^www\./, ''); if (/(^|\.)google\.com$|goo\.gl$/.test(h) && /maps|goo/.test(u)) return 'Abre o mapa'; if (/(^|\.)linkedin\.com$/.test(h)) return 'Abre o LinkedIn'; if (ehVideo(u)) return /insta/.test(h) ? 'Abre um vídeo do Instagram' : /youtu/.test(h) ? 'Abre um vídeo do YouTube' : 'Abre um vídeo'; if (h === 'tiktok.com') return 'Abre o TikTok'; return /^(wa\.me|api\.whatsapp\.com)$/.test(h) ? 'Abre outro WhatsApp' : h === 'instagram.com' ? (/\/(p|reel)\//.test(x.pathname) ? 'Abre uma publicação do Instagram' : 'Abre outro Instagram') : h; };
const resumo = l => whats(l) ? (zap(D.zap) ? 'Abre o seu WhatsApp' : 'Falta o WhatsApp') : l.para === 'email' ? (mail() ? 'Abre o seu e-mail' : 'Falta o e-mail') : l.para === 'insta' ? 'Abre o direct do Instagram' : l.para === 'perfil' ? (conta() ? 'Abre o seu Instagram' : 'Falta o Instagram') : ondeVai(site(l.url));

/* ---- leitura da pagina pronta */
let BASE = '', ORIG, PUB, D, abertoId = null;
function le(html) {
  const d = new DOMParser().parseFromString(html, 'text/html'), t = (s, r = d) => limpo($(s, r)?.textContent), as = $$('.links li a', d), ns = [...new Set(as.map(a => (a.getAttribute('href').match(/wa\.me\/(\d+)/) || [])[1]).filter(Boolean))], eu = ns[0] || '', ig = (as.map(a => a.getAttribute('href').match(/^https:\/\/www\.instagram\.com\/([\w.]+)\/?$/)).find(Boolean) || [])[1] || '';
  return { zap: bonito(eu), insta: '@' + ig, email: ($('.links a[href^="mailto:"]', d)?.getAttribute('href') || '').slice(7), capa: { oque: t('.abre p span'), onde: t('.abre p span+span') }, guiaT: t('.links h2'),
    guia: as.map((a, i) => ({ id: 'g' + i, on: true, titulo: t('b', a), desc: t('.t span', a), foto: $('img', a)?.getAttribute('data-src') || '', msg: '', url: '', ...lePara(a.getAttribute('href'), eu, ig) })),
    area: { a: t('.area h2'), b: t('.area h2+h2'), nota: t('.area p') }, voz: { texto: t('.voz blockquote') },
    fim: { titulo: t('.fim h2'), texto: t('.fim p'), endereco: $('.fim address', d).innerHTML.split(/<br\s*\/?>/).map(limpo).join('\n'), botao: t('.fim a'), msg: new URL($('.fim a', d).getAttribute('href')).searchParams.get('text') || '' }, fotos: {} };
}
/* ---- o que muda na pagina: a mesma funcao serve para a previa e para publicar */
const some = (e, s) => { e.style.display = s ? 'none' : ''; };
function aplica(d, e) {
  const q = s => $(s, d), tx = (s, t) => { const x = q(s); if (limpo(x.textContent) !== limpo(t)) x.textContent = limpo(t); };
  const acende = (b, t) => { const pal = limpo(t).split(' '); if (limpo(b.textContent) === pal.join(' ')) return; if (!$('span', b)) return void (b.textContent = pal.join(' ')); b.textContent = ''; pal.forEach((p, i) => { const x = d.createElement('span'); x.className = 'on'; x.textContent = p; b.append(i ? ' ' : '', x); }); };
  /* refaz uma lista na ordem do painel, guardando o que ja existe */
  const ordena = (U, ls, p, mb) => { [...U.children].forEach((x, i) => x.dataset.id ||= p + i); if (ls.length && [...U.children].map(x => x.dataset.id).join() !== ls.map(l => l.id).join()) { const T = [...U.children], m = T.find(mb) || T[0]; U.replaceChildren(...ls.map(l => { let x = T.find(y => y.dataset.id === l.id); if (!x) { x = m.cloneNode(true); x.classList.add('on'); $('img', x)?.removeAttribute('style'); } x.dataset.id = l.id; return x; })); } };
  tx('.abre p span', e.capa.oque); tx('.abre p span+span', e.capa.onde); tx('.links h2', e.guiaT);
  const G = q('.links ul'), gs = e.guia.filter(l => l.on && limpo(l.titulo)); ordena(G, gs, 'g', () => true);
  gs.forEach((l, i) => { const x = G.children[i], a = $('a', x), im = $('img', a), b = $('b', a), sp = $('.t span', a), u = destino(l), nova = /^data:/.test(l.foto); x.classList.toggle('video', ehVideo(u)); $('.t i', a).textContent = `Art. ${i + 1}º`; if (limpo(b.textContent) !== limpo(l.titulo)) b.textContent = limpo(l.titulo); if (limpo(sp.textContent) !== limpo(l.desc)) sp.textContent = limpo(l.desc); some(sp, !limpo(l.desc)); u ? a.setAttribute('href', u) : a.removeAttribute('href');
    if ((im.getAttribute('src') || im.dataset.src || '') !== l.foto) { im.removeAttribute('data-src'); l.foto ? im.src = l.foto : im.removeAttribute('src'); } im.classList.toggle('livre', nova); });
  some(q('.links'), !gs.length);
  $$('.area h2', d).forEach((x, i) => { const s = limpo(e.area[i ? 'b' : 'a']); if (limpo(x.textContent) !== s) x.textContent = s; some(x, !s); }); tx('.area p', e.area.nota); some(q('.area'), !limpo(e.area.a) && !limpo(e.area.b));
  acende(q('.voz blockquote'), e.voz.texto); some(q('.voz'), !limpo(e.voz.texto));
  q('.fim address').replaceChildren(...linhas(e.fim.endereco).flatMap((x, i) => i ? [d.createElement('br'), x] : [x]));
  tx('.fim h2', e.fim.titulo); tx('.fim p', e.fim.texto); tx('.fim a', e.fim.botao); const fa = q('.fim a'), fu = falar(e.fim.msg); fu ? fa.setAttribute('href', fu) : fa.removeAttribute('href');
  for (const [k, s] of Object.entries(FOTOS)) { const im = q(s), f = e.fotos[k]; im.classList.toggle('livre', !!f); if (f) $('source', im.parentNode)?.remove(); if (f && im.getAttribute('src') !== f) { im.removeAttribute('data-src'); im.src = f; } }
}
const FOTOS = { capa: '.abre img' };

/* ---- previa */
const fr = $('#previa iframe'); let forma = '', pronta = false, ped;
const formaDe = e => Object.keys(e.fotos).join();
function previa() {
  clearTimeout(ped); ped = setTimeout(() => {
    if (pronta && forma === formaDe(D)) return aplica(fr.contentDocument, D);
    const y = pronta ? fr.contentWindow.scrollY : 0, d = new DOMParser().parseFromString(BASE, 'text/html'); if (!window.PAGINA) d.head.prepend(Object.assign(d.createElement('base'), { href: new URL('../', location.href).href })); aplica(d, D); forma = formaDe(D); pronta = false;
    fr.onload = () => { pronta = true; const w = fr.contentWindow; w.scrollTo({ top: y, behavior: 'instant' }); fr.contentDocument.addEventListener('click', ev => { const a = ev.target.closest('a'); if (a) ev.preventDefault(); }); };
    fr.srcdoc = '<!doctype html>' + d.documentElement.outerHTML.replace("'js chega'", "'js'");
  }, 120);
}
const mostra = s => { if (!pronta) return; const F = fr.contentDocument; const e = $(s, F); if (e) { const w = fr.contentWindow; w.scrollTo({ top: Math.max(0, e.getBoundingClientRect().top + w.scrollY - w.innerHeight * .2), behavior: 'smooth' }); } };

/* ---- guardar e publicar */
const mudou = () => JSON.stringify(D) !== JSON.stringify(PUB);
function guarda(volta) { try { localStorage.setItem(CH, JSON.stringify({ D, PUB })); } catch { avisa('Esta foto é grande demais para a demonstração. Escolha outra.'); volta?.(); return false; } estado(); previa(); return true; }
function estado() { const m = mudou(); $('#publicar').disabled = !m; $('#estado').textContent = m ? 'Falta publicar' : 'Tudo publicado'; $('#estado').classList.toggle('muda', m); const r = $('.rodape'); if (r) r.hidden = !m; }
let ta; function avisa(t, b, f) { const a = $('#aviso'), bt = $('button', a); $('span', a).textContent = t; bt.hidden = !b; bt.textContent = b || ''; bt.onclick = () => { a.hidden = true; f?.(); }; a.hidden = false; clearTimeout(ta); ta = setTimeout(() => a.hidden = true, b ? 7000 : 3800); }

/* ---- pecas da tela */
const campo = (nome, o, k, x = {}) => { const i = x.area ? el('textarea', { rows: 2, maxLength: x.max || 220, value: o[k] || '' }) : el('input', { type: x.tipo || 'text', inputMode: x.teclado, maxLength: x.max || 80, value: o[k] || '', placeholder: x.ex || '', autocomplete: 'off', autocapitalize: x.cru ? 'none' : null }); const cresce = () => { if (x.area) { i.style.height = 'auto'; i.style.height = i.scrollHeight + 3 + 'px'; } }; i.oninput = () => { o[k] = i.value; cresce(); x.muda?.(); guarda(); }; if (x.foco) i.onfocus = () => mostra(x.foco); requestAnimationFrame(cresce); return el('label', { className: 'c' }, nome, x.dica && el('small', {}, ' ' + x.dica), i); };
function leva(l, muda, foco) {
  const cx = el('div'), sel = el('select', {}, ...[['zap', 'Meu WhatsApp'], ['perfil', 'Meu Instagram'], ['email', 'Meu e-mail'], ['site', 'Outro endereço']].map(([v, t]) => el('option', { value: v, textContent: t, selected: l.para === v }))), ex = el('div');
  const pinta = () => { ex.replaceChildren(); if (whats(l)) { const k = 'zap', d = el('p', { className: 'dica erro' }), s = () => { d.hidden = !!zap(D[k]); d.textContent = 'Escreva o número com DDD.'; }; ex.append(campo('Seu WhatsApp', D, k, { teclado: 'tel', ex: '38 99999-9999', dica: 'vale para todos os links', muda: () => { s(); muda(); } }), d, campo('Mensagem que já chega escrita', l, 'msg', { area: 1, max: 160 })); s(); }
    if (l.para === 'email') { const d = el('p', { className: 'dica erro' }), s = () => { d.hidden = !!mail(); d.textContent = 'Escreva o e-mail completo.'; }; ex.append(campo('Seu e-mail', D, 'email', { teclado: 'email', cru: 1, max: 120, dica: 'vale para todos os links', muda: () => { s(); muda(); } }), d); s(); }
    if (l.para === 'insta' || l.para === 'perfil') ex.append(campo('Seu Instagram', D, 'insta', { cru: 1, dica: 'vale para todos os links', muda })); if (l.para === 'site') { const d = el('p', { className: 'dica erro' }), s = () => { d.hidden = !!site(l.url); d.textContent = 'Cole o endereço completo, como www.seusite.com.br'; }; ex.append(campo('Endereço', l, 'url', { teclado: 'url', cru: 1, max: 400, ex: 'Cole aqui', muda: () => { s(); muda(); } }), d); s(); } };
  sel.onchange = () => { l.para = sel.value; pinta(); muda(); guarda(); }; pinta(); cx.append(el('label', { className: 'c' }, 'Quando a pessoa tocar, abre', sel), ex); return cx;
}
const FT0 = { capa: '../img/abre-cel.webp' }, ftSrc = k => D.fotos[k] || (window.FOTOS0 || FT0)[k];
const abreFoto = async (a, lado, minimo) => { const b = await createImageBitmap(a, { imageOrientation: 'from-image' }); if (Math.min(b.width, b.height) < minimo) avisa('Foto pequena: pode ficar borrada. Prefira a original, tirada da galeria.'); const s = Math.min(1, lado / Math.max(b.width, b.height)), c = el('canvas', { width: Math.round(b.width * s), height: Math.round(b.height * s) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .87); };
function troca(rotulo, atual, poe, foco, lado, minimo, cl) {
  const im = el('img', { alt: 'Imagem atual', className: cl || '' }), i = el('input', { type: 'file', accept: 'image/*', ariaLabel: rotulo }), v = () => { const u = atual(); im.hidden = !u; if (u) im.src = u; };
  i.onchange = async () => { const a = i.files[0]; if (!a) return; try { const nova = await abreFoto(a, lado, minimo), volta = poe(nova); v(); guarda(() => { volta(); v(); }); setTimeout(() => mostra(foco), 900); } catch { avisa('Não consegui abrir esta foto. Tente outra.'); } i.value = ''; }; v();
  return el('div', { className: 'foto' }, im, el('label', { className: 'linha' }, rotulo, i));
}
const naTopo = () => { $('.perfil img').src = ftSrc('capa'); };
const foto = (k, foco) => troca('Trocar a foto', () => ftSrc(k), n => { const antes = D.fotos[k]; D.fotos[k] = n; if (k === 'capa') naTopo(); return () => { antes ? D.fotos[k] = antes : delete D.fotos[k]; if (k === 'capa') naTopo(); }; }, foco, 1600, 900);
/* a imagem de cada link: a que ja esta na pagina ou a que ela escolher */
const mini = l => !l.foto ? '' : /^data:/.test(l.foto) ? l.foto : window.MINIS?.[l.foto] || '../' + l.foto;
const imagem = (l, r, foco) => troca(l.foto ? 'Trocar a imagem' : 'Escolher a imagem', () => mini(l), n => { const antes = l.foto; l.foto = n; r(); return () => { l.foto = antes; r(); }; }, foco, 900, 500, 'rec');
/* lista que arrasta: serve para os links e para as palavras */
function lista(arr, op) {
  const cx = el('div', { className: 'lista' });
  const pinta = () => cx.replaceChildren(...arr.map(cartao));
  function cartao(l) {
    const b = el('b'), s = el('span'), mi = op.mini && el('img', { className: 'mini', alt: '', draggable: false }), r = () => { if (mi) { const u = mini(l); mi.classList.toggle('sem', !u); mi.classList.toggle('livre', /^data:/.test(l.foto)); mi.onload = () => { mi.style.objectPosition = mi.naturalWidth > mi.naturalHeight * 2 ? '1% 50%' : ''; }; u ? mi.src = u : mi.removeAttribute('src'); } b.textContent = limpo(l.titulo) || op.vazio; s.textContent = op.resumo(l); s.className = /^Falta/.test(s.textContent) ? 'falta' : ''; }, ck = el('input', { type: 'checkbox', checked: l.on, ariaLabel: 'Mostrar na página' }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: String(abertoId === l.id) }, mi, el('span', { className: 'tx' }, b, s)), peg = el('button', { type: 'button', className: 'pega', ariaLabel: 'Arrastar para mudar a ordem. No teclado, use as setas.' }, PONTOS()), c = el('div', { className: 'carta item' + (l.on ? '' : ' apagado') }, peg, abre, el('label', { className: 'chave' }, ck, el('i')));
    r(); ck.onchange = () => { l.on = ck.checked; c.classList.toggle('apagado', !l.on); guarda(); };
    const dentro = () => el('div', { className: 'dentro' }, ...op.campos(l, r), el('div', { className: 'fim-carta' }, el('button', { type: 'button', className: 'linha apaga', textContent: 'Excluir', onclick: () => { const i = arr.indexOf(l); arr.splice(i, 1); pinta(); guarda(); avisa(op.sai, 'Desfazer', () => { arr.splice(i, 0, l); pinta(); guarda(); }); } }), el('button', { type: 'button', className: 'linha', textContent: 'Pronto', onclick: () => abre.click() })));
    if (abertoId === l.id) c.append(dentro());
    abre.onclick = () => { const era = abertoId === l.id; abertoId = era ? null : l.id; $$('.dentro', cx).forEach(x => x.remove()); $$('.abre', cx).forEach(x => x.setAttribute('aria-expanded', 'false')); if (!era) { c.append(dentro()); abre.setAttribute('aria-expanded', 'true'); mostra(op.foco(l)); } };
    peg.onkeydown = e => { const p = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!p) return; e.preventDefault(); const i = arr.indexOf(l), j = i + p; if (j < 0 || j >= arr.length) return; arr.splice(i, 1); arr.splice(j, 0, l); pinta(); guarda(); $$('.pega', cx)[j].focus(); };
    peg.onpointerdown = e => {
      if (e.button) return; e.preventDefault(); $$('.dentro', cx).forEach(x => x.remove()); abertoId = null; peg.setPointerCapture(e.pointerId);
      const cs = [...cx.children], de = cs.indexOf(c), al = c.offsetHeight + 12, y0 = e.clientY, s0 = scrollY; let para = de, ult = e.clientY, gira; c.classList.add('arrasta'); cs.forEach(x => x !== c && x.classList.add('desliza'));
      const move = () => { const dy = ult - y0 + scrollY - s0; c.style.transform = `translateY(${dy}px)`; para = Math.max(0, Math.min(cs.length - 1, de + Math.round(dy / al))); cs.forEach((x, i) => { if (x !== c) x.style.transform = i > de && i <= para ? `translateY(${-al}px)` : i < de && i >= para ? `translateY(${al}px)` : ''; }); };
      const anda = () => { const v = ult < 110 ? -9 : ult > innerHeight - 90 ? 9 : 0; if (v) { scrollBy(0, v); move(); } gira = requestAnimationFrame(anda); }; gira = requestAnimationFrame(anda);
      peg.onpointermove = m => { ult = m.clientY; move(); }; peg.onpointerup = peg.onpointercancel = () => { cancelAnimationFrame(gira); peg.onpointermove = peg.onpointerup = peg.onpointercancel = null; if (para !== de) { arr.splice(de, 1); arr.splice(para, 0, l); } pinta(); if (para !== de) guarda(); };
    };
    return c;
  }
  pinta(); cx.refaz = pinta; return cx;
}
const simples = (nome, desc, corpo, foco) => { const s = el('span', { textContent: desc() }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: 'false' }, el('b', { textContent: nome }), s), c = el('div', { className: 'carta item simples' }, abre, el('span', { className: 'seta' }, SETA())); abre.onclick = () => { const d = $(':scope>.dentro', c); if (d) { d.remove(); s.textContent = desc(); } else { c.append(el('div', { className: 'dentro' }, ...corpo())); mostra(foco); } abre.setAttribute('aria-expanded', String(!d)); }; return c; };

function monta() {
  const pf = el('button', { type: 'button', className: 'perfil', ariaExpanded: 'false' }, el('img', { src: ftSrc('capa'), alt: '' }), el('div', {}, el('b', { className: 'ass', textContent: 'Dominique Silvério' }), el('span', { textContent: 'Foto e textos da abertura' }))), pc = el('div', { className: 'carta' }, pf);
  pf.onclick = () => { const d = $('.dentro', pc); if (d) d.remove(); else { pc.append(el('div', { className: 'dentro' }, foto('capa', '.abre'), campo('Profissão e inscrição', D.capa, 'oque', { max: 60, foco: '.abre' }), campo('Cidade', D.capa, 'onde', { max: 60, foco: '.abre' }))); mostra('.abre'); } pf.setAttribute('aria-expanded', String(!d)); };
  const noGuia = l => `.links [data-id="${l.id}"]`;
  const links = lista(D.guia, { vazio: 'Link sem título', mini: 1, resumo: l => l.foto ? resumo(l) : 'Falta a imagem', sai: 'Link excluído.', foco: noGuia, campos: (l, r) => [imagem(l, r, noGuia(l)), campo('Título', l, 'titulo', { max: 46, muda: r, foco: noGuia(l) }), campo('Texto pequeno', l, 'desc', { max: 52, dica: 'fica embaixo do título', foco: noGuia(l) }), leva(l, r)] });
  const novo = () => { const l = { id: novoId(), on: true, titulo: '', desc: '', foto: '', msg: '', para: 'site', url: '' }; D.guia.unshift(l); abertoId = l.id; links.refaz(); $('.dentro .c input', links).focus(); guarda(); };
  $('#mesa').replaceChildren(pc, el('div', { className: 'sec' }, el('h2', { textContent: 'Seus links' }), el('span', { className: 'nota', textContent: 'Arraste para mudar a ordem.' })), el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar link', onclick: novo }), links,
    el('details', { className: 'outras' }, el('summary', {}, el('div', {}, el('b', { textContent: 'Outras partes da página' }), el('span', { textContent: 'Títulos, áreas, frase e final' })), SETA()),
      simples('Título dos links', () => limpo(D.guiaT), () => [campo('Título', D, 'guiaT', { max: 36, foco: '.links h2' })], '.links h2'),
      simples('Suas áreas', () => [D.area.a, D.area.b].map(limpo).filter(Boolean).join(' · '), () => [campo('Primeira área', D.area, 'a', { max: 46, foco: '.area' }), campo('Segunda área', D.area, 'b', { max: 46, foco: '.area' }), campo('Texto pequeno', D.area, 'nota', { max: 90, foco: '.area p' })], '.area'),
      simples('A sua frase', () => limpo(D.voz.texto), () => [campo('Frase', D.voz, 'texto', { area: 1, max: 180, foco: '.voz' })], '.voz'),
      simples('Final da página', () => limpo(D.fim.titulo), () => [campo('Título', D.fim, 'titulo', { max: 36, foco: '.fim h2' }), campo('Texto', D.fim, 'texto', { area: 1, max: 160, foco: '.fim p' }), campo('Texto do link', D.fim, 'botao', { max: 40, foco: '.fim a' }), campo('Mensagem que já chega escrita', D.fim, 'msg', { area: 1, max: 160 }), campo('Endereço do escritório', D.fim, 'endereco', { area: 1, max: 160, foco: '.fim address' })], '.fim')),
    el('p', { className: 'rodape', hidden: true }, el('button', { type: 'button', className: 'linha', textContent: 'Descartar mudanças', onclick: () => { const antes = copia(D); D = copia(PUB); abertoId = null; monta(); guarda(); avisa('Mudanças descartadas.', 'Desfazer', () => { D = antes; monta(); guarda(); }); } })));
  estado();
}
$('#publicar').onclick = () => { const falta = l => l.on && (!limpo(l.titulo) || !destino(l)), ruim = D.guia.find(l => falta(l) || l.on && !l.foto); if (ruim) { abertoId = ruim.id; monta(); $('.abre[aria-expanded=true]').scrollIntoView({ block: 'center' }); return avisa(falta(ruim) ? `Falta completar: ${limpo(ruim.titulo) || 'link sem título'}.` : `Falta a imagem de: ${limpo(ruim.titulo)}.`); } const era = PUB; PUB = copia(D); if (guarda(() => { PUB = era; estado(); })) avisa('Publicado! Na demonstração, vale só neste aparelho.'); };
$('#ver').onclick = () => { $('#previa').classList.add('aberta'); history.pushState({ v: 1 }, ''); }; $('#fecha').onclick = () => history.back(); addEventListener('popstate', () => $('#previa').classList.remove('aberta'));
$('#abrir').onclick = async () => {
  $('#abrir').disabled = true; BASE = window.PAGINA || await (await fetch('../index.html')).text(); ORIG = le(BASE); let g; try { g = JSON.parse(localStorage.getItem(CH)); } catch {}
  const ok = g && g.D && g.PUB && Array.isArray(g.D.guia); D = ok ? g.D : copia(ORIG); PUB = ok ? g.PUB : copia(ORIG); $('#entrar').hidden = true; $('#painel').hidden = false; document.body.className = ''; scrollTo(0, 0); monta(); previa();
};
})();
