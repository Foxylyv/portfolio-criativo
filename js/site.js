(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const porId = Object.fromEntries(OBRAS.map(o => [o.id, o]));

  // rotação "aleatória" mas sempre igual pra cada arte (não muda a cada visita)
  const giro = (id, max) => {
    let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
    return ((Math.abs(h) % 1000) / 1000 * 2 - 1) * max;
  };

  /* ---------- idioma (português / inglês) ---------- */
  let ingles = localStorage.getItem('livia-idioma') === 'en';
  const titulo = o => ingles && OBRAS_EN[o.id] ? OBRAS_EN[o.id][0] : o.tit;
  const texto = o => ingles && OBRAS_EN[o.id] ? OBRAS_EN[o.id][1] : o.txt;
  const cat = c => (ingles ? CATEGORIAS_EN : CATEGORIAS)[c];
  const tag = t => ingles ? (TAGS_EN[t] || t) : t;
  const MESES = { pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
                  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  const quando = d => { if (!d) return ''; const [a, m] = d.split('-'); return `${MESES[ingles ? 'en' : 'pt'][m - 1]} ${a}`; };
  const textosPT = {};
  document.querySelectorAll('[data-t]').forEach(el => { textosPT[el.dataset.t] = el.innerHTML; });

  /* ---------- curtidas (ficam salvas no navegador) ---------- */
  const CURT = 'livia-curtidas';
  const curtidas = new Set(JSON.parse(localStorage.getItem(CURT) || '[]'));
  function curtir(id) {
    curtidas.has(id) ? curtidas.delete(id) : curtidas.add(id);
    localStorage.setItem(CURT, JSON.stringify([...curtidas]));
    document.querySelectorAll(`[data-cor="${id}"]`).forEach(pintarCor);
    if (aberto === id) pintarCor($('#cxCor'), id);
  }
  function pintarCor(btn, id = btn.dataset.cor) {
    btn.classList.toggle('on', curtidas.has(id));
    btn.querySelector('span').textContent = curtidas.has(id) ? (ingles ? TEXTOS_EN.curti : 'curti') : '';
  }

  /* ---------- mundos ---------- */
  const montarMundos = () => $('#listaMundos').innerHTML = MUNDOS.map((m, i) => {
    const [nome, sub, txt, ferr = m.ferramentas] = ingles && MUNDOS_EN[m.nome] ? MUNDOS_EN[m.nome] : [m.nome, m.sub, m.txt];
    return `
    <article class="mundo f-${m.forma} ${i % 2 ? 'dir' : ''}" style="--cor:${m.cor}">
      <div class="mundo-fotos">
        ${m.fotos.map((f, j) => `<button class="mf mf${j}" data-abrir="${f}" style="--r:${giro(f, 7).toFixed(1)}deg">
          <img src="img/${porId[f].img}" alt="${titulo(porId[f])}" loading="lazy"></button>`).join('')}
      </div>
      <div class="mundo-txt">
        <span class="mundo-num">0${i + 1}</span>
        <h3>${nome}</h3>
        <p class="mao sub">${sub}</p>
        <p>${txt}</p>
        <p class="ferr">${ferr}${m.desde ? `<time datetime="${m.desde}">${ingles ? 'since' : 'desde'} ${quando(m.desde)}</time>` : ''}</p>
        ${m.link ? `<a class="btn-blob mini" href="${m.link}" target="_blank" rel="noopener">${ingles ? 'play now' : 'jogar agora'} ↗</a>` : ''}
      </div>
    </article>`;
  }).join('');

  /* ---------- galeria ---------- */
  let filtro = 'tudo';
  const montarFiltros = () => $('#filtros').innerHTML = Object.keys(CATEGORIAS).map(k =>
    `<button role="tab" data-filtro="${k}" style="--r:${giro(k, 6).toFixed(1)}deg" class="${k === filtro ? 'on' : ''}">${cat(k)}</button>`).join('');

  const visiveis = () => OBRAS.filter(o => filtro === 'tudo' || o.cat.includes(filtro));

  function montarMural() {
    const lista = visiveis();
    $('#mural').innerHTML = lista.map((o, i) => {
      const fita = i % 3 === 0 ? `<span class="fita-crepe" style="--r:${giro(o.id + 'f', 25).toFixed(0)}deg"></span>` : '';
      return `<figure class="obra ${o.destaque ? 'destaque' : ''} ${o.cat[0]}" data-selo="${ingles ? 'featured ✦' : 'destaque ✦'}" style="--r:${giro(o.id, 3.2).toFixed(2)}deg;--d:${(i % 12) * 40}ms">
        ${fita}
        <button class="obra-img" data-abrir="${o.id}"><img src="img/${o.img}" alt="${titulo(o)}" loading="lazy"></button>
        <figcaption><b>${titulo(o)}</b><small>${o.cat.map(cat).join(' · ')}</small><time datetime="${o.data}">${quando(o.data)}</time></figcaption>
        <button class="coracao" data-cor="${o.id}" aria-label="${ingles ? 'Like' : 'Curtir'} ${titulo(o)}">♥ <span></span></button>
      </figure>`;
    }).join('');
    document.querySelectorAll('#mural [data-cor]').forEach(b => pintarCor(b));
  }

  /* troca o idioma e redesenha o que vem dos dados */
  let jaMontou = false;
  // depois da 1ª montagem, o que é redesenhado já aparece (sem esperar a animação de rolar)
  const mostrarTudo = () => document.querySelectorAll('.mundo, .obra').forEach(el => el.classList.add('visto'));
  function aplicarIdioma() {
    document.documentElement.lang = ingles ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-t]').forEach(el => {
      el.innerHTML = ingles ? (TEXTOS_EN[el.dataset.t] ?? textosPT[el.dataset.t]) : textosPT[el.dataset.t];
    });
    const b = $('#idioma');
    b.textContent = ingles ? 'PT' : 'EN';
    b.setAttribute('aria-label', ingles ? 'Mudar para português' : 'Switch to English');
    montarMundos(); montarFiltros(); montarMural();
    if (jaMontou) mostrarTudo();
    jaMontou = true;
    if (aberto) abrir(aberto);
  }
  $('#idioma').addEventListener('click', () => {
    ingles = !ingles; localStorage.setItem('livia-idioma', ingles ? 'en' : 'pt');
    aplicarIdioma();
  });

  $('#filtros').addEventListener('click', e => {
    const b = e.target.closest('[data-filtro]'); if (!b) return;
    filtro = b.dataset.filtro;
    document.querySelectorAll('#filtros button').forEach(x => x.classList.toggle('on', x === b));
    montarMural(); mostrarTudo();
  });

  /* ---------- lightbox ---------- */
  let aberto = null, listaCx = OBRAS;
  const cx = $('#caixa');
  function abrir(id) {
    const o = porId[id]; if (!o) return;
    listaCx = visiveis().some(v => v.id === id) ? visiveis() : OBRAS;
    aberto = id;
    $('#cxImg').src = 'img/' + o.img; $('#cxImg').alt = titulo(o);
    $('#cxTit').textContent = titulo(o);
    $('#cxTxt').textContent = texto(o);
    $('#cxData').textContent = quando(o.data); $('#cxData').dateTime = o.data || '';
    $('#cxCat').textContent = o.cat.map(cat).join(' · ');
    $('#cxTags').innerHTML = o.tags.map(t => `<li>${tag(t)}</li>`).join('');
    pintarCor($('#cxCor'), id);
    cx.hidden = false; document.body.classList.add('travado');
    cx.querySelector('.caixa-fechar').focus({ preventScroll: true });
  }
  function fechar() { cx.hidden = true; aberto = null; document.body.classList.remove('travado'); }
  function passo(d) {
    const i = listaCx.findIndex(o => o.id === aberto);
    abrir(listaCx[(i + d + listaCx.length) % listaCx.length].id);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-abrir]'); if (a) return abrir(a.dataset.abrir);
    const c = e.target.closest('[data-cor]'); if (c) return curtir(c.dataset.cor);
    if (e.target.closest('[data-fechar]') || e.target === cx) fechar();
  });
  $('#cxCor').addEventListener('click', () => aberto && curtir(aberto));
  $('#cxAnt').addEventListener('click', () => passo(-1));
  $('#cxProx').addEventListener('click', () => passo(1));
  document.addEventListener('keydown', e => {
    if (cx.hidden) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') passo(-1);
    if (e.key === 'ArrowRight') passo(1);
  });

  aplicarIdioma();

  /* ---------- céu estrelado ---------- */
  const cv = $('#estrelas'), ctx = cv.getContext('2d');
  let est = [];
  function ceu() {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    est = Array.from({ length: Math.round(innerWidth * innerHeight / 5500) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: (Math.random() * 1.3 + .3) * devicePixelRatio, f: Math.random() * 6.28, v: Math.random() * .02 + .005,
      c: Math.random() < .15 ? '255,170,220' : Math.random() < .2 ? '255,224,140' : '230,220,255',
    }));
  }
  function brilhar() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const s of est) {
      s.f += s.v; const a = .35 + Math.sin(s.f) * .35;
      ctx.fillStyle = `rgba(${s.c},${a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill();
    }
    if (!calmo) requestAnimationFrame(brilhar);
  }
  ceu(); brilhar(); addEventListener('resize', ceu);

  /* ---------- onda de constelação (mesmo efeito do fundo do portfólio antigo:
     pontinhos e estrelas ligados por linhas, que se ligam ao mouse) ---------- */
  const PALETAS = {
    noite: ['255,224,102', '246,181,226', '165,155,255', '191,243,255'],
    fantasma: ['191,243,255', '165,155,255', '255,255,255'],
    magia: ['255,31,168', '246,181,226', '255,224,102'],
  };
  /* cada <canvas class="constelacao"> vira uma onda; ajustes pelo HTML:
     data-sentido="-1" (anda pra esquerda), data-ondas="3" (quantas curvas), data-paleta="fantasma" */
  document.querySelectorAll('canvas.constelacao').forEach(c => {
    const g2 = c.getContext('2d');
    const CORES = PALETAS[c.dataset.paleta] || PALETAS.noite;
    const sentido = Number(c.dataset.sentido || 1);
    const ondas = Number(c.dataset.ondas || 3);
    const fase = Math.random() * 6.28;
    let W, H, pts = [], mouse = null, ativo = false, t = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    function medir() {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr; g2.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = Array.from({ length: Math.round(W / 11) }, () => ({
        x: Math.random() * W, off: (Math.random() * 2 - 1), v: .25 + Math.random() * .45,
        r: 1.2 + Math.random() * 2.4, estrela: Math.random() < .22, f: Math.random() * 6.28,
        cor: CORES[Math.random() * CORES.length | 0],
      }));
    }
    const ondaY = (x, tt) => H / 2 + Math.sin(x / W * Math.PI * ondas + tt + fase) * H * .22 + Math.sin(x / W * Math.PI * (ondas * 2 + 1) - tt * 1.3) * H * .06;
    function estrela(x, y, r) {
      g2.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r * 1.6;
        g2.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      g2.closePath(); g2.fill();
    }
    function quadro() {
      t += .006;
      g2.clearRect(0, 0, W, H);
      for (const p of pts) {
        if (!calmo) { p.x += p.v * sentido; if (p.x > W + 10) p.x = -10; if (p.x < -10) p.x = W + 10; p.f += .03; }
        p.y = ondaY(p.x, t) + p.off * H * .16 * (.7 + .3 * Math.sin(p.f));
      }
      // linhas entre vizinhos
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 4900) {
          g2.strokeStyle = `rgba(246,181,226,${(1 - d / 4900) * .35})`; g2.lineWidth = 1;
          g2.beginPath(); g2.moveTo(a.x, a.y); g2.lineTo(b.x, b.y); g2.stroke();
        }
      }
      // "puxar" pro mouse (grab)
      if (mouse) for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 160) {
          g2.strokeStyle = `rgba(255,224,102,${(1 - d / 160) * .7})`; g2.lineWidth = 1.2;
          g2.beginPath(); g2.moveTo(p.x, p.y); g2.lineTo(mouse.x, mouse.y); g2.stroke();
        }
      }
      for (const p of pts) {
        g2.fillStyle = `rgba(${p.cor},${.55 + .35 * Math.sin(p.f)})`;
        if (p.estrela) estrela(p.x, p.y, p.r);
        else { g2.beginPath(); g2.arc(p.x, p.y, p.r, 0, 6.28); g2.fill(); }
      }
      if (ativo && !calmo) requestAnimationFrame(quadro);
    }
    medir(); quadro();
    addEventListener('resize', () => { medir(); quadro(); });
    addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      mouse = (e.clientY > r.top - 40 && e.clientY < r.bottom + 40) ? { x: e.clientX - r.left, y: e.clientY - r.top } : null;
      if (calmo) quadro();
    });
    // só anima enquanto a onda está na tela
    new IntersectionObserver(([e]) => {
      const antes = ativo; ativo = e.isIntersecting;
      if (ativo && !antes && !calmo) requestAnimationFrame(quadro);
    }).observe(c);
  });

  /* ---------- gatinho fantasma que segue o mouse ---------- */
  const g = $('#fantasma');
  if (!calmo && matchMedia('(pointer:fine)').matches) {
    let mx = innerWidth * .7, my = innerHeight * .4, gx = mx, gy = my, t = 0;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; g.classList.add('vivo'); });
    (function voar() {
      t += .05; gx += (mx + 40 - gx) * .06; gy += (my - 70 - gy) * .06;
      g.style.transform = `translate(${gx}px,${gy + Math.sin(t) * 8}px) scaleX(${mx + 40 < gx ? -1 : 1})`;
      requestAnimationFrame(voar);
    })();
  }

  /* ---------- faíscas ao passar sobre o EU ---------- */
  const heroEu = $('#heroEu');
  let ultima = 0;
  heroEu.addEventListener('pointermove', e => {
    if (calmo || e.timeStamp - ultima < 45) return; ultima = e.timeStamp;
    const s = document.createElement('i');
    s.className = 'faisca'; s.textContent = ['✦', '✧', '☾', '⋆', '♥'][Math.random() * 5 | 0];
    const r = heroEu.getBoundingClientRect();
    s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px';
    s.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    heroEu.appendChild(s); setTimeout(() => s.remove(), 1000);
  });

  /* ---------- parallax leve no hero ---------- */
  if (!calmo) addEventListener('scroll', () => {
    const y = scrollY;
    document.documentElement.style.setProperty('--rolar', y);
  }, { passive: true });

  /* ---------- aparecer ao rolar ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
  }), { threshold: .12 });
  const vigiar = () => document.querySelectorAll('.mundo, .obra, .livro, .titulo-sec').forEach(el => io.observe(el));
  vigiar();
  new MutationObserver(vigiar).observe($('#mural'), { childList: true });
  new MutationObserver(vigiar).observe($('#listaMundos'), { childList: true });
  /* abrir já na seção do link (#galeria etc.) mesmo com as imagens ainda carregando */
  addEventListener('load', () => {
    const alvo = location.hash && document.querySelector(location.hash);
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' });
  });
})();
