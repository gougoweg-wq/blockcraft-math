/* BlockCraft Math: first-person voxel quarry. The answer is a block: hit the ore with the right number. */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
var pick = function (a) { return a[rnd(0, a.length - 1)]; };
var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
var GAME_ID = 'blockcraft-math';
var lbar = $('lbar'); var setLoad = function (p) { lbar.style.width = Math.round(p * 100) + '%'; };
setLoad(0.15);

// ---------- strings ----------
var STR = {
  ru: { loading: 'Загрузка мира', noglT: 'Не получилось запустить 3D-графику', noglP: 'Браузер не дал доступ к WebGL. Открой игру в Chrome, Edge или Firefox и включи аппаратное ускорение в настройках браузера.',
    sub: 'математика в шахте', lead: 'На руде выбиты числа. Ударь киркой по блоку с верным ответом, и жила рассыплется в ресурсы. Собери уголь и железо на TNT, взорви стены крепости, сделай алмазную кирку и вскрой сундук.',
    go: 'Копать', hTopic: 'Тема', hLevel: 'Кирка (сложность)', hBiome: 'Мир', jump: 'Прыжок', bench: 'Верстак', close: 'Закрыть (C)', pauseT: 'Пауза', pauseP: 'Время остановлено. Фитили не горят.',
    resume: 'Продолжить', menu: 'Меню', winT: 'Сундук вскрыт', again: 'Ещё раз',
    topics: { add: 'Сложение', sub: 'Вычитание', mul: 'Умножение', div: 'Деление', mixed: 'Смешанное', fractions: 'Дроби', percent: 'Проценты', equations: 'Уравнения' },
    levels: ['Деревянная', 'Каменная', 'Железная'], levelsShort: ['лёгкий', 'средний', 'сложный'],
    biomes: ['Луг', 'Пустыня', 'Тундра'], needStars: 'нужно ★', best: 'Рекорд', stars: 'звёзд всего',
    qTitle: 'Задание', qWood: 'Поленница', qCoal: 'Угольная жила', qIron: 'Железная жила', qDia: 'Алмазная жила', qObs: 'Обсидиан', qHint: 'Подойди к руде с табличкой',
    right: 'Верно!', wrongA: 'Не то. Ответ:', craftBtn: 'Верстак [C]', tntBtn: 'TNT [E]',
    quest: 'Задачи', qRes: 'Добудь', log: 'брёвна', coal: 'уголь', iron: 'железо', diamond: 'алмазы', qTnt: 'Скрафти TNT на верстаке', qWalls: 'Взорви деревянную и каменную стены', qPick: 'Скрафти алмазную кирку', qObsT: 'Разбей обсидиан: 3 верных удара', qChest: 'Открой сундук',
    names: { log: 'Брёвна', coal: 'Уголь', iron: 'Железо', diamond: 'Алмаз', tnt: 'TNT', pick: 'Кирка' },
    rTnt: 'TNT', rPick: 'Алмазная кирка', craft: 'Скрафтить', crafted: 'Скрафчено',
    tStart: 'Найди руду с числами. Крепость в центре.', tStone: 'Это просто камень. Бей по блокам с числами.', tTree: 'Брёвна берём из поленниц с табличкой.',
    tWall: 'Стену киркой не сломать. Поставь TNT (E).', tObsNo: 'Обсидиан не берётся. Нужна алмазная кирка.', tNoTnt: 'Нет TNT. Скрафти на верстаке (C).', tTntWhere: 'Ставь TNT вплотную к стене крепости.',
    tTntObs: 'Обсидиан не боится взрывов. Нужна алмазная кирка.', tFuse: 'Фитиль горит! Отойди!', tBoom: 'Стена пробита!', tCrack: 'Кирпич треснул. Ещё один TNT.', tKnock: 'Тебя отбросило взрывом!',
    tObsCrack: 'Трещина! Ещё', tObsOpen: 'Обсидиан рассыпался! Сундук открыт.', tChestLocked: 'Сначала разбей обсидиан.', tLow: 'Включена облегчённая графика',
    tFree: 'Курсор свободен: тяни мышью, чтобы смотреть. Клик по блоку = удар.', tCombo: 'бонус серии', streak: 'Серия',
    winTxt: function (s) { return 'Верных ударов: ' + s.ok + ' из ' + s.total + '. Время ' + s.time + '.' + (s.rec ? ' Новый рекорд!' : '') + (s.unlock ? ' Открыт новый мир: ' + s.unlock + '!' : '') + ' В сундуке: золото, алмазы и чертёж следующей шахты.'; },
    noTask: 'Здесь пока нет задания', done: 'Добыто' },
  en: { loading: 'Loading the world', noglT: '3D graphics could not start', noglP: 'The browser did not give access to WebGL. Open the game in Chrome, Edge or Firefox and turn on hardware acceleration in the browser settings.',
    sub: 'math in the mine', lead: 'Numbers are carved into the ore. Hit the block with the right answer and the whole vein breaks into loot. Gather coal and iron for TNT, blast the fortress walls, craft a diamond pickaxe and crack the chest.',
    go: 'Dig', hTopic: 'Topic', hLevel: 'Pickaxe (difficulty)', hBiome: 'World', jump: 'Jump', bench: 'Workbench', close: 'Close (C)', pauseT: 'Paused', pauseP: 'The clock is stopped. Fuses are on hold.',
    resume: 'Resume', menu: 'Menu', winT: 'The chest is open!', again: 'Play again',
    topics: { add: 'Addition', sub: 'Subtraction', mul: 'Multiplication', div: 'Division', mixed: 'Mixed', fractions: 'Fractions', percent: 'Percent', equations: 'Equations' },
    levels: ['Wooden', 'Stone', 'Iron'], levelsShort: ['easy', 'medium', 'hard'],
    biomes: ['Meadow', 'Desert', 'Tundra'], needStars: 'need ★', best: 'Best', stars: 'stars total',
    qTitle: 'Task', qWood: 'Log pile', qCoal: 'Coal vein', qIron: 'Iron vein', qDia: 'Diamond vein', qObs: 'Obsidian', qHint: 'Walk up to an ore vein with a sign',
    right: 'Correct!', wrongA: 'Not quite. The answer is', craftBtn: 'Workbench [C]', tntBtn: 'TNT [E]',
    quest: 'Goals', qRes: 'Mine', log: 'logs', coal: 'coal', iron: 'iron', diamond: 'diamonds', qTnt: 'Craft TNT at the workbench', qWalls: 'Blast the wooden and the stone wall', qPick: 'Craft a diamond pickaxe', qObsT: 'Break the obsidian: 3 right hits', qChest: 'Open the chest',
    names: { log: 'Logs', coal: 'Coal', iron: 'Iron', diamond: 'Diamond', tnt: 'TNT', pick: 'Pickaxe' },
    rTnt: 'TNT', rPick: 'Diamond pickaxe', craft: 'Craft', crafted: 'Crafted',
    tStart: 'Find ore with numbers. The fortress is in the middle.', tStone: 'Just stone. Hit the blocks with numbers.', tTree: 'Logs come from the log piles with a sign.',
    tWall: 'A pickaxe will not break this wall. Place TNT (E).', tObsNo: 'Obsidian needs a diamond pickaxe.', tNoTnt: 'No TNT. Craft it at the workbench (C).', tTntWhere: 'Place TNT right against a fortress wall.',
    tTntObs: 'Obsidian ignores explosions. You need a diamond pickaxe.', tFuse: 'Fuse is lit! Step back!', tBoom: 'The wall is open!', tCrack: 'The brick cracked. One more TNT.', tKnock: 'The blast knocked you back!',
    tObsCrack: 'Crack! Left', tObsOpen: 'The obsidian crumbled! The chest is open.', tChestLocked: 'Break the obsidian first.', tLow: 'Switched to light graphics',
    tFree: 'Free cursor: drag the mouse to look. Click a block to hit it.', tCombo: 'streak bonus', streak: 'Streak',
    winTxt: function (s) { return 'Correct hits: ' + s.ok + ' of ' + s.total + '. Time ' + s.time + '.' + (s.rec ? ' New record!' : '') + (s.unlock ? ' New world unlocked: ' + s.unlock + '!' : '') + ' Inside: gold, diamonds and a map to the next mine.'; },
    noTask: 'No task here yet', done: 'Mined' }
};
var TOPICS = ['add', 'sub', 'mul', 'div', 'mixed', 'fractions', 'percent', 'equations'];
var LEVEL_IDS = ['easy', 'medium', 'hard'];
var BIOME_NEED = [0, 4, 10];

// ---------- storage ----------
var SAVE = { sel: { topic: 'fractions', level: 1, biome: 0 }, stars: {}, best: {}, sound: 'off', lang: 'ru' };
try { var raw = localStorage.getItem('bcm-v2'); if (raw) { var o = JSON.parse(raw); for (var k in o) SAVE[k] = o[k]; } } catch (e) {}
var save = function () { try { localStorage.setItem('bcm-v2', JSON.stringify(SAVE)); } catch (e) {} };
var params = {}; try { new URLSearchParams(location.search).forEach(function (v, k) { params[k] = v; }); } catch (e) {}
var LANG = params.lang === 'en' ? 'en' : params.lang === 'ru' ? 'ru' : (SAVE.lang === 'en' ? 'en' : 'ru');
var S = function () { return STR[LANG]; };
var normTopic = function (t) { if (t === 'frac') return 'fractions'; if (t === 'mix') return 'mixed'; return TOPICS.indexOf(t) >= 0 ? t : null; };
var normLevel = function (l) { if (l == null) return null; var i = LEVEL_IDS.indexOf(String(l)); if (i >= 0) return i; if (/^[012]$/.test(String(l))) return +l; return null; };
var urlTopic = normTopic(params.topic), urlLevel = normLevel(params.level);
if (urlTopic) SAVE.sel.topic = urlTopic; if (urlLevel != null) SAVE.sel.level = urlLevel;
if (!normTopic(SAVE.sel.topic)) SAVE.sel.topic = 'fractions';
var totalStars = function () { var n = 0; for (var k in SAVE.stars) n += SAVE.stars[k] | 0; return n; };

function applyLang() {
  document.documentElement.lang = LANG;
  var L = S(); var els = document.querySelectorAll('[data-i]');
  for (var i = 0; i < els.length; i++) { var v = L[els[i].getAttribute('data-i')]; if (typeof v === 'string') els[i].textContent = v; }
  $('bCraft').textContent = L.craftBtn; $('bTnt').textContent = L.tntBtn;
  var lb = document.querySelectorAll('[data-lang]'); for (var j = 0; j < lb.length; j++) lb[j].classList.toggle('on', lb[j].getAttribute('data-lang') === LANG);
}

// ---------- WebGL check ----------
function hasGL() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } }
applyLang();
if (!window.THREE || !hasGL()) { $('loading').style.display = 'none'; $('nogl').style.display = 'flex'; return; }
var renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, powerPreference: 'high-performance' }); }
catch (e) { $('loading').style.display = 'none'; $('nogl').style.display = 'flex'; return; }
var DPR_MAX = 1.5, quality = 2;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_MAX));
renderer.setSize(innerWidth, innerHeight);
setLoad(0.3);

// ---------- seeded pixel textures ----------
var seed = 7; var srand = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
var spick = function (a) { return a[Math.floor(srand() * a.length)]; };
function canvas16(draw) { var c = document.createElement('canvas'); c.width = c.height = 16; draw(c.getContext('2d')); return c; }
function mkTex(c) { var t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t._c = c; return t; }
function noise(g, pal) { for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { g.fillStyle = spick(pal); g.fillRect(x, y, 1, 1); } }
function edge(g, hi, lo) { g.fillStyle = hi; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); g.fillStyle = lo; g.fillRect(0, 15, 16, 1); g.fillRect(15, 0, 1, 16); }
function ore(g, base, dots) {
  noise(g, base); var spots = [[2, 3], [9, 2], [5, 7], [11, 8], [2, 11], [8, 12], [12, 13]];
  for (var i = 0; i < spots.length; i++) { var x = spots[i][0], y = spots[i][1]; g.fillStyle = dots[2]; g.fillRect(x, y + 1, 3, 1); g.fillStyle = dots[0]; g.fillRect(x, y, 2, 2); g.fillStyle = dots[1]; g.fillRect(x + 1, y, 1, 1); }
  edge(g, 'rgba(255,255,255,.10)', 'rgba(0,0,0,.18)');
}
var STONE = ['#7f7a73', '#77726b', '#88837c', '#6c6862', '#7b766f'];
var PAL = {
  0: { top: ['#5e9c36', '#69ab3c', '#548d2f', '#74b545'], side: ['#5e9c36', '#69ab3c', '#548d2f'], dirt: ['#86603f', '#7a5638', '#8f6a48', '#6d4c32'], leaves: ['#3b7a22', '#2f6a1a', '#4a8a2c', '#28591a'], trunk: ['#6b5132', '#5a4228', '#7a5c39'], sky: 0x8ec5e8, fogN: 30, fogF: 72 },
  1: { top: ['#e2c98c', '#d9bd7c', '#ead39a', '#cfb070'], side: ['#e2c98c', '#d9bd7c', '#cfb070'], dirt: ['#d1b170', '#c6a462', '#d9bb7d', '#bd9a58'], leaves: ['#5c8f3a', '#4f8030', '#68a044'], trunk: ['#4f8a33', '#5e9c3d', '#447a2b'], sky: 0xf0d9a6, fogN: 26, fogF: 66 },
  2: { top: ['#f4f7f8', '#e7eef1', '#ffffff', '#dde6ea'], side: ['#f4f7f8', '#e7eef1', '#dde6ea'], dirt: ['#7d6a58', '#6f5d4c', '#857261', '#665445'], leaves: ['#24452e', '#1d3a27', '#2c5236', '#e9f0f2'], trunk: ['#4d3a28', '#3f2f20', '#5a4431'], sky: 0xc9dce6, fogN: 24, fogF: 62 }
};
var T = {
  grassTop: mkTex(canvas16(function () {})), grassSide: mkTex(canvas16(function () {})), dirt: mkTex(canvas16(function () {})),
  leaves: mkTex(canvas16(function () {})), trunkSide: mkTex(canvas16(function () {})), trunkTop: mkTex(canvas16(function () {})),
  stone: mkTex(canvas16(function (g) { noise(g, STONE); g.fillStyle = '#5f5b55'; [[3, 4], [4, 4], [10, 9], [11, 10], [6, 12]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); }); edge(g, 'rgba(255,255,255,.08)', 'rgba(0,0,0,.16)'); })),
  logSide: mkTex(canvas16(function (g) { for (var x = 0; x < 16; x++) { var c = spick(['#7a5a36', '#6b4e2e', '#856440', '#5c4226']); for (var y = 0; y < 16; y++) { g.fillStyle = srand() < .85 ? c : '#3f2c18'; g.fillRect(x, y, 1, 1); } } g.fillStyle = '#3f2c18'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 15, 16, 1); })),
  logTop: mkTex(canvas16(function (g) { noise(g, ['#c09a5e', '#b08a50', '#caa66a']); g.strokeStyle = '#8a6638'; g.strokeRect(3.5, 3.5, 9, 9); g.strokeRect(6.5, 6.5, 3, 3); edge(g, '#5c4226', '#4a3420'); })),
  coal: mkTex(canvas16(function (g) { ore(g, STONE, ['#1c1a19', '#3d3a37', '#55504a']); })),
  iron: mkTex(canvas16(function (g) { ore(g, STONE, ['#e1b796', '#c58e6a', '#8a6a55']); })),
  diamond: mkTex(canvas16(function (g) { ore(g, STONE, ['#6ff0f7', '#2bc4cf', '#1d7f86']); })),
  planks: mkTex(canvas16(function (g) { noise(g, ['#b58e55', '#a47f47', '#c39c60', '#ad874f']); g.fillStyle = '#6e5330'; [3, 7, 11, 15].forEach(function (y) { g.fillRect(0, y, 16, 1); }); g.fillRect(4, 0, 1, 4); g.fillRect(11, 4, 1, 4); g.fillRect(6, 8, 1, 4); g.fillRect(13, 12, 1, 4); })),
  bricks: mkTex(canvas16(function (g) { noise(g, ['#8a8580', '#7f7a75', '#938e88']); g.fillStyle = '#55514c'; [0, 7, 15].forEach(function (y) { g.fillRect(0, y, 16, 1); }); [0, 8].forEach(function (x) { g.fillRect(x, 0, 1, 7); }); [4, 12].forEach(function (x) { g.fillRect(x, 8, 1, 7); }); })),
  bricksCracked: mkTex(canvas16(function (g) { noise(g, ['#7d7873', '#736e69', '#86817b']); g.fillStyle = '#55514c'; [0, 7, 15].forEach(function (y) { g.fillRect(0, y, 16, 1); }); [0, 8].forEach(function (x) { g.fillRect(x, 0, 1, 7); }); [4, 12].forEach(function (x) { g.fillRect(x, 8, 1, 7); }); g.fillStyle = '#2b2825'; [[3, 2], [4, 3], [5, 4], [6, 5], [10, 9], [11, 10], [12, 11], [9, 12]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); }); })),
  obsidian: mkTex(canvas16(function (g) { noise(g, ['#15101f', '#211836', '#33264f', '#1a1328']); g.fillStyle = '#4b3a72'; [[3, 3], [11, 5], [6, 10], [13, 12]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); }); })),
  tntSide: mkTex(canvas16(function (g) { g.fillStyle = '#c8392a'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#a62a1d'; [3, 7, 11].forEach(function (x) { g.fillRect(x, 0, 1, 16); }); g.fillStyle = '#eee8dc'; g.fillRect(0, 5, 16, 6); g.fillStyle = '#222'; [[2, 6], [2, 7], [2, 8], [2, 9], [1, 6], [3, 6], [6, 6], [6, 7], [6, 8], [6, 9], [7, 7], [8, 8], [9, 6], [9, 7], [9, 8], [9, 9], [12, 6], [12, 7], [12, 8], [12, 9], [11, 6], [13, 6]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); }); })),
  tntTop: mkTex(canvas16(function (g) { g.fillStyle = '#c8392a'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#bdbdbd'; g.fillRect(4, 4, 8, 8); g.fillStyle = '#555'; g.fillRect(7, 7, 2, 2); })),
  white: mkTex(canvas16(function (g) { g.fillStyle = '#fff'; g.fillRect(0, 0, 16, 16); })),
  chestSide: mkTex(canvas16(function (g) { noise(g, ['#a5732f', '#94672a', '#b37f36']); g.fillStyle = '#3d2a12'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 15, 16, 1); g.fillRect(0, 0, 1, 16); g.fillRect(15, 0, 1, 16); g.fillRect(0, 6, 16, 1); g.fillStyle = '#d8d8d8'; g.fillRect(7, 5, 2, 4); })),
  chestTop: mkTex(canvas16(function (g) { noise(g, ['#a5732f', '#94672a', '#b37f36']); g.strokeStyle = '#3d2a12'; g.strokeRect(.5, .5, 15, 15); }))
};
function paintBiome(b) {
  var P = PAL[b]; seed = 11 + b;
  var d = function (t, fn) { var g = t._c.getContext('2d'); g.clearRect(0, 0, 16, 16); fn(g); t.needsUpdate = true; };
  d(T.grassTop, function (g) { noise(g, P.top); edge(g, 'rgba(255,255,255,.08)', 'rgba(0,0,0,.12)'); });
  d(T.dirt, function (g) { noise(g, P.dirt); g.fillStyle = 'rgba(0,0,0,.18)'; [[4, 5], [11, 3], [8, 11], [2, 13]].forEach(function (p) { g.fillRect(p[0], p[1], 2, 1); }); });
  d(T.grassSide, function (g) { noise(g, P.dirt); for (var x = 0; x < 16; x++) { var h = 3 + Math.floor(srand() * 3); for (var y = 0; y < h; y++) { g.fillStyle = spick(P.side); g.fillRect(x, y, 1, 1); } } });
  d(T.leaves, function (g) { noise(g, P.leaves); });
  d(T.trunkSide, function (g) { for (var x = 0; x < 16; x++) { var c = spick(P.trunk); for (var y = 0; y < 16; y++) { g.fillStyle = srand() < .85 ? c : 'rgba(0,0,0,.35)'; g.fillRect(x, y, 1, 1); } } if (b === 1) { g.fillStyle = '#e9e4b0'; [[2, 3], [9, 7], [5, 12], [13, 2]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); }); } });
  d(T.trunkTop, function (g) { noise(g, b === 1 ? P.trunk : ['#b08a50', '#a07a44']); g.strokeStyle = 'rgba(0,0,0,.3)'; g.strokeRect(3.5, 3.5, 9, 9); });
  scene.background.setHex(P.sky); scene.fog.color.setHex(P.sky); scene.fog.near = quality === 0 ? 18 : P.fogN; scene.fog.far = quality === 0 ? Math.min(44, P.fogF) : P.fogF;
}
var M = function (t) { return new THREE.MeshLambertMaterial({ map: t }); };
var six = function (m) { return [m, m, m, m, m, m]; };
var B = {
  grass: [M(T.grassSide), M(T.grassSide), M(T.grassTop), M(T.dirt), M(T.grassSide), M(T.grassSide)],
  dirt: six(M(T.dirt)), stone: six(M(T.stone)),
  trunk: [M(T.trunkSide), M(T.trunkSide), M(T.trunkTop), M(T.trunkTop), M(T.trunkSide), M(T.trunkSide)],
  log: [M(T.logSide), M(T.logSide), M(T.logTop), M(T.logTop), M(T.logSide), M(T.logSide)],
  leaves: six(M(T.leaves)), coal: six(M(T.coal)), iron: six(M(T.iron)), diamond: six(M(T.diamond)),
  planks: six(M(T.planks)), bricks: six(M(T.bricks)), bricksCracked: six(M(T.bricksCracked)), obsidian: six(M(T.obsidian)),
  chest: [M(T.chestSide), M(T.chestSide), M(T.chestTop), M(T.chestTop), M(T.chestSide), M(T.chestSide)]
};
var COLOR = { grass: 0x5f9f35, dirt: 0x866043, stone: 0x7d7d7d, trunk: 0x6b5132, log: 0x7a5a36, leaves: 0x3b7a1f, coal: 0x2a2a2a, iron: 0xd8af93, diamond: 0x5decf5, planks: 0xb08b52, bricks: 0x8a8580, obsidian: 0x2a1e44, chest: 0xa5732f };
setLoad(0.45);

// ---------- scene ----------
var scene = new THREE.Scene(); scene.background = new THREE.Color(0x8ec5e8); scene.fog = new THREE.Fog(0x8ec5e8, 30, 72);
var camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 200); scene.add(camera);
scene.add(new THREE.HemisphereLight(0xfff6e6, 0x5d5348, 0.78));
var sun = new THREE.DirectionalLight(0xffe2b8, 0.62); sun.position.set(-30, 46, 18); scene.add(sun);
var clouds = new THREE.Group(); var cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, fog: false });
for (var ci = 0; ci < 12; ci++) { var cm = new THREE.Mesh(new THREE.BoxGeometry(rnd(6, 14), 1.2, rnd(4, 9)), cloudMat); cm.position.set(rnd(-30, 70), 27, rnd(-30, 70)); clouds.add(cm); }
scene.add(clouds);
function uiScale() { var k = Math.max(1, Math.min(1.6, Math.min(innerWidth / 1366, innerHeight / 768))); document.documentElement.style.setProperty('--s', k.toFixed(3)); }
uiScale();
addEventListener('resize', function () { uiScale(); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// ---------- world ----------
var W = 40, D = 40, CX = 20, CZ = 20, BASE = 4, biome = 0;
var world = new Map(), hp = new Map();
var key = function (x, y, z) { return x + ',' + y + ',' + z; };
var get = function (x, y, z) { return world.get(key(x, y, z)); };
var set = function (x, y, z, t) { if (t) world.set(key(x, y, z), t); else world.delete(key(x, y, z)); };
var solid = function (x, y, z) { if (x < 0 || z < 0 || x >= W || z >= D) return y < 40; if (y < 0) return true; return world.has(key(Math.floor(x), Math.floor(y), Math.floor(z))); };
function heightAt(x, z) { var dc = Math.hypot(x - CX, z - CZ); var h = BASE + Math.round(1.6 * Math.sin(x * .27) + 1.4 * Math.cos(z * .23) + Math.sin((x + z) * .13)); if (dc < 12) h = BASE; else if (dc < 15) h = Math.round(BASE + (h - BASE) * (dc - 12) / 3); if (Math.hypot(x - CX, z - 3) < 4) h = BASE; return Math.max(2, Math.min(9, h)); }
var SPOTS = [[6, 7], [33, 7], [6, 33], [33, 33], [4, 20], [36, 20], [20, 36], [13, 33], [28, 31], [10, 12], [30, 12]];
var VEIN_TYPES = ['log', 'coal', 'iron', 'log', 'coal', 'diamond', 'coal', 'log', 'iron', 'coal', 'diamond'];
var GAIN = { log: 4, coal: 4, iron: 2, diamond: 3 };
var veins = [], labelAt = new Map();

function buildWorld() {
  world = new Map(); hp = new Map(); veins.length = 0; labelAt.clear();
  for (var x = 0; x < W; x++) for (var z = 0; z < D; z++) { var h = heightAt(x, z); for (var y = 0; y < h; y++) set(x, y, z, y === h - 1 ? 'grass' : y >= h - 3 ? 'dirt' : 'stone'); }
  var types = shuffle(VEIN_TYPES.slice());
  // make sure the start area has a log pile and a coal vein nearby
  for (var i = 0; i < SPOTS.length; i++) buildVein(SPOTS[i][0], SPOTS[i][1], types[i]);
  var trees = [[11, 4], [27, 4], [3, 27], [37, 27], [15, 38], [25, 38], [8, 24], [34, 16], [16, 9], [24, 11]];
  for (var t = 0; t < trees.length; t++) {
    var tx = trees[t][0], tz = trees[t][1], th = heightAt(tx, tz); if (get(tx, th, tz)) continue;
    var tall = biome === 1 ? 3 : 4;
    for (var yy = th; yy < th + tall; yy++) set(tx, yy, tz, 'trunk');
    if (biome === 1) continue;
    for (var dx = -2; dx <= 2; dx++) for (var dz = -2; dz <= 2; dz++) for (var y2 = th + 3; y2 < th + 5; y2++) { if (Math.abs(dx) === 2 && Math.abs(dz) === 2) continue; if (dx === 0 && dz === 0 && y2 < th + 4) continue; if (!get(tx + dx, y2, tz + dz)) set(tx + dx, y2, tz + dz, 'leaves'); }
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (p) { set(tx + p[0], th + 5, tz + p[1], 'leaves'); });
  }
  var ring = function (r, y0, hgt, tp) { for (var x2 = CX - r; x2 <= CX + r; x2++) for (var z2 = CZ - r; z2 <= CZ + r; z2++) { if (Math.max(Math.abs(x2 - CX), Math.abs(z2 - CZ)) !== r) continue; for (var y3 = y0; y3 < y0 + hgt; y3++) set(x2, y3, z2, tp); } };
  ring(6, BASE, 3, 'planks'); ring(4, BASE, 4, 'bricks'); ring(1, BASE, 3, 'obsidian');
  for (var x3 = CX - 1; x3 <= CX + 1; x3++) for (var z3 = CZ - 1; z3 <= CZ + 1; z3++) set(x3, BASE + 3, z3, 'obsidian');
  set(CX, BASE, CZ, 'chest'); set(CX, BASE + 1, CZ, null); set(CX, BASE + 2, CZ, null);
}
// a vein: 3 wide x 3 tall x 2 deep outcrop facing the fortress, 4 numbered blocks in a T, a wooden sign on the top row
function buildVein(sx, sz, type) {
  var h = heightAt(sx, sz);
  var vx = CX - sx, vz = CZ - sz, fx = 0, fz = 0;
  if (Math.abs(vx) > Math.abs(vz)) fx = Math.sign(vx); else fz = Math.sign(vz);
  var rx = -fz, rz = fx; // right vector along the face
  var host = type === 'log' ? 'log' : 'stone';
  for (var c = -1; c <= 1; c++) for (var r = 0; r < 3; r++) for (var dd = 0; dd < 2; dd++) {
    var x = sx + rx * c - fx * dd, z = sz + rz * c - fz * dd;
    for (var y = heightAt(x, z); y < h; y++) set(x, y, z, 'stone'); // fill gaps under slopes
    set(x, h + r, z, host);
  }
  // flatten the ground in front down to the vein's foot so the bottom numbered block is never hidden behind a slope
  for (var cc = -2; cc <= 2; cc++) for (var ff = 1; ff <= 3; ff++) {
    var gx = sx + rx * cc + fx * ff, gz = sz + rz * cc + fz * ff, gh = heightAt(gx, gz);
    if (gh > h) { for (var gy = h; gy < gh; gy++) set(gx, gy, gz, null); set(gx, h - 1, gz, 'grass'); }
  }
  var v = { type: type, face: [fx, fz], labels: [], state: 'ready', task: null, center: new THREE.Vector3(sx + .5 + fx * .5, h + 1.5, sz + .5 + fz * .5), sign: null, flash: 0 };
  var cells = [[-1, 1], [0, 1], [1, 1], [0, 0]];
  for (var i = 0; i < cells.length; i++) {
    var lx = sx + rx * cells[i][0], lz = sz + rz * cells[i][0], ly = h + cells[i][1];
    set(lx, ly, lz, type);
    var lab = makeLabel(lx, ly, lz, type, v); v.labels.push(lab); labelAt.set(key(lx, ly, lz), lab);
  }
  // sign on the top row front
  var sc = document.createElement('canvas'); sc.width = 512; sc.height = 128;
  var st = new THREE.CanvasTexture(sc); st.minFilter = THREE.LinearFilter;
  var sm = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.75), new THREE.MeshLambertMaterial({ map: st }));
  sm.position.set(sx + .5 + fx * 0.53, h + 2.5, sz + .5 + fz * 0.53); sm.rotation.y = Math.atan2(fx, fz);
  scene.add(sm); v.sign = { mesh: sm, canvas: sc, tex: st };
  veins.push(v);
}
var LABEL_GEO = new THREE.BoxGeometry(1.012, 1.012, 1.012);
function makeLabel(x, y, z, type, vein) {
  var c = document.createElement('canvas'); c.width = c.height = 128;
  var t = new THREE.CanvasTexture(c); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  var mat = new THREE.MeshLambertMaterial({ map: t, emissive: 0x000000 });
  var m = new THREE.Mesh(LABEL_GEO, mat); m.position.set(x + .5, y + .5, z + .5); scene.add(m);
  return { x: x, y: y, z: z, type: type, canvas: c, tex: t, mesh: m, mat: mat, value: '', vein: vein, shake: 0 };
}
function drawLabel(lab, value, state) {
  var g = lab.canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  var src = (lab.type === 'log' ? T.logSide : T[lab.type] || T.stone)._c;
  g.drawImage(src, 0, 0, 128, 128);
  if (lab.cracked) { g.fillStyle = '#9c86d6'; for (var i = 0; i < lab.cracked * 6; i++) g.fillRect(16 + ((i * 37) % 96), 12 + ((i * 53) % 100), 8, 8); }
  if (value) {
    var plate = state === 'ok' ? '#2f7a25' : state === 'no' ? '#8a2418' : 'rgba(22,14,8,.84)';
    g.fillStyle = plate; g.fillRect(14, 26, 100, 76);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(14, 26, 100, 4); g.fillRect(14, 26, 4, 76);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(14, 98, 100, 4); g.fillRect(110, 26, 4, 76);
    g.fillStyle = '#f4ecdc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (value.indexOf('/') > 0) {
      var p = value.split('/'); g.font = '400 38px "Tiny5", sans-serif';
      g.fillText(p[0], 64, 45); g.fillRect(34, 62, 60, 5); g.fillText(p[1], 64, 85);
    } else { g.font = '400 ' + (value.length > 3 ? 36 : value.length > 2 ? 46 : 58) + 'px "Tiny5", sans-serif'; g.fillText(value, 64, 66); }
  }
  lab.tex.needsUpdate = true; lab.value = value;
}
function drawSign(v, text, sub, tone) {
  var g = v.sign.canvas.getContext('2d');
  g.fillStyle = '#9b7442'; g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#86623a'; for (var y = 0; y < 128; y += 32) g.fillRect(0, y, 512, 3);
  g.fillStyle = '#5a3f22'; g.fillRect(0, 0, 512, 6); g.fillRect(0, 122, 512, 6); g.fillRect(0, 0, 6, 128); g.fillRect(506, 0, 6, 128);
  g.fillStyle = tone === 'ok' ? '#1f5a17' : tone === 'no' ? '#7a1d12' : '#2a1a0c'; g.textAlign = 'center'; g.textBaseline = 'middle';
  var size = 54; g.font = '700 ' + size + 'px "PT Sans", sans-serif';
  while (g.measureText(text).width > 480 && size > 22) { size -= 2; g.font = '700 ' + size + 'px "PT Sans", sans-serif'; }
  g.fillText(text, 256, sub ? 48 : 66);
  if (sub) { var s2 = 30; g.font = '700 ' + s2 + 'px "PT Sans", sans-serif'; while (g.measureText(sub).width > 490 && s2 > 14) { s2 -= 2; g.font = '700 ' + s2 + 'px "PT Sans", sans-serif'; } g.fillText(sub, 256, 98); }
  v.sign.tex.needsUpdate = true;
}
var RAMP_AT = 3; // right answers before the round leaves warm-up
function newTask(v) {
  var L0 = SAVE.sel.level, warm = stats.ok < RAMP_AT ? Math.max(0, L0 - 1) : L0;
  var lvl = v.type === 'obsidian' ? Math.min(2, L0 + 1) : v.type === 'diamond' ? Math.max(warm, Math.min(2, L0 + (L0 === 0 ? 1 : 0))) : warm;
  var t = BCMath.make(SAVE.sel.topic, lvl, LANG); v.task = t; v.state = 'ready';
  for (var i = 0; i < v.labels.length; i++) drawLabel(v.labels[i], t.opts[i], null);
  if (v.sign) drawSign(v, t.show);
}
function clearVein(v) {
  for (var i = 0; i < v.labels.length; i++) { var l = v.labels[i]; scene.remove(l.mesh); l.tex.dispose(); l.mat.dispose(); labelAt.delete(key(l.x, l.y, l.z)); }
  v.labels.length = 0;
}
function disposeVeins() {
  for (var i = 0; i < veins.length; i++) { clearVein(veins[i]); if (veins[i].sign) { scene.remove(veins[i].sign.mesh); veins[i].sign.tex.dispose(); veins[i].sign.mesh.geometry.dispose(); veins[i].sign.mesh.material.dispose(); } }
  veins.length = 0; obsVein = null;
}

var meshes = {}; var box = new THREE.BoxGeometry(1, 1, 1);
// face-culled voxel mesh: only faces that touch air are emitted (far fewer triangles than one box per block,
// which matters on software rasterizers and weak integrated GPUs). Material index = face direction, as in BoxGeometry.
var FACES = [[1, 0, 0, [1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1]], [-1, 0, 0, [0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0]], [0, 1, 0, [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0]],
  [0, -1, 0, [0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1]], [0, 0, 1, [0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]], [0, 0, -1, [1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0]]];
var FUV = [0, 0, 1, 0, 1, 1, 0, 1];
function rebuild() {
  for (var k in meshes) { scene.remove(meshes[k]); meshes[k].geometry.dispose(); }
  meshes = {}; var buckets = {};
  world.forEach(function (t, k) {
    var p = k.split(','), x = +p[0], y = +p[1], z = +p[2];
    var tt = t; if (t === 'bricks' && hp.get(k) === 1) tt = 'bricksCracked';
    for (var f = 0; f < 6; f++) {
      var F = FACES[f]; if (F[1] < 0 && y === 0) continue;
      var nb = get(x + F[0], y + F[1], z + F[2]);
      if (nb && nb !== 'chest' && !(nb === 'leaves' && t !== 'leaves')) continue;
      var bk = buckets[tt] || (buckets[tt] = [[], [], [], [], [], []]); bk[f].push(x, y, z);
    }
  });
  for (var t2 in buckets) {
    var bk2 = buckets[t2], n = 0, f2;
    for (f2 = 0; f2 < 6; f2++) n += bk2[f2].length / 3;
    var pos = new Float32Array(n * 12), nor = new Float32Array(n * 12), uv = new Float32Array(n * 8), idx = new Uint32Array(n * 6);
    var g = new THREE.BufferGeometry(), q = 0;
    for (f2 = 0; f2 < 6; f2++) {
      var L = bk2[f2], F2 = FACES[f2], c = F2[3], start = q * 6;
      for (var i = 0; i < L.length; i += 3) {
        for (var v = 0; v < 4; v++) { var o = q * 12 + v * 3; pos[o] = L[i] + c[v * 3]; pos[o + 1] = L[i + 1] + c[v * 3 + 1]; pos[o + 2] = L[i + 2] + c[v * 3 + 2]; nor[o] = F2[0]; nor[o + 1] = F2[1]; nor[o + 2] = F2[2]; uv[q * 8 + v * 2] = FUV[v * 2]; uv[q * 8 + v * 2 + 1] = FUV[v * 2 + 1]; }
        var b0 = q * 4, ii = q * 6; idx[ii] = b0; idx[ii + 1] = b0 + 1; idx[ii + 2] = b0 + 2; idx[ii + 3] = b0; idx[ii + 4] = b0 + 2; idx[ii + 5] = b0 + 3; q++;
      }
      if (q * 6 > start) g.addGroup(start, q * 6 - start, f2);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    var mesh = new THREE.Mesh(g, B[t2]); scene.add(mesh); meshes[t2] = mesh;
  }
}
setLoad(0.6);

// ---------- first-person pickaxe ----------
var pickaxe = new THREE.Group();
var handleMat = new THREE.MeshLambertMaterial({ color: 0x7a5530, depthTest: false });
var headMat = new THREE.MeshLambertMaterial({ color: 0x9a9690, depthTest: false });
var addBox = function (w, h, d, x, y, z, m) { var b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.renderOrder = 10; pickaxe.add(b); return b; };
addBox(0.05, 0.56, 0.05, 0, -0.04, 0, handleMat);
// head as a pixel arc: centre, shoulders, tips bent down
addBox(0.1, 0.07, 0.07, 0, 0.25, 0, headMat); addBox(0.09, 0.06, 0.06, 0.09, 0.235, 0, headMat); addBox(0.09, 0.06, 0.06, -0.09, 0.235, 0, headMat);
addBox(0.07, 0.06, 0.06, 0.17, 0.205, 0, headMat); addBox(0.07, 0.06, 0.06, -0.17, 0.205, 0, headMat);
addBox(0.05, 0.06, 0.05, 0.22, 0.165, 0, headMat); addBox(0.05, 0.06, 0.05, -0.22, 0.165, 0, headMat);
pickaxe.position.set(0.42, -0.36, -0.72); pickaxe.rotation.set(0.25, -0.5, -0.45); pickaxe.scale.setScalar(0.9); camera.add(pickaxe);
var swingT = 0;
var setPickTier = function (diamond) { headMat.color.setHex(diamond ? 0x5fe6ee : [0x9c7442, 0x8a857e, 0xdcd8d0][SAVE.sel.level] || 0x8a857e); };

// ---------- player / input ----------
var P = { x: CX + .5, y: BASE, z: 3.5, vy: 0, yaw: Math.PI, pitch: -.05, onGround: false };
var keys = {}, started = false, paused = false, uiOpen = false, won = false;
var mode = 'free', lockFailed = false, wantLock = false, lockOK = false;
var cv = renderer.domElement;
function setMode(m) { mode = m; document.body.classList.toggle('free', m === 'free'); }
setMode('free');
function tryLock() {
  if (lockFailed || !cv.requestPointerLock || isTouch) return;
  wantLock = true;
  try { var p = cv.requestPointerLock(); if (p && p.catch) p.catch(function () { lockDenied(); }); } catch (e) { lockDenied(); }
}
function lockDenied() { if (lockFailed) return; lockFailed = true; wantLock = false; setMode('free'); toast(S().tFree, 3600); }
document.addEventListener('pointerlockerror', lockDenied);
document.addEventListener('pointerlockchange', function () {
  lockOK = document.pointerLockElement === cv;
  if (lockOK) { setMode('lock'); return; }
  setMode('free');
  if (started && !won && !uiOpen && !paused && wantLock) setPause(true); // Esc released the mouse
});
var releaseLock = function () { wantLock = false; if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); };

addEventListener('keydown', function (e) {
  keys[e.code] = true;
  if (e.code === 'Space' || e.code.indexOf('Arrow') === 0) e.preventDefault();
  if (e.code === 'KeyM') toggleMute();
  if (!started || won) return;
  if (e.code === 'KeyP' || (e.code === 'Escape' && !lockOK)) { if ($('craft').classList.contains('on')) toggleCraft(); else setPause(!paused); return; }
  if (paused) return;
  if (e.code === 'KeyC') toggleCraft();
  if (e.code === 'KeyE' && !uiOpen) placeTNT();
});
addEventListener('keyup', function (e) { keys[e.code] = false; });
addEventListener('blur', function () { keys = {}; });

var ndc = new THREE.Vector2(0, 0), dragging = false, lx = 0, ly = 0, moved = 0, downId = -1;
cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
cv.addEventListener('pointerdown', function (e) {
  if (!started || uiOpen || paused || won) return;
  if (e.pointerType === 'touch') { isTouch = true; document.body.classList.add('touch'); }
  if (mode === 'lock') { if (e.button === 0) mine(true); if (e.button === 2) placeTNT(); return; }
  if (e.button === 2) { placeTNT(); return; }
  dragging = true; downId = e.pointerId; lx = e.clientX; ly = e.clientY; moved = 0;
  try { cv.setPointerCapture(e.pointerId); } catch (er) {}
});
cv.addEventListener('pointermove', function (e) {
  if (mode === 'lock') { if (started && !uiOpen && !paused) { P.yaw -= e.movementX * .0025; P.pitch -= e.movementY * .0025; clampPitch(); } return; }
  setNdc(e.clientX, e.clientY);
  if (dragging && e.pointerId === downId) {
    var dx = e.clientX - lx, dy = e.clientY - ly; moved += Math.abs(dx) + Math.abs(dy);
    var k = e.pointerType === 'touch' ? .006 : .005; P.yaw -= dx * k; P.pitch -= dy * k; clampPitch(); lx = e.clientX; ly = e.clientY;
  }
});
cv.addEventListener('pointerup', function (e) {
  if (!dragging || e.pointerId !== downId) return; dragging = false;
  if (moved < 8 && started && !uiOpen && !paused && !won) { setNdc(e.clientX, e.clientY); mine(false); }
});
function setNdc(x, y) { ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); }
function clampPitch() { P.pitch = Math.max(-1.5, Math.min(1.5, P.pitch)); }

// touch stick + buttons
var isTouch = false; try { isTouch = matchMedia('(pointer:coarse)').matches; } catch (e) {}
if (isTouch) document.body.classList.add('touch');
var stick = { x: 0, y: 0, id: -1 };
$('stick').addEventListener('pointerdown', function (e) { stick.id = e.pointerId; try { this.setPointerCapture(e.pointerId); } catch (er) {} moveStick(e); });
$('stick').addEventListener('pointermove', function (e) { if (e.pointerId === stick.id) moveStick(e); });
var endStick = function (e) { if (e.pointerId !== stick.id) return; stick.id = -1; stick.x = stick.y = 0; $('knob').style.transform = ''; };
$('stick').addEventListener('pointerup', endStick); $('stick').addEventListener('pointercancel', endStick);
function moveStick(e) { var r = $('stick').getBoundingClientRect(); var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); var l = Math.hypot(dx, dy), m = r.width / 2 - 10; if (l > m) { dx *= m / l; dy *= m / l; } stick.x = dx / m; stick.y = dy / m; $('knob').style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; }
$('tJump').addEventListener('pointerdown', function () { keys.Space = true; setTimeout(function () { keys.Space = false; }, 180); });
$('tTnt').addEventListener('click', function () { if (started && !uiOpen && !paused) placeTNT(); });
$('tCraft').addEventListener('click', function () { if (started && !paused) toggleCraft(); });
$('bTnt').addEventListener('click', function () { if (started && !uiOpen && !paused) placeTNT(); });
$('bCraft').addEventListener('click', function () { if (started && !paused) toggleCraft(); });

var RAD = .3, HGT = 1.7;
function collides(x, y, z) { var a = [-RAD, RAD], b = [.05, .9, HGT - .05]; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) for (var k = 0; k < 3; k++) if (solid(x + a[i], y + b[k], z + a[j])) return true; return false; }
function physics(dt) {
  var sp = (keys.ShiftLeft || keys.ShiftRight ? 6.5 : 4.4) * dt, fx = 0, fz = 0, s = Math.sin(P.yaw), c = Math.cos(P.yaw);
  var f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y;
  var r = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x;
  fx = -s * f + c * r; fz = -c * f - s * r;
  var l = Math.hypot(fx, fz); if (l > 1) { fx /= l; fz /= l; } fx *= sp; fz *= sp;
  var tryMove = function (nx, nz) { if (!collides(nx, P.y, nz)) return true; if (P.onGround && !collides(nx, P.y + 1.05, nz) && !collides(P.x, P.y + 1.05, P.z)) { P.y += 1.02; return true; } return false; };
  if (fx && tryMove(P.x + fx, P.z)) P.x += fx; if (fz && tryMove(P.x, P.z + fz)) P.z += fz;
  if (keys.Space && P.onGround) { P.vy = 7.2; P.onGround = false; }
  P.vy -= 22 * dt; var ny = P.y + P.vy * dt;
  if (P.vy < 0 && collides(P.x, ny, P.z)) { P.y = Math.floor(ny) + 1; P.vy = 0; P.onGround = true; }
  else if (P.vy > 0 && collides(P.x, ny, P.z)) P.vy = 0; else { P.y = ny; P.onGround = false; }
  P.x = Math.max(.4, Math.min(W - .4, P.x)); P.z = Math.max(.4, Math.min(D - .4, P.z));
  if (P.y < -5) { P.y = BASE + 2; P.x = CX + .5; P.z = 3.5; }
}

// ---------- voxel raycast ----------
var _o = new THREE.Vector3(), _d = new THREE.Vector3(), HIT = { x: 0, y: 0, z: 0, n: [0, 0, 0], type: null };
function ray(useCenter, maxD) {
  maxD = maxD || 6;
  _o.copy(camera.position);
  if (useCenter || mode === 'lock') _d.set(0, 0, -1).applyQuaternion(camera.quaternion);
  else { _d.set(ndc.x, ndc.y, 0.5).unproject(camera).sub(_o).normalize(); }
  var x = Math.floor(_o.x), y = Math.floor(_o.y), z = Math.floor(_o.z);
  var sx = Math.sign(_d.x), sy = Math.sign(_d.y), sz = Math.sign(_d.z);
  var tdx = Math.abs(1 / _d.x), tdy = Math.abs(1 / _d.y), tdz = Math.abs(1 / _d.z);
  var tx = (sx > 0 ? x + 1 - _o.x : _o.x - x) * tdx, ty = (sy > 0 ? y + 1 - _o.y : _o.y - y) * tdy, tz = (sz > 0 ? z + 1 - _o.z : _o.z - z) * tdz, t = 0, nx = 0, ny = 0, nz = 0;
  while (t < maxD) {
    if (tx < ty && tx < tz) { x += sx; t = tx; tx += tdx; nx = -sx; ny = 0; nz = 0; } else if (ty < tz) { y += sy; t = ty; ty += tdy; nx = 0; ny = -sy; nz = 0; } else { z += sz; t = tz; tz += tdz; nx = 0; ny = 0; nz = -sz; }
    var b = get(x, y, z); if (b) { HIT.x = x; HIT.y = y; HIT.z = z; HIT.n[0] = nx; HIT.n[1] = ny; HIT.n[2] = nz; HIT.type = b; return HIT; }
  }
  return null;
}
var sel = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.03, 1.03, 1.03)), new THREE.LineBasicMaterial({ color: 0x1a1008 })); scene.add(sel);

// ---------- audio (muted by default) ----------
var AC = null, muted = SAVE.sound !== 'on';
var ac = function () { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } return AC; };
function toggleMute() { muted = !muted; SAVE.sound = muted ? 'off' : 'on'; save(); drawIcons(); if (!muted) ac(); if (AC) { try { muted ? AC.suspend() : AC.resume(); } catch (e) {} } }
function tone(f, dur, type, vol, slide) { if (muted) return; var a = ac(); if (!a) return; var o = a.createOscillator(), g = a.createGain(); o.type = type || 'square'; o.frequency.value = f; if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), a.currentTime + dur); g.gain.value = vol || .06; g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur); }
var noiseBuf = null;
function noiseBurst(dur, vol, f0, f1) { if (muted) return; var a = ac(); if (!a) return; if (!noiseBuf) { var len = a.sampleRate * 2.2; noiseBuf = a.createBuffer(1, len, a.sampleRate); var dd = noiseBuf.getChannelData(0); for (var i = 0; i < len; i++) dd[i] = (Math.random() * 2 - 1); }
  var s = a.createBufferSource(); s.buffer = noiseBuf; var f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(f0, a.currentTime); f.frequency.exponentialRampToValueAtTime(f1, a.currentTime + dur); var g = a.createGain(); g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur); s.connect(f).connect(g).connect(a.destination); s.start(); s.stop(a.currentTime + dur); }
var sfx = { tick: function () { noiseBurst(.06, .25, 3000, 900); }, hit: function () { noiseBurst(.14, .5, 2600, 500); },
  ok: function (n) { var b = 523 * Math.pow(1.06, Math.min(n, 8)); tone(b, .1, 'square', .05); setTimeout(function () { tone(b * 1.5, .16, 'square', .05); }, 70); },
  bad: function () { tone(170, .25, 'sawtooth', .05, -60); }, fuse: function () { noiseBurst(.2, .14, 6000, 3000); },
  boom: function () { noiseBurst(2, 1.2, 1800, 60); tone(70, 1.1, 'sine', .5, -40); }, win: function () { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { tone(f, .25, 'square', .06); }, i * 140); }); } };

// ---------- particles (pooled) ----------
var parts = [], partPool = [], unitBox = new THREE.BoxGeometry(1, 1, 1), lambC = {};
var lambert = function (c) { return lambC[c] || (lambC[c] = new THREE.MeshLambertMaterial({ color: c })); };
var MAXP = 260;
function spawn(x, y, z, color, size, vx, vy, vz, life, kind) {
  if (parts.length >= (quality < 2 ? 120 : MAXP)) return;
  var p = partPool.pop();
  if (!p) { p = { m: new THREE.Mesh(unitBox, lambert(color)), v: new THREE.Vector3(), life: 0, max: 0, kind: 0 }; }
  p.m.material = kind === 2 ? smokeMat : kind === 3 ? fireMats[rnd(0, 3)] : lambert(color);
  p.m.scale.setScalar(size); p.m.position.set(x, y, z); p.m.rotation.set(0, 0, 0); p.v.set(vx, vy, vz); p.life = p.max = life; p.kind = kind || 0; p.s0 = size;
  scene.add(p.m); parts.push(p);
}
var smokeMat = new THREE.MeshLambertMaterial({ color: 0x8a8580, transparent: true, opacity: .7 });
var fireMats = [0xffd23f, 0xff8c1a, 0xff4d1a, 0xfff2c0].map(function (c) { return new THREE.MeshBasicMaterial({ color: c }); });
function burst(x, y, z, color, n, speed, size, life) { n = n || 14; speed = speed || 4; size = size || .14; life = life || 1; for (var i = 0; i < n; i++) spawn(x, y, z, color, size, (Math.random() - .5) * speed, Math.random() * speed * .9 + 1, (Math.random() - .5) * speed, life, 0); }
function updateParts(dt) {
  for (var i = parts.length - 1; i >= 0; i--) {
    var p = parts[i]; p.life -= dt;
    if (p.life <= 0 || (p.kind === 0 && p.m.position.y < 0)) { scene.remove(p.m); partPool.push(p); parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    if (p.kind === 2) { p.m.scale.setScalar(p.s0 * (1 + (1 - p.life / p.max) * .9)); } else p.v.y -= (p.kind === 3 ? 6 : 16) * dt;
    if (p.kind === 3) p.m.scale.setScalar(p.s0 * (p.life / p.max));
    p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += 4 * dt; p.m.rotation.y += 3 * dt;
  }
}
function smoke(x, y, z, n) { for (var i = 0; i < n; i++) spawn(x + (Math.random() - .5) * 2, y + (Math.random() - .5) * 2, z + (Math.random() - .5) * 2, 0, .6, (Math.random() - .5) * 1.5, 1.2 + Math.random(), (Math.random() - .5) * 1.5, 1.6, 2); }
function fire(x, y, z, n) { for (var i = 0; i < n; i++) spawn(x, y, z, 0, .35, (Math.random() - .5) * 9, Math.random() * 7, (Math.random() - .5) * 9, .7, 3); }
var fireball = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffb030, transparent: true, opacity: 0 })); fireball.visible = false; scene.add(fireball); var fbT = 1;
var shake = 0, hitStop = 0; var flashLight = new THREE.PointLight(0xffaa55, 0, 30); scene.add(flashLight);

// ---------- floating text pool ----------
var floats = []; var _pv = new THREE.Vector3();
for (var fi = 0; fi < 8; fi++) { var fe = document.createElement('div'); fe.className = 'float'; fe.style.display = 'none'; $('hud').appendChild(fe); floats.push({ el: fe, t: 1, x: 0, y: 0, z: 0 }); }
function floatText(x, y, z, txt, color) { var f = floats[0]; for (var i = 0; i < floats.length; i++) if (floats[i].t >= 1) { f = floats[i]; break; } f.t = 0; f.x = x; f.y = y; f.z = z; f.el.textContent = txt; f.el.style.color = color || ''; f.el.style.display = 'block'; }
function updateFloats(dt) {
  for (var i = 0; i < floats.length; i++) { var f = floats[i]; if (f.t >= 1) continue; f.t += dt / 1.1; if (f.t >= 1) { f.el.style.display = 'none'; continue; }
    _pv.set(f.x, f.y + f.t * 1.2, f.z).project(camera); if (_pv.z > 1) { f.el.style.display = 'none'; continue; }
    f.el.style.display = 'block'; f.el.style.left = ((_pv.x + 1) / 2 * innerWidth) + 'px'; f.el.style.top = ((1 - _pv.y) / 2 * innerHeight) + 'px'; f.el.style.opacity = String(1 - Math.max(0, f.t - .6) / .4); }
}
function flyToSlot(x, y, z, item, n) {
  _pv.set(x, y, z).project(camera); var sx = (_pv.x + 1) / 2 * innerWidth, sy = (1 - _pv.y) / 2 * innerHeight;
  var slot = document.querySelector('.slot[data-k="' + item + '"]'); if (!slot) return; var r = slot.getBoundingClientRect();
  for (var i = 0; i < Math.min(n, 5); i++) (function (i) {
    var im = document.createElement('img'); im.className = 'fly'; im.src = ICON[item]; im.style.left = (sx - 17) + 'px'; im.style.top = (sy - 17) + 'px'; document.body.appendChild(im);
    setTimeout(function () { im.style.transform = 'translate(' + (r.left + r.width / 2 - sx) + 'px,' + (r.top + r.height / 2 - sy) + 'px) scale(.8)'; }, 30 + i * 70);
    setTimeout(function () { im.remove(); slot.classList.remove('bump'); void slot.offsetWidth; slot.classList.add('bump'); }, 620 + i * 70);
  })(i);
}

// ---------- icons (pixel art drawn on canvas) ----------
function iconBlock(tex) { var c = document.createElement('canvas'); c.width = c.height = 16; c.getContext('2d').drawImage(tex._c, 0, 0); return c.toDataURL(); }
function pixIcon(rows, pal) { var c = document.createElement('canvas'); c.width = c.height = 16; var g = c.getContext('2d'); for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) { var ch = rows[y][x]; if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1); } } return c.toDataURL(); }
var PICK_ROWS = ['................', '...hhhhhhh......', '..hHHHHHHHh.....', '.hHh.....hHh....', '.hh.....s.hh....', '........s.......', '.......s........', '......s.........', '.....s..........', '....s...........', '...s............', '..s.............', '................', '................', '................', '................'];
function pickIcon(hc, hl) { return pixIcon(PICK_ROWS, { h: hc, H: hl, s: '#7a5530' }); }
var ICON = { log: iconBlock(T.logSide), coal: iconBlock(T.coal), iron: iconBlock(T.iron), diamond: iconBlock(T.diamond), tnt: iconBlock(T.tntSide), pick: pickIcon('#2bc4cf', '#9ff7fb') };
var LEVEL_ICON = [pickIcon('#7a5a36', '#b58e55'), pickIcon('#6d6863', '#a29c94'), pickIcon('#b9b4ac', '#f4f1ec')];
var STAR = pixIcon(['.......k........', '......kyk.......', '......kyk.......', '.....kyyyk......', 'kkkkkyyyyykkkkk.', '.kyyyyyyyyyyyk..', '..kyyyyyyyyyk...', '...kyyyyyyyk....', '...kyyyyyyyk....', '..kyyyykyyyyk...', '..kyyyk.kyyyk...', '.kyyk.....kyyk..', '.kkk.......kkk..', '................', '................', '................'], { k: '#5a3a06', y: '#ffcf3f' });
var STAR_OFF = pixIcon(['.......k........', '......kyk.......', '......kyk.......', '.....kyyyk......', 'kkkkkyyyyykkkkk.', '.kyyyyyyyyyyyk..', '..kyyyyyyyyyk...', '...kyyyyyyyk....', '...kyyyyyyyk....', '..kyyyykyyyyk...', '..kyyyk.kyyyk...', '.kyyk.....kyyk..', '.kkk.......kkk..', '................', '................', '................'], { k: '#2a2016', y: '#5a4c3c' });
function symbolIcon(sym, ore) { // a stone block with the topic symbol chiselled in
  var c = document.createElement('canvas'); c.width = c.height = 48; var g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(T.stone._c, 0, 0, 48, 48);
  g.fillStyle = ore; g.font = '400 30px \"Tiny5\", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(0,0,0,.45)'; g.fillText(sym, 26, 27); g.fillStyle = ore; g.fillText(sym, 24, 25); return c.toDataURL();
}
var TOPIC_SYM = { add: ['+', '#ffcf3f'], sub: ['−', '#e1b796'], mul: ['×', '#6ff0f7'], div: ['÷', '#9ff28f'], mixed: ['±', '#ff9a6a'], fractions: ['½', '#ffe9a8'], percent: ['%', '#f7a8ff'], equations: ['x', '#a8d8ff'] };
var BIOME_ICON = [];
function drawIcons() {
  $('icoPause').src = pixIcon(['................', '................', '...kkk....kkk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kwk....kwk...', '...kkk....kkk...', '................', '................', '................', '................'], { k: '#1d1712', w: '#f4ecdc' });
  $('icoSnd').src = pixIcon(muted ? ['................', '................', '.....k..........', '....kw..........', '.kkkww..k...k...', '.kwwww...k.k....', '.kwwww....k.....', '.kwwww...k.k....', '.kkkww..k...k...', '....kw..........', '.....k..........', '................', '................', '................', '................', '................'] :
    ['................', '................', '.....k.....k....', '....kw..k...k...', '.kkkww...k..k...', '.kwwww...k...k..', '.kwwww...k...k..', '.kwwww...k...k..', '.kkkww...k..k...', '....kw..k...k...', '.....k.....k....', '................', '................', '................', '................', '................'], { k: '#1d1712', w: '#f4ecdc' });
}
drawIcons();

// ---------- HUD ----------
var roundId = 0, inv, stats, combo = 0, t0 = 0, pauseAt = 0, obsVein = null, tnts = [];
var fmtT = function (s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
var fracHTML = function (s) { return String(s).replace(/(\d+)\/(\d+)/g, '<span class="fr"><i>$1</i><i>$2</i></span>'); };
var SLOTS = ['log', 'coal', 'iron', 'diamond', 'tnt', 'pick'];
function hud() {
  var L = S();
  $('bar').innerHTML = SLOTS.map(function (k) { var n = k === 'pick' ? (inv.pick ? '1' : '') : (inv[k] || ''); return '<div class="slot" data-k="' + k + '"><em>' + L.names[k] + '</em><img alt="" src="' + ICON[k] + '"><span>' + n + '</span></div>'; }).join('');
  var need = { log: 8, coal: 12, iron: 3, diamond: 3 }, got = inv.got;
  var resDone = inv.tntMade >= 3 || (got.log >= need.log && got.coal >= need.coal && got.iron >= need.iron && got.diamond >= need.diamond);
  var res = ['log', 'coal', 'iron', 'diamond'].map(function (k) { var ok = got[k] >= need[k]; return '<span class="' + (ok ? 'd' : 'n') + '">' + L[k] + ' ' + Math.min(got[k], need[k]) + '/' + need[k] + '</span>'; }).join(', ');
  var rows = [[resDone, L.qRes + ': ' + res], [inv.tntMade > 0, L.qTnt], [inv.planksBroken && inv.bricksBroken, L.qWalls], [inv.pick, L.qPick], [inv.obsBroken, L.qObsT + (obsVein && !inv.obsBroken ? ' (' + obsVein.hp + ')' : '')], [inv.chest, L.qChest]];
  var html = '<b>' + L.quest + '</b>', first = true;
  for (var i = 0; i < rows.length; i++) { var done = rows[i][0]; html += '<div class="' + (done ? 'd' : first ? '' : 'n') + '">' + (i + 1) + '. ' + rows[i][1] + '</div>'; if (!done) first = false; }
  $('quest').innerHTML = html;
}
function setCombo() {
  var el = $('combo'); el.style.display = combo >= 2 ? 'block' : 'none';
  $('combok').textContent = S().streak + ' ×' + combo;
  var b = ''; for (var i = 1; i <= 5; i++) b += '<i class="' + (i <= combo ? 'f' : '') + '"></i>'; $('combob').innerHTML = b;
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); setTimeout(function () { el.classList.remove('pop'); }, 140);
}
var toastT = null; function toast(t, ms) { $('toast').textContent = t; clearTimeout(toastT); toastT = setTimeout(function () { $('toast').textContent = ''; }, ms || 2400); }
var VEIN_NAME = function (t) { var L = S(); return t === 'log' ? L.qWood : t === 'coal' ? L.qCoal : t === 'iron' ? L.qIron : t === 'diamond' ? L.qDia : L.qObs; };
var cardVein = null, cardState = '';
function showCard(v) {
  var card = $('card');
  if (!v || !v.task) { if (cardVein !== 'hint') { cardVein = 'hint'; cardState = ''; card.classList.add('on'); card.classList.remove('ok', 'no'); $('cardk').textContent = S().qTitle; $('cardq').textContent = ''; $('cardw').textContent = S().qHint; } return; }
  var st = v.state === 'wrong' ? 'no' : v.state === 'right' ? 'ok' : '';
  if (cardVein === v && cardState === st + v.task.show) return;
  cardVein = v; cardState = st + v.task.show; card.classList.add('on'); card.classList.toggle('ok', st === 'ok'); card.classList.toggle('no', st === 'no');
  $('cardk').textContent = VEIN_NAME(v.type) + (v.type === 'obsidian' ? ' (' + v.hp + ')' : '');
  $('cardq').innerHTML = fracHTML(v.task.show);
  $('cardw').innerHTML = st === 'no' ? S().wrongA + ' ' + fracHTML(v.task.a) + '.<br>' + fracHTML(v.task.why) : st === 'ok' ? S().right : '';
}

// ---------- actions ----------
var VEIN_TONE = { log: COLOR.log, coal: 0x2a2a2a, iron: COLOR.iron, diamond: COLOR.diamond, obsidian: COLOR.obsidian };
function breakAt(x, y, z, color, n) { set(x, y, z, null); burst(x + .5, y + .5, z + .5, color, n || 16, 5, .14, 1); }
function mine(center) {
  swingT = 0.001;
  var r = ray(center); if (!r) return;
  var t = r.type, lab = labelAt.get(key(r.x, r.y, r.z));
  if (lab) { answer(lab); return; }
  if (t === 'leaves') { breakAt(r.x, r.y, r.z, COLOR.leaves, 10); sfx.hit(); rebuild(); return; }
  if (t === 'obsidian') { if (!inv.pick) { toast(S().tObsNo); sfx.bad(); return; } startObsidian(r); return; }
  if (t === 'chest') { if (!inv.obsBroken) { toast(S().tChestLocked); return; } winGame(); return; }
  if (t === 'planks' || t === 'bricks') { toast(S().tWall); sfx.tick(); return; }
  if (t === 'trunk') { toast(S().tTree); sfx.tick(); return; }
  sfx.tick(); burst(r.x + .5 + r.n[0] * .5, r.y + .5 + r.n[1] * .5, r.z + .5 + r.n[2] * .5, 0x888888, 4, 2, .08, .5); toast(S().tStone);
}
function answer(lab) {
  var v = lab.vein; if (v.state !== 'ready') return;
  stats.total++;
  if (lab.value === v.task.a) {
    stats.ok++; combo++; setCombo(); v.state = 'right';
    if (stats.ok === RAMP_AT && SAVE.sel.level > 0) veins.forEach(function (o) { if (o !== v && o.state === 'ready' && o.type !== 'obsidian' && o.center.distanceTo(camera.position) > 9) newTask(o); });
    hitStop = .085; shake = Math.max(shake, .22); sfx.hit(); sfx.ok(combo);
    drawLabel(lab, lab.value, 'ok'); if (v.sign) drawSign(v, v.task.show.replace('?', v.task.a), S().right, 'ok');
    var rid = roundId;
    if (v.type === 'obsidian') { obsidianHit(v, lab); return; }
    var bonus = combo >= 5 ? 2 : combo >= 3 ? 1 : 0, gain = GAIN[v.type] + bonus;
    var order = [lab].concat(v.labels.filter(function (l) { return l !== lab; }));
    order.forEach(function (l, i) { setTimeout(function () { if (rid !== roundId) return; breakAt(l.x, l.y, l.z, VEIN_TONE[v.type], i === 0 ? 26 : 14); scene.remove(l.mesh); labelAt.delete(key(l.x, l.y, l.z)); if (i) sfx.tick(); rebuild(); }, 90 + i * 80); });
    setTimeout(function () { if (rid !== roundId) return; clearVein(v); v.state = 'done'; drawSign(v, S().done, '+' + gain + ' ' + S().names[v.type].toLowerCase(), 'ok'); }, 90 + order.length * 80 + 20);
    inv[v.type] += gain; inv.got[v.type] += gain;
    floatText(lab.x + .5, lab.y + 1, lab.z + .5, '+' + gain + (bonus ? '  (' + S().tCombo + ')' : ''));
    flyToSlot(lab.x + .5, lab.y + .5, lab.z + .5, v.type, gain);
    setTimeout(hud, 700);
  } else {
    combo = 0; setCombo(); v.state = 'wrong'; sfx.bad(); shake = Math.max(shake, .08); lab.shake = .4;
    drawLabel(lab, lab.value, 'no');
    var good = v.labels.filter(function (l) { return l.value === v.task.a; })[0]; if (good) drawLabel(good, good.value, 'ok');
    if (v.sign) drawSign(v, v.task.show.replace('?', v.task.a), v.task.why, 'no');
    var rid2 = roundId; setTimeout(function () { if (v.state === 'wrong' && rid2 === roundId) newTask(v); }, 3200);
  }
}
// obsidian: the face the player hit gets 4 numbered blocks, three right hits shatter it
function startObsidian(r) {
  if (obsVein) { toast(S().tObsCrack + ' ' + obsVein.hp); return; }
  var fx = r.n[0], fz = r.n[2]; if (!fx && !fz) { var dx = P.x - CX - .5, dz = P.z - CZ - .5; if (Math.abs(dx) > Math.abs(dz)) fx = Math.sign(dx); else fz = Math.sign(dz); }
  var rx = -fz, rz = fx, ox = CX + fx, oz = CZ + fz;
  var v = { type: 'obsidian', face: [fx, fz], labels: [], state: 'ready', hp: 3, sign: null, center: new THREE.Vector3(ox + .5, BASE + 1.5, oz + .5), ox: ox, oz: oz, rx: rx, rz: rz };
  [[-1, 1], [0, 1], [1, 1], [0, 0]].forEach(function (c) { var x = ox + rx * c[0], z = oz + rz * c[0], y = BASE + c[1]; set(x, y, z, 'obsidian'); var l = makeLabel(x, y, z, 'obsidian', v); v.labels.push(l); labelAt.set(key(x, y, z), l); });
  obsVein = v; veins.push(v); newTask(v); hud(); sfx.hit();
}
function obsidianHit(v, lab) {
  v.hp--; hud();
  for (var i = 0; i < v.labels.length; i++) v.labels[i].cracked = 3 - v.hp;
  burst(lab.x + .5, lab.y + .5, lab.z + .5, 0x4b3a72, 18, 5);
  var rid = roundId;
  if (v.hp > 0) { toast(S().tObsCrack + ' ' + v.hp); setTimeout(function () { if (rid === roundId) newTask(v); }, 900); return; }
  // shatter the whole 3x3 face
  setTimeout(function () { if (rid !== roundId) return;
    clearVein(v); v.state = 'done';
    for (var c = -1; c <= 1; c++) for (var y = BASE; y < BASE + 3; y++) { var x = v.ox + v.rx * c, z = v.oz + v.rz * c; if (get(x, y, z) === 'obsidian') breakAt(x, y, z, COLOR.obsidian, 10); }
    inv.obsBroken = true; shake = .5; hitStop = .12; sfx.boom(); rebuild(); hud(); toast(S().tObsOpen);
  }, 200);
}
function placeTNT() {
  var r = ray(); if (!r) { toast(S().tTntWhere); return; }
  if (r.type === 'obsidian') { toast(S().tTntObs); sfx.bad(); return; }
  if (!(r.type === 'planks' || r.type === 'bricks')) { toast(S().tTntWhere); return; }
  if (inv.tnt < 1) { toast(S().tNoTnt); sfx.bad(); return; }
  var p = { x: r.x + r.n[0], y: r.y + r.n[1], z: r.z + r.n[2] }; if (get(p.x, p.y, p.z)) { toast(S().tTntWhere); return; }
  inv.tnt--; hud();
  var m = new THREE.Mesh(box, [M(T.tntSide), M(T.tntSide), M(T.tntTop), M(T.tntTop), M(T.tntSide), M(T.tntSide)]); m.position.set(p.x + .5, p.y + .5, p.z + .5); scene.add(m);
  toast(S().tFuse); tnts.push({ m: m, p: p, t: 3, flash: 0 });
}
function explode(p) {
  var cx = p.x + .5, cy = p.y + .5, cz = p.z + .5, pl = 0, br = 0, cracked = 0;
  for (var x = p.x - 3; x <= p.x + 3; x++) for (var y = p.y - 3; y <= p.y + 3; y++) for (var z = p.z - 3; z <= p.z + 3; z++) {
    var t = get(x, y, z); if (!t) continue; if (Math.hypot(x + .5 - cx, y + .5 - cy, z + .5 - cz) > 2.6) continue;
    if (t === 'planks') { set(x, y, z, null); pl++; burst(x + .5, y + .5, z + .5, COLOR.planks, 3, 7, .25, 1.6); }
    else if (t === 'bricks') { var k = key(x, y, z), h = (hp.get(k) || 2) - 1; if (h <= 0) { hp.delete(k); set(x, y, z, null); br++; burst(x + .5, y + .5, z + .5, COLOR.bricks, 3, 7, .25, 1.6); } else { hp.set(k, h); cracked++; } }
    else if (t === 'leaves') set(x, y, z, null);
  }
  if (pl) inv.planksBroken = true; if (br) inv.bricksBroken = true;
  fire(cx, cy, cz, quality < 2 ? 18 : 36); smoke(cx, cy, cz, quality < 2 ? 8 : 18); sfx.boom(); rebuild();
  flashLight.position.set(cx, cy + 1, cz); flashLight.intensity = 6; $('flash').style.opacity = .6; setTimeout(function () { $('flash').style.opacity = 0; }, 90);
  fireball.position.set(cx, cy, cz); fireball.visible = true; fbT = 0;
  var dist = Math.hypot(P.x - cx, P.z - cz); shake = Math.max(.15, .9 - dist * .06); hitStop = .06;
  if (dist < 2.2) { P.vy = 6; toast(S().tKnock); } else toast(pl || br ? S().tBoom : cracked ? S().tCrack : S().tBoom);
  hud();
}

// ---------- crafting ----------
var RECIPES = [
  { id: 'tnt', name: 'rTnt', need: { coal: 4, log: 2, iron: 1 }, icon: function () { return ICON.tnt; }, can: function () { return true; }, make: function () { inv.tnt++; inv.tntMade++; } },
  { id: 'pick', name: 'rPick', need: { diamond: 3, log: 2 }, icon: function () { return ICON.pick; }, can: function () { return !inv.pick; }, make: function () { inv.pick = true; setPickTier(true); sfx.win(); } }
];
function toggleCraft() {
  if (!started || won) return;
  var on = !$('craft').classList.contains('on'); $('craft').classList.toggle('on', on); uiOpen = on;
  if (on) { releaseLock(); renderCraft(); } else if (!isTouch && !lockFailed && lockOK === false && mode !== 'lock' && wasLocked) tryLock();
}
var wasLocked = false;
function renderCraft() {
  var L = S();
  $('recipes').innerHTML = RECIPES.map(function (r, i) {
    var ok = r.can(), ings = '';
    for (var k in r.need) { var miss = (inv[k] || 0) < r.need[k]; if (miss) ok = false; ings += '<div class="slot' + (miss ? ' miss' : '') + '"><img alt="" src="' + ICON[k] + '"><span>' + (inv[k] || 0) + '/' + r.need[k] + '</span></div>'; }
    return '<div class="recipe"><div class="name">' + L[r.name] + '</div><div class="ings">' + ings + '</div><div class="arrow">→</div><div class="slot res"><img alt="" src="' + r.icon() + '"></div><button class="pbtn' + (ok ? ' gold' : '') + '" data-r="' + i + '"' + (ok ? '' : ' disabled') + '>' + (r.can() ? L.craft : L.crafted) + '</button></div>';
  }).join('');
  var bs = $('recipes').querySelectorAll('button[data-r]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () { var r = RECIPES[+this.getAttribute('data-r')]; for (var k in r.need) inv[k] -= r.need[k]; r.make(); sfx.ok(3); toast(S().crafted + ': ' + S()[r.name]); renderCraft(); hud(); };
}
$('c_close').onclick = toggleCraft;

// ---------- pause / menu / win ----------
function setPause(on) {
  if (!started || won) return; paused = on; $('pause').classList.toggle('on', on);
  if (on) { pauseAt = performance.now(); releaseLock(); } else { t0 += performance.now() - pauseAt; }
}
$('pausebtn').onclick = function () { setPause(!paused); };
$('mute').onclick = toggleMute;
$('resume').onclick = function () { setPause(false); if (wasLocked && !lockFailed) tryLock(); };
$('pmenu').onclick = toMenu; $('winmenu').onclick = toMenu;
$('again').onclick = function () { if (wasLocked && !lockFailed && !isTouch) tryLock(); startGame(true); };
function toMenu() {
  roundId++; started = false; paused = false; uiOpen = false; won = false; releaseLock();
  ['craft', 'win', 'pause'].forEach(function (i) { $(i).classList.remove('on'); });
  $('hud').classList.remove('on'); $('touch').classList.remove('on'); $('card').classList.remove('on'); cardVein = null;
  renderMenu(); $('menu').classList.add('on');
}
function key2() { return SAVE.sel.topic + '-' + SAVE.sel.level; }
function renderMenu() {
  var L = S(), sel = SAVE.sel, ts = totalStars();
  if (BIOME_NEED[sel.biome] > ts) sel.biome = 0;
  $('topics').innerHTML = TOPICS.map(function (t) { var s = TOPIC_SYM[t]; return '<button class="slotbtn' + (sel.topic === t ? ' on' : '') + '" data-t="' + t + '"><img alt="" src="' + symbolIcon(s[0], s[1]) + '"><span>' + L.topics[t] + '</span></button>'; }).join('');
  $('levels').innerHTML = [0, 1, 2].map(function (l) { return '<button class="slotbtn' + (sel.level === l ? ' on' : '') + '" data-l="' + l + '"><img alt="" src="' + LEVEL_ICON[l] + '"><span>' + L.levels[l] + '<br>' + L.levelsShort[l] + '</span></button>'; }).join('');
  $('biomes').innerHTML = [0, 1, 2].map(function (b) { var lock = BIOME_NEED[b] > ts; return '<button class="slotbtn' + (sel.biome === b ? ' on' : '') + (lock ? ' locked' : '') + '" data-b="' + b + '"' + (lock ? ' aria-disabled="true"' : '') + '><img alt="" src="' + BIOME_ICON[b] + '"><span>' + L.biomes[b] + (lock ? '<br>' + L.needStars + ' ' + BIOME_NEED[b] : '') + '</span></button>'; }).join('');
  var hook = function (sel2, attr, f) { var bs = document.querySelectorAll(sel2); for (var i = 0; i < bs.length; i++) bs[i].onclick = f; };
  hook('#topics .slotbtn', 't', function () { sel.topic = this.getAttribute('data-t'); save(); renderMenu(); });
  hook('#levels .slotbtn', 'l', function () { sel.level = +this.getAttribute('data-l'); save(); renderMenu(); });
  hook('#biomes .slotbtn', 'b', function () { var b = +this.getAttribute('data-b'); if (BIOME_NEED[b] > totalStars()) { sfx.bad(); return; } sel.biome = b; save(); renderMenu(); setBiome(b); });
  var b = SAVE.best[key2()], st = SAVE.stars[key2()] | 0;
  $('bestline').textContent = (b ? L.best + ': ' + fmtT(b) + '   ' : '') + (st ? '★'.repeat(st) + '   ' : '') + ts + ' ' + L.stars;
}
var langBtns = document.querySelectorAll('[data-lang]');
for (var lbi = 0; lbi < langBtns.length; lbi++) langBtns[lbi].onclick = function () { LANG = this.getAttribute('data-lang'); SAVE.lang = LANG; save(); applyLang(); renderMenu(); };
$('go').onclick = function () { if (!isTouch && !lockFailed) { wasLocked = true; tryLock(); } ac(); if (!muted && AC) AC.resume(); startGame(true); };

function setBiome(b) { if (b === biome && veins.length) return; biome = b; paintBiome(b); disposeVeins(); buildWorld(); rebuild(); veins.forEach(function (v) { drawPreview(v); }); }
function drawPreview(v) { // menu world: show a sample task so the veins look alive
  var t = BCMath.make(SAVE.sel.topic, SAVE.sel.level, LANG); v.task = t; for (var i = 0; i < v.labels.length; i++) drawLabel(v.labels[i], t.opts[i], null); drawSign(v, t.show);
}
function startGame(fromClick) {
  if (biome !== SAVE.sel.biome) { biome = SAVE.sel.biome; paintBiome(biome); }
  roundId++; disposeVeins(); buildWorld(); rebuild();
  stats = { ok: 0, total: 0 }; veins.forEach(newTask);
  inv = { log: 0, coal: 0, iron: 0, diamond: 0, tnt: 0, tntMade: 0, pick: false, got: { log: 0, coal: 0, iron: 0, diamond: 0 } };
  combo = 0; setCombo(); setPickTier(false);
  P.x = CX + .5; P.y = BASE + .01; P.z = 3.5; P.vy = 0; P.yaw = Math.PI; P.pitch = -.12;
  tnts.forEach(function (t) { scene.remove(t.m); }); tnts = [];
  won = false; paused = false; uiOpen = false; started = true; t0 = performance.now();
  ['craft', 'win', 'pause'].forEach(function (i) { $(i).classList.remove('on'); });
  $('menu').classList.remove('on'); $('hud').classList.add('on'); $('touch').classList.add('on');
  hud(); toast(S().tStart, 3200);
  if (fromClick !== true) wasLocked = false;
}
function winGame() {
  if (won) return; won = true; inv.chest = true; uiOpen = true; releaseLock(); sfx.win(); hud();
  var s = Math.round((performance.now() - t0) / 1000), k = key2();
  var errors = stats.total - stats.ok, stars = errors <= 1 ? 3 : errors <= 4 ? 2 : 1;
  var before = totalStars(), rec = false, prev = SAVE.best[k];
  if (!prev || s < prev) { rec = !!prev; SAVE.best[k] = s; }
  if ((SAVE.stars[k] | 0) < stars) SAVE.stars[k] = stars;
  save(); var after = totalStars(), unlock = '';
  for (var b = 1; b < 3; b++) if (before < BIOME_NEED[b] && after >= BIOME_NEED[b]) unlock = S().biomes[b];
  for (var i = 0; i < 8; i++) setTimeout(function () { fire(CX + .5, BASE + 1.2, CZ + .5, 10); burst(CX + .5, BASE + 1.2, CZ + .5, pick([0xffcf3f, 0x5decf5, 0xffffff]), 8, 6, .16, 1.4); }, i * 160);
  set(CX, BASE, CZ, null); rebuild(); burst(CX + .5, BASE + .5, CZ + .5, COLOR.chest, 24, 6, .2, 1.4);
  $('stars').innerHTML = [0, 1, 2].map(function (i) { return '<img alt="" src="' + (i < stars ? STAR : STAR_OFF) + '">'; }).join('');
  var imgs = $('stars').querySelectorAll('img'); for (var j = 0; j < imgs.length; j++) (function (im, j) { setTimeout(function () { im.classList.add('in'); if (j < stars) sfx.ok(j + 2); }, 450 + j * 260); })(imgs[j], j);
  $('wintext').textContent = S().winTxt({ ok: stats.ok, total: stats.total, time: fmtT(s), rec: rec, unlock: unlock });
  setTimeout(function () { $('win').classList.add('on'); }, 900);
  try { window.__rtsComplete && window.__rtsComplete({ score: s }); } catch (e) {}
  try { window.parent.postMessage({ type: 'rts-game-result', game: GAME_ID, topic: SAVE.sel.topic, level: LEVEL_IDS[SAVE.sel.level], correct: stats.ok, total: stats.total, stars: stars }, '*'); } catch (e) {}
}

// ---------- quality auto-tune ----------
var fpsAcc = 0, fpsN = 0, lowFor = 0;
function applyQuality() {
  if (quality >= 2) return;
  if (quality === 1) { renderer.setPixelRatio(1); clouds.visible = false; }
  else { renderer.setPixelRatio(.6); clouds.visible = false; scene.fog.near = 18; scene.fog.far = Math.min(scene.fog.far, 44); camera.far = 52; camera.updateProjectionMatrix(); }
  renderer.setSize(innerWidth, innerHeight);
}
// software rasterizers (SwiftShader, llvmpipe) start in the lightest mode
try { var gl0 = renderer.getContext(), rn = String(gl0.getParameter(gl0.RENDERER)); if (/^webkit webgl$/i.test(rn)) { var dbg = gl0.getExtension('WEBGL_debug_renderer_info'); if (dbg) rn = String(gl0.getParameter(dbg.UNMASKED_RENDERER_WEBGL)); } if (/swiftshader|llvmpipe|software|basic render/i.test(rn)) { quality = 1; applyQuality(); } } catch (e) {}
function perfTick(dt) {
  if (paused || document.hidden || quality === 0) return; // quality 0 is the floor
  fpsAcc += dt; fpsN++;
  if (fpsAcc >= .5) { var fps = fpsN / fpsAcc; lowFor = fps < 40 ? lowFor + fpsAcc : 0; fpsAcc = 0; fpsN = 0;
    if (lowFor >= 3) { quality--; lowFor = 0; applyQuality(); if (started) toast(S().tLow); } }
}

// ---------- loop ----------
var last = performance.now(), menuAng = 0, raf = 0, tmShown = '', _shk = new THREE.Vector3();
function nearestVein() {
  var best = null, bd = 81;
  if (mode === 'lock' || isTouch) { var r = ray(true, 7); if (r) { var l = labelAt.get(key(r.x, r.y, r.z)); if (l) return l.vein; } }
  else { var r2 = ray(false, 7); if (r2) { var l2 = labelAt.get(key(r2.x, r2.y, r2.z)); if (l2) return l2.vein; } }
  for (var i = 0; i < veins.length; i++) { var v = veins[i]; if (v.state === 'done' || !v.task) continue; var d = (v.center.x - P.x) * (v.center.x - P.x) + (v.center.z - P.z) * (v.center.z - P.z); if (d < bd) { bd = d; best = v; } }
  return best;
}
function loop(now) {
  raf = requestAnimationFrame(loop);
  var rawDt = (now - last) / 1000, dt = Math.min(.05, rawDt); last = now; perfTick(Math.min(rawDt, 1));
  if (hitStop > 0) { hitStop -= dt; dt = 0; }
  if (started && !paused) {
    if (!uiOpen) physics(dt);
    camera.position.set(P.x, P.y + 1.6, P.z); camera.rotation.order = 'YXZ'; camera.rotation.set(P.pitch, P.yaw, 0);
    pickaxe.visible = !won;
  } else if (!started) { // menu: slow orbit around the fortress
    menuAng += dt * .05; camera.position.set(CX + Math.sin(menuAng) * 23, 13, CZ + Math.cos(menuAng) * 23); camera.lookAt(CX - Math.cos(menuAng) * 6, 4, CZ + Math.sin(menuAng) * 6); pickaxe.visible = false;
  }
  if (shake > 0) { camera.position.x += (Math.random() - .5) * shake; camera.position.y += (Math.random() - .5) * shake; shake = Math.max(0, shake - dt * 1.8); }
  if (swingT > 0) { swingT += dt * 5.5; var k = swingT < .5 ? swingT * 2 : 2 - swingT * 2; pickaxe.rotation.x = .25 - k * 1.1; pickaxe.position.z = -.72 - k * .12; if (swingT >= 1) { swingT = 0; pickaxe.rotation.x = .25; pickaxe.position.z = -.72; } }
  flashLight.intensity = Math.max(0, flashLight.intensity - dt * 12);
  if (fireball.visible) { fbT += dt / .55; fireball.scale.setScalar(.5 + fbT * 3.2); fireball.material.opacity = Math.max(0, .9 * (1 - fbT)); fireball.material.color.setHex(fbT < .4 ? 0xfff0a0 : 0xff7a20); if (fbT >= 1) fireball.visible = false; }
  if (started && !paused) for (var i = tnts.length - 1; i >= 0; i--) {
    var t = tnts[i]; t.t -= dt; t.flash += dt; var on = Math.floor(t.flash * (t.t < 1 ? 10 : 4)) % 2 === 0;
    for (var j = 0; j < 6; j++) t.m.material[j].map = on ? T.white : (j === 2 || j === 3 ? T.tntTop : T.tntSide);
    t.m.scale.setScalar(t.t < .4 ? 1 + (.4 - t.t) * .6 : 1);
    if (Math.floor(t.flash * 4) !== Math.floor((t.flash - dt) * 4)) sfx.fuse();
    if (t.t <= 0) { scene.remove(t.m); tnts.splice(i, 1); explode(t.p); }
  }
  // wrong-answer wobble on labels
  for (var vi = 0; vi < veins.length; vi++) { var ls = veins[vi].labels; for (var li = 0; li < ls.length; li++) { var lb = ls[li]; if (lb.shake > 0) { lb.shake -= dt; lb.mesh.position.x = lb.x + .5 + Math.sin(lb.shake * 60) * .05 * lb.shake; if (lb.shake <= 0) lb.mesh.position.x = lb.x + .5; } } }
  if (!paused) { updateParts(dt); updateFloats(dt); }
  if (clouds.visible) for (var c = 0; c < clouds.children.length; c++) { var cl = clouds.children[c]; cl.position.x += dt * .6; if (cl.position.x > 80) cl.position.x = -40; }
  if (started && !uiOpen && !paused) {
    var r = isTouch ? null : ray(false); if (r) { sel.visible = true; sel.position.set(r.x + .5, r.y + .5, r.z + .5); } else sel.visible = false;
    showCard(nearestVein());
    var ts = won ? tmShown : fmtT(Math.round((now - t0) / 1000)); if (ts !== tmShown) { tmShown = ts; $('tm').textContent = ts; }
  } else sel.visible = false;
  renderer.render(scene, camera);
}
document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; if (started && !won && !paused) setPause(true); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } });

// ---------- boot ----------
function boot() {
  setLoad(0.8);
  BIOME_ICON = [iconBlock(T.grassSide), null, null];
  paintBiome(1); BIOME_ICON[1] = iconBlock(T.grassSide); paintBiome(2); BIOME_ICON[2] = iconBlock(T.grassSide);
  paintBiome(0); BIOME_ICON[0] = iconBlock(T.grassSide);
  biome = -1; setBiome(BIOME_NEED[SAVE.sel.biome] <= totalStars() ? SAVE.sel.biome : 0);
  setLoad(1);
  setTimeout(function () { $('loading').style.display = 'none'; }, 150);
  raf = requestAnimationFrame(loop);
  if (urlTopic || urlLevel != null) startGame(false); else { renderMenu(); $('menu').classList.add('on'); }
}
var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('400 32px "Tiny5"'), document.fonts.load('700 32px "PT Sans"'), document.fonts.load('400 16px "PT Sans"')]).catch(function () {}) : Promise.resolve();
var booted = false; var bootOnce = function () { if (booted) return; booted = true; boot(); };
fontsReady.then(bootOnce); setTimeout(bootOnce, 2500);

// test hooks
window.__bc = { get inv() { return inv; }, get veins() { return veins; }, get stats() { return stats; }, P: P, mine: mine, answer: answer, startGame: startGame, winGame: winGame, explode: explode, get state() { return { started: started, paused: paused, won: won, mode: mode, quality: quality }; },
  give: function () { inv.log += 20; inv.coal += 20; inv.iron += 10; inv.diamond += 10; hud(); }, camera: camera, renderer: renderer, toggleCraft: toggleCraft, placeTNT: placeTNT, rebuild: rebuild, get: get, startObsidian: startObsidian, get obsVein() { return obsVein; } };
})();
