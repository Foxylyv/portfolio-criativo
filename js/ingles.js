/* Versão em inglês do site. O português fica no index.html e no obras.js;
   aqui só ficam as traduções. Arte nova sem tradução aparece em português. */

const SETA = '<svg viewBox="0 0 120 80" class="seta"><path d="M6 66 C 40 74, 84 58, 108 16" /><path d="M93 20 L108 15 L111 31" /></svg>';

const TEXTOS_EN = {
  m1: 'worlds', m2: 'gallery', m3: 'about', m4: 'say hi!',
  notaEu: 'that\'s me!<br><small>drawn in Krita ✎</small>' + SETA,
  papeis: '<span>I draw</span> <i>✦</i> <span>I model in 3D</span> <i>✦</i> <span>I build worlds</span> <i>✦</i> <span>I make games</span>',
  frase: 'Artist and game developer. Here you\'ll find my drawings, my 3D models and the worlds I\'m creating.',
  verArtes: 'see the art <span>↓</span>',
  selo: 'creative portfolio ✦ art & games ✦ 2026 ✦ ',
  tit1: '<span class="mao">chapter 1</span>Worlds I\'m<br><em>building</em>',
  tit2: '<span class="mao">chapter 2</span>The messy<br><em>gallery</em>',
  dica: 'click any piece to open it ✦ leave a <b>♥</b> on the ones you like',
  sobre: `<span class="mao">chapter 3</span>
      <h2>Who draws<br>all this?</h2>
      <p>I'm Lívia. I love games that feel like a refuge, where you want to stay a little longer.</p>
      <p>I start almost everything on paper (or in Krita), move to Blender and finish inside Unity, until the drawing becomes a place you can walk around.</p>`,
  pocao: 'potion ingredients',
  cafe: 'lots of coffee',
  juntos: 'shall we make something together?',
  rodape: '© Lívia Souza · handmade, with coffee and a little bit of magic ☾',
  curti: 'liked',
};

const CATEGORIAS_EN = {
  tudo: 'all', desenhos: 'drawings', '3d': '3D modeling', jogos: 'games', casas: 'houses', cenarios: 'environments & scenes',
};

const TAGS_EN = {
  autorretrato: 'self-portrait', personagem: 'character', 'ilustração': 'illustration', 'cenário': 'environment',
  estudo: 'study', 'esboço': 'sketch', casa: 'house', interior: 'interior', cena: 'scene',
  'pós-apocalipse': 'post-apocalyptic', 'vegetação': 'vegetation', 'decoração': 'decorating',
  'jogo web': 'web game', 'design de peças': 'piece design',
};

const OBRAS_EN = {
  eu: ['ME', 'A witchy self-portrait: moon hat, a grimoire under my arm and my little ghost cat for company.'],
  osgatos: ['The cats', 'Two cats and a stolen feast. This is where the idea for Cats & Mice was born.'],
  damon: ['Damon Cat', 'A witch cat on a red rug, with lots of brush texture.'],
  ilha: ['The whale island', 'A treehouse on the back of a whale. This drawing became the board of Island Chess.'],
  gardini: ['Gardini', 'A little alien with a flower on its head and a blue dress.'],
  ganso: ['Goose in a vest', 'Character study for the geese café.'],
  flores: ['Loose flowers', 'Shapes and colors with no rules, just to loosen up the hand.'],
  rainha: ['Queen of Blades', 'StarCraft fan art as a magenta silhouette.'],
  hidralisca: ['Hydralisk', 'StarCraft fan art, with volume made from a single color.'],
  logo_gr: ['Cats & Mice logo', 'The game logo, with cat ears and a piece of cheese.'],
  loading_gr: ['Loading screen', 'Cat and mouse staring each other down on the Cats & Mice loading screen.'],
  cabana_frente: ['Café cabin', 'Low-poly wooden cabin with a little porch, lit windows and flower boxes.'],
  cabana_corte: ['Cabin cutaway', 'The same cabin without the roof, to show the rooms inside.'],
  cabana_comodo: ['Second room', 'The new wing of the café, with plank floors and rugs.'],
  sala_jogo: ['Grandma\'s living room', 'The main scene of Cats & Mice: sofa, rug, bookshelf and grandma in the middle.'],
  sala_estante: ['Bookshelf', 'Close-up of the bookshelf in warm afternoon light.'],
  sala_rato: ['The mouse hole', 'The mouse\'s point of view: the side table looks like a building.'],
  rato3d: ['Little mouse', 'A mouse with big pink ears, in three views.'],
  frajola3d: ['Tuxedo cat', 'The grumpy cat of the house, big head and big eyes.'],
  rajado3d: ['Tabby cat', 'The sulky cat, always frowning.'],
  vovo3d: ['Chibi grandma', 'The owner of the house, in a cute version.'],
  pl_sobrevivente: ['Survivor', 'A PLANTAE DIVISION character, in a five-view turnaround.'],
  pl_ruina: ['Ruin with a tree', 'A ruined building with a tree sprouting from the top.'],
  pl_hospital: ['Overgrown hospital', 'A hospital covered in vines.'],
  pl_posto: ['Abandoned gas station', 'A gas station whose roof is turning into a garden.'],
  pl_flor: ['Giant flower', 'Mutant vegetation from the city.'],
  snack_telhado: ['SNACK: the island', 'The café seen from above, with the lake and the woods around it.'],
  snack_cima: ['SNACK: dollhouse', 'The camera goes through the roof so you can decorate the café inside.'],
  snack_ganso: ['SNACK: swimming goose', 'One of the geese taking a break in the lake.'],
  gr_valendo: ['Cats & Mice: go!', 'Three minutes for the mouse to steal the cheese without getting caught.'],
  gr_bote: ['Cats & Mice: the pounce', 'The cat pounces... and the mouse has to run back to its hole.'],
  xadrez_partida: ['Island Chess', 'Chess in the browser, with my island drawing as the background.'],
  xadrez_pecas: ['The island pieces', 'Bird, little house, fox, hat, cauldron and whale: Forest vs. Sea.'],
};

const MUNDOS_EN = {
  'SNACK': ['SNACK', 'a geese café on an island',
    'A cozy game: you run a café on an island, decorate the rooms, make coffee and welcome the locals. All in low-poly 3D, with a dollhouse camera to decorate inside.'],
  'Gatos & Ratos': ['Cats & Mice', 'hide-and-seek in a house full of cats',
    'You are the mouse and need to steal food from grandma\'s house. The cat can be another player on the network. You can blend into the floor by standing still and distract the cats with the TV.', 'Blender · Unity · LAN multiplayer · Krita'],
  'PLANTAE DIVISION': ['PLANTAE DIVISION', 'the city the plants swallowed',
    'A post-apocalyptic city taken over by vegetation. Buildings, strange fauna and a survivor, all modeled in Blender.'],
  'Xadrez da Ilha': ['Island Chess', 'Forest vs. Sea',
    'Chess made from one of my drawings: themed pieces, an AI with 10 levels and a 14-lesson tutorial.'],
};
