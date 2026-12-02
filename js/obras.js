/* Tudo que aparece no site sai daqui.
   Pra pôr uma arte nova: coloque a imagem em img/ e acrescente uma linha em OBRAS.
   cat: desenhos | 3d | jogos | casas | cenarios   (pode ter mais de uma)
   data: 'AAAA-MM' (desenhos: data de criação gravada no .kra; 3D/jogos: data do render/print)            */

const CATEGORIAS = {
  tudo:     'tudo',
  desenhos: 'desenhos',
  '3d':     'modelagem 3D',
  jogos:    'jogos',
  casas:    'casas',
  cenarios: 'cenários & cenas',
};

const OBRAS = [
  { id: 'eu', data: '2026-12', img: 'eu_melhorado.webp', tit: 'EU', cat: ['desenhos'], destaque: true,
    txt: 'Autorretrato de bruxinha: chapéu de lua, grimório debaixo do braço e meu gatinho fantasma de companhia.',
    tags: ['Krita', 'autorretrato', 'personagem'] },

  // ---------- desenhos ----------
  { id: 'osgatos', data: '2026-03', img: 'osgatos.jpg', tit: 'Os gatos', cat: ['desenhos'],
    txt: 'Dois gatos e um banquete roubado. Foi daqui que nasceu a ideia do Gatos & Ratos.', tags: ['Krita', 'ilustração'] },
  { id: 'damon', data: '2026-03', img: 'damon.jpg', tit: 'Damon Cat', cat: ['desenhos'],
    txt: 'Um gato bruxo num tapete vermelho, com muita textura de pincel.', tags: ['Krita', 'personagem'] },
  { id: 'ilha', data: '2025-11', img: 'ilha.jpg', tit: 'A ilha da baleia', cat: ['desenhos', 'cenarios'],
    txt: 'Uma casinha-árvore nas costas de uma baleia. Esse desenho virou o cenário do Xadrez da Ilha.', tags: ['Krita', 'cenário'] },
  { id: 'gardini', data: '2026-03', img: 'gardini.jpg', tit: 'Gardini', cat: ['desenhos'],
    txt: 'Um alienzinho com flor na cabeça e vestido azul.', tags: ['Krita', 'personagem'] },
  { id: 'ganso', data: '2026-09', img: 'ganso.jpg', tit: 'Ganso de colete', cat: ['desenhos'],
    txt: 'Estudo de personagem pra cafeteria de gansos.', tags: ['Krita', 'personagem'] },
  { id: 'flores', data: '2026-04', img: 'flores.jpg', tit: 'Flores soltas', cat: ['desenhos'],
    txt: 'Formas e cores sem compromisso, pra soltar a mão.', tags: ['Krita', 'estudo'] },
  { id: 'rainha', data: '2026-03', img: 'rainha.jpg', tit: 'Rainha das Lâminas', cat: ['desenhos'],
    txt: 'Fan art de StarCraft em silhueta magenta.', tags: ['Krita', 'fan art'] },
  { id: 'hidralisca', data: '2026-03', img: 'hidralisca.jpg', tit: 'Hidralisca', cat: ['desenhos'],
    txt: 'Fan art de StarCraft, com volume feito só com uma cor.', tags: ['Krita', 'fan art'] },
  { id: 'logo_gr', data: '2026-11', img: 'logo_gr.jpg', tit: 'Logo Gatos & Ratos', cat: ['desenhos', 'jogos'],
    txt: 'Logo do jogo, com orelhinhas de gato e um queijo.', tags: ['Krita', 'logo'] },
  { id: 'loading_gr', data: '2026-11', img: 'loading_gr.jpg', tit: 'Tela de carregamento', cat: ['desenhos', 'jogos'],
    txt: 'Gato e rato se encarando na tela de loading do Gatos & Ratos.', tags: ['Krita', 'UI'] },

  // ---------- 3D: casas ----------
  { id: 'cabana_frente', data: '2026-11', img: 'cabana_frente.jpg', tit: 'Cabana-café', cat: ['3d', 'casas'],
    txt: 'Cabana de madeira low-poly com varandinha, janelas acesas e floreiras.', tags: ['Blender', 'low-poly', 'casa'] },
  { id: 'cabana_corte', data: '2026-11', img: 'cabana_corte.jpg', tit: 'Cabana em corte', cat: ['3d', 'casas', 'cenarios'],
    txt: 'A mesma cabana sem o telhado, pra mostrar os cômodos lá dentro.', tags: ['Blender', 'interior'] },
  { id: 'cabana_comodo', data: '2026-11', img: 'cabana_comodo.jpg', tit: 'Segundo cômodo', cat: ['3d', 'casas'],
    txt: 'A ala nova da cafeteria, com piso de tábua e tapetes.', tags: ['Blender', 'interior'] },

  // ---------- 3D: cenas ----------
  { id: 'sala_jogo', data: '2026-11', img: 'sala_jogo.jpg', tit: 'A sala da vovó', cat: ['3d', 'cenarios'],
    txt: 'Cena principal do Gatos & Ratos: sofá, tapete, estante e a vovó no meio.', tags: ['Blender', 'Unity', 'cena'] },
  { id: 'sala_estante', data: '2026-11', img: 'sala_estante.jpg', tit: 'Estante de livros', cat: ['3d', 'cenarios'],
    txt: 'Close da estante, com a luz quente da tarde.', tags: ['Blender', 'props'] },
  { id: 'sala_rato', data: '2026-11', img: 'sala_rato.jpg', tit: 'A toca do rato', cat: ['3d', 'cenarios'],
    txt: 'Ponto de vista do rato: a mesinha parece um prédio.', tags: ['Blender', 'cena'] },

  // ---------- 3D: personagens ----------
  { id: 'rato3d', data: '2026-11', img: 'rato3d.jpg', tit: 'Ratinho', cat: ['3d'],
    txt: 'Ratinho de orelhonas rosas, em três vistas.', tags: ['Blender', 'personagem'] },
  { id: 'frajola3d', data: '2026-11', img: 'frajola3d.jpg', tit: 'Gato frajola', cat: ['3d'],
    txt: 'O gato bravo da casa, cabeçudo e de olhões.', tags: ['Blender', 'personagem'] },
  { id: 'rajado3d', data: '2026-11', img: 'rajado3d.jpg', tit: 'Gato rajado', cat: ['3d'],
    txt: 'O gato emburrado, sempre de cara fechada.', tags: ['Blender', 'personagem'] },
  { id: 'vovo3d', data: '2026-11', img: 'vovo3d.jpg', tit: 'Vovó chibi', cat: ['3d'],
    txt: 'A dona da casa, em versão fofinha.', tags: ['Blender', 'personagem'] },
  { id: 'pl_sobrevivente', data: '2026-11', img: 'pl_sobrevivente.jpg', tit: 'Sobrevivente', cat: ['3d'],
    txt: 'Personagem de PLANTAE DIVISION, num turnaround de cinco vistas.', tags: ['Blender', 'personagem'] },

  // ---------- 3D: cenários (Plantae) ----------
  { id: 'pl_ruina', data: '2026-11', img: 'pl_ruina.jpg', tit: 'Ruína com árvore', cat: ['3d', 'cenarios', 'casas'],
    txt: 'Prédio em ruína com uma árvore brotando do topo.', tags: ['Blender', 'pós-apocalipse'] },
  { id: 'pl_hospital', data: '2026-11', img: 'pl_hospital.jpg', tit: 'Hospital tomado', cat: ['3d', 'cenarios', 'casas'],
    txt: 'Hospital coberto de trepadeiras.', tags: ['Blender', 'pós-apocalipse'] },
  { id: 'pl_posto', data: '2026-11', img: 'pl_posto.jpg', tit: 'Posto abandonado', cat: ['3d', 'cenarios'],
    txt: 'Posto de gasolina com o teto virando jardim.', tags: ['Blender', 'pós-apocalipse'] },
  { id: 'pl_flor', data: '2026-11', img: 'pl_flor.jpg', tit: 'Flor gigante', cat: ['3d'],
    txt: 'Vegetação mutante da cidade.', tags: ['Blender', 'vegetação'] },

  // ---------- jogos ----------
  { id: 'snack_telhado', data: '2026-11', img: 'snack_telhado.jpg', tit: 'SNACK: a ilha', cat: ['jogos', 'cenarios'],
    txt: 'A cafeteria vista de cima, com o lago e a mata em volta.', tags: ['Unity', '3D'] },
  { id: 'snack_cima', data: '2026-11', img: 'snack_cima.jpg', tit: 'SNACK: casa de boneca', cat: ['jogos', 'casas'],
    txt: 'A câmera atravessa o telhado pra você decorar a cafeteria por dentro.', tags: ['Unity', 'decoração'] },
  { id: 'snack_ganso', data: '2026-11', img: 'snack_ganso.jpg', tit: 'SNACK: ganso nadando', cat: ['jogos', '3d'],
    txt: 'Um dos gansos dando uma pausa no lago.', tags: ['Unity', 'personagem'] },
  { id: 'gr_valendo', data: '2026-11', img: 'gr_valendo.jpg', tit: 'Gatos & Ratos: valendo!', cat: ['jogos'],
    txt: 'Três minutos pro rato roubar o queijo sem ser pego.', tags: ['Unity', 'multiplayer'] },
  { id: 'gr_bote', data: '2026-11', img: 'gr_bote.jpg', tit: 'Gatos & Ratos: o bote', cat: ['jogos'],
    txt: 'O gato dá o bote... e o rato precisa correr pra toca.', tags: ['Unity', 'multiplayer'] },
  { id: 'xadrez_partida', data: '2026-11', img: 'xadrez_partida.jpg', tit: 'Xadrez da Ilha', cat: ['jogos'],
    txt: 'Xadrez no navegador, com o meu desenho da ilha de fundo.', tags: ['HTML', 'JS', 'jogo web'] },
  { id: 'xadrez_pecas', data: '2026-11', img: 'xadrez_pecas.jpg', tit: 'As peças da ilha', cat: ['jogos', 'desenhos'],
    txt: 'Passarinho, casinha, raposa, chapéu, caldeirão e baleia: Floresta contra Mar.', tags: ['SVG', 'design de peças'] },
];

/* Mundos = projetos grandes. "fotos" usa ids de OBRAS. */
const MUNDOS = [
  { nome: 'SNACK', desde: '2026-10', sub: 'cafeteria de gansos numa ilha', forma: 'vidro', cor: '#f2b84b',
    txt: 'Um jogo aconchegante: você cuida de uma cafeteria numa ilha, decora os cômodos, faz café e recebe os moradores. Tudo em 3D low-poly, com câmera de casa de boneca pra decorar por dentro.',
    fotos: ['snack_telhado', 'cabana_frente', 'snack_ganso'], ferramentas: 'Blender · Unity · C# · Krita' },
  { nome: 'Gatos & Ratos', desde: '2026-11', sub: 'esconde-esconde numa casa cheia de gatos', forma: 'polaroid', cor: '#ff5fa2',
    txt: 'Você é o rato e precisa roubar comida da casa da vovó. O gato pode ser outro jogador na rede. Dá pra se camuflar parado no chão e distrair os gatos com a TV.',
    fotos: ['sala_jogo', 'gr_bote', 'frajola3d'], ferramentas: 'Blender · Unity · rede LAN · Krita' },
  { nome: 'PLANTAE DIVISION', desde: '2026-11', sub: 'a cidade que as plantas engoliram', forma: 'rasgado', cor: '#7fd39b',
    txt: 'Uma cidade pós-apocalíptica tomada por vegetação. Prédios, fauna estranha e um sobrevivente, todos modelados no Blender.',
    fotos: ['pl_ruina', 'pl_hospital', 'pl_sobrevivente'], ferramentas: 'Blender · Unity' },
  { nome: 'Xadrez da Ilha', desde: '2026-11', sub: 'Floresta contra Mar', forma: 'recorte', cor: '#7ab8ff',
    txt: 'Xadrez feito a partir de um desenho meu: tem peças temáticas, IA com 10 níveis e um tutorial de 14 lições.',
    fotos: ['xadrez_partida', 'ilha', 'xadrez_pecas'], ferramentas: 'HTML · CSS · JavaScript',
    link: 'https://foxylyv.github.io/xadrez-da-ilha/' },
];
