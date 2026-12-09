// 1. Инициализация Telegram
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// 2. Настройки
const GREETING_URL = 'https://p1rotehn1k.github.io/ny/'; 
// Дата (для теста таймера можно поставить вчерашнюю дату, например '2023-01-01T00:00:00')
const TARGET_DATE = new Date('2027-01-01T00:00:00');

const timerEl = document.getElementById('timer');
const buttonEl = document.getElementById('gift-button');

let intervalId;

// 3. Логика таймера
function pad(n) { return n.toString().padStart(2, '0'); }

function updateTimer() {
  const diff = TARGET_DATE - new Date();

  if (diff <= 0) {
    timerEl.style.display = 'none';
    buttonEl.style.display = 'inline-block';
    if (intervalId) clearInterval(intervalId);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timerEl.innerHTML = `
    <div class="unit"><span class="value">${pad(days)}</span><span class="label">дней</span></div>
    <div class="unit"><span class="value">${pad(hours)}</span><span class="label">часов</span></div>
    <div class="unit"><span class="value">${pad(minutes)}</span><span class="label">минут</span></div>
    <div class="unit"><span class="value">${pad(seconds)}</span><span class="label">секунд</span></div>
  `;
}

updateTimer();
intervalId = setInterval(updateTimer, 1000);

// 4. Кнопка перехода на сайт
buttonEl.addEventListener('click', () => {
  if (tg?.openLink) {
    tg.openLink(GREETING_URL, { try_instant_view: false, external: true });
  } else {
    window.location.href = GREETING_URL;
  }
});

// 5. Генерация СНЕГА
function createSnow(count = 70) {
  const container = document.getElementById('snow');
  if (!container) return;
  
  const symbols = ['❄', '❅', '❆', '•'];
  
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    
    const size = 6 + Math.random() * 14;
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 12;
    const delay = -Math.random() * duration;
    const drift = (Math.random() - 0.5) * 100;
    
    flake.style.left = `${left}%`;
    flake.style.fontSize = `${size}px`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', `${drift}px`);
    flake.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
    
    container.appendChild(flake);
  }
}

// 6. Генерация ГИРЛЯНДЫ
function createGarland(count = 14) {
  const garland = document.querySelector('.garland');
  if (!garland) return;
  
  const colors = ['#fca5a5', '#fcd34d', '#86efac', '#93c5fd', '#f9a8d4'];
  
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement('span');
    bulb.className = 'bulb';
    const t = i / (count - 1);
    const x = t * 100;
    const y = 10 + Math.sin(t * Math.PI) * 18;
    
    bulb.style.left = `calc(${x}% - 5px)`;
    bulb.style.top = `${y}px`;
    const color = colors[i % colors.length];
    bulb.style.background = color;
    bulb.style.color = color;
    bulb.style.animationDelay = `${(i % 4) * 0.25}s`;
    
    garland.appendChild(bulb);
  }
}

// ЗАПУСКАЕМ ВСЕ СРАЗУ ПРИ ЗАГРУЗКЕ
createSnow(70);
createGarland();