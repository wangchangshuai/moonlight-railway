const categories = {
  spatial: '空间思维',
  logic: '逻辑思维',
  math: '数学',
};

// Add each new game here. A game can appear in more than one category.
const cargoArtwork = 'data:image/webp;base64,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';

const games = [
  {
    title: '月光小火车',
    genre: '益智解谜',
    categories: ['spatial', 'logic'],
    description: '旋转轨道，按顺序收齐星星，开到终点。全程 22 关。',
    href: '月光小火车.html',
    image: 'game-assets/moonlight-board.webp',
    logo: 'game-assets/moonlight-logo.svg',
  },
  {
    title: '积木装车',
    genre: '益智解谜',
    categories: ['spatial', 'logic', 'math'],
    description: '把积木搬上车，拉杆试跑，让货车通过称重台和扫描门。含 3 道货运关和 6 道独立练习。',
    href: '积木装车.html',
    image: cargoArtwork,
  },
];

const filters = document.getElementById('filters');
const grid = document.getElementById('games');
const count = document.getElementById('count');
const empty = document.getElementById('empty');
const categoryButtons = new Map();

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function gameCard(game) {
  const card = element('article', 'game');
  const preview = element('img', 'game-image');
  preview.src = game.image;
  preview.alt = '';
  preview.width = 960;
  preview.height = 600;
  const info = element('div', 'game-info');
  const title = element('div', 'game-title');
  const icon = element('span', 'game-logo');
  if (game.logo) {
    const logo = element('img');
    logo.src = game.logo;
    logo.alt = '';
    icon.append(logo);
  } else {
    icon.textContent = '▦';
    icon.setAttribute('aria-hidden', 'true');
  }
  title.append(icon, element('h3', '', game.title));
  const tags = element('div', 'tags');
  for (const tag of [game.genre, ...game.categories.map(id => categories[id])]) {
    tags.append(element('span', 'tag', tag));
  }
  const play = element('a', 'play', '开始玩 →');
  play.href = game.href;
  play.setAttribute('aria-label', '开始玩' + game.title);
  info.append(title, tags, element('p', '', game.description), play);
  card.append(preview, info);
  return card;
}

function selectCategory(category) {
  const matches = category === 'all' ? games : games.filter(game => game.categories.includes(category));
  for (const [key, button] of categoryButtons) button.setAttribute('aria-pressed', String(key === category));
  grid.replaceChildren(...matches.map(gameCard));
  count.textContent = matches.length + ' 款游戏';
  empty.hidden = matches.length > 0;
}

for (const [key, title] of [['all', '全部游戏'], ...Object.entries(categories)]) {
  const button = element('button', 'filter', title);
  button.type = 'button';
  button.addEventListener('click', () => selectCategory(key));
  categoryButtons.set(key, button);
  filters.append(button);
}
selectCategory('all');
