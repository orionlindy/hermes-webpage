const body = document.body;
const themeButton = document.getElementById('shuffle-theme');
const transmissions = Array.from(document.querySelectorAll('.transmission'));
const quoteBox = document.getElementById('quote-box');
const terminal = document.getElementById('terminal-lines');

const themes = ['', 'theme-b', 'theme-c'];
let themeIndex = 0;

themeButton?.addEventListener('click', () => {
  body.classList.remove(...themes.filter(Boolean));
  themeIndex = (themeIndex + 1) % themes.length;
  if (themes[themeIndex]) body.classList.add(themes[themeIndex]);
});

transmissions.forEach((card) => {
  card.addEventListener('click', () => {
    transmissions.forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    quoteBox.textContent = `“${card.dataset.quote}”`;
  });
});

const rotatingLines = [
  '> scanning horizon: no boredom detected',
  '> rerouting through the impossible shortcut',
  '> taste engine: calibrated',
  '> building beautiful things at unsafe speeds',
  '> done is warming up in the next room'
];

let lineIndex = 0;
setInterval(() => {
  if (!terminal) return;
  const line = document.createElement('p');
  line.textContent = rotatingLines[lineIndex % rotatingLines.length];
  lineIndex += 1;
  terminal.prepend(line);
  while (terminal.children.length > 5) {
    terminal.removeChild(terminal.lastElementChild);
  }
}, 2200);
