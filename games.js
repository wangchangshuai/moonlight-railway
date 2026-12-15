const categories = {
  spatial: '空间思维',
  logic: '逻辑思维',
  math: '数学',
};

// Add each new game here. A game can appear in more than one category.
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
  const logo = element('img');
  logo.src = game.logo;
  logo.alt = '';
  icon.append(logo);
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
