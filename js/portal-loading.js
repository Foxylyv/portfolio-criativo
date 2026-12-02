/* Tela de loading do portal: aparece quando o site abre com ?portal (vindo do portal do outro portfólio).
   ~2,4 s carregando (bloquinhos acendem, estrelas são sugadas pro portal), depois "entra" no redemoinho e some. */
(() => {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('portal-entrando')) return;
  const tela = document.getElementById('portalLoading');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // texto no idioma escolhido no site
  if (localStorage.getItem('livia-idioma') === 'en') {
    tela.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
  }

  // estrelinhas sendo sugadas pro centro do portal
  const cv = document.getElementById('plSugado'), g = cv.getContext('2d');
  const CORES = ['255,224,102', '255,140,245', '165,155,255', '191,243,255'];
  let W, H, pts = [], vivo = true;
  const novo = () => {
    const a = Math.random() * Math.PI * 2, r = Math.max(W, H) * (.45 + Math.random() * .3);
    return { a, r, v: .6 + Math.random() * 1.4, t: 1 + Math.random() * 2, cor: CORES[Math.random() * 4 | 0] };
  };
  const medir = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; pts = Array.from({ length: 140 }, novo); };
  medir(); addEventListener('resize', medir);
  (function quadro() {
    if (!vivo) return;
    g.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * .42;
    for (const p of pts) {
      p.r -= p.v * (1 + 260 / (p.r + 20)); p.a += .012 + 2 / (p.r + 40);   // gira mais rápido perto do centro
      if (p.r < 12) Object.assign(p, novo());
      const x = cx + Math.cos(p.a) * p.r, y = cy + Math.sin(p.a) * p.r;
      g.fillStyle = `rgba(${p.cor},${Math.min(1, p.r / 120)})`;
      g.fillRect(x, y, p.t, p.t);   // quadradinhos: combina com o pixel art
    }
    requestAnimationFrame(quadro);
  })();

  // bloquinhos da barra acendendo
  const blocos = [...tela.querySelectorAll('.pl-barra i')];
  const DURACAO = calmo ? 600 : 2400;
  blocos.forEach((b, i) => setTimeout(() => b.classList.add('on'), (i + 1) * DURACAO / blocos.length));

  // entra no portal e revela o site
  setTimeout(() => {
    tela.classList.add('entrando');
    setTimeout(() => tela.classList.add('sumindo'), calmo ? 0 : 1100);
    setTimeout(() => {
      vivo = false; tela.remove(); raiz.classList.remove('portal-entrando');
      history.replaceState(null, '', location.pathname + location.hash);  // tira o ?portal da barra
    }, calmo ? 600 : 1700);
  }, DURACAO + 150);
})();
