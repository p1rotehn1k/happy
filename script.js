// 1. Инициализация Telegram WebApp
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand(); // Развернуть на весь экран
}

// 2. Настройки
// Укажи здесь полный HTTPS-адрес твоего сайта с поздравлением
const GREETING_URL = 'https://твой-сайт-с-поздравлением.com';
// Дата, до которой идёт отсчёт (1 января 2027, 00:00:00)
const TARGET_DATE = new Date('2027-01-01T00:00:00');

const timerEl = document.getElementById('timer');
const buttonEl = document.getElementById('gift-button');

// 3. Функция обновления таймера
function updateTimer() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    // Время пришло! Скрываем таймер, показываем кнопку
    timerEl.classList.add('hidden');
    buttonEl.style.display = 'block';
    return; // Останавливаем дальнейшие вызовы
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timerEl.innerHTML = `
    ${days} <span>дней</span>
    ${hours.toString().padStart(2, '0')} <span>часов</span>
    ${minutes.toString().padStart(2, '0')} <span>минут</span>
    ${seconds.toString().padStart(2, '0')} <span>секунд</span>
  `;
}

// Запускаем таймер сразу и обновляем каждую секунду
updateTimer();
const intervalId = setInterval(() => {
  if (buttonEl.style.display === 'block') {
    clearInterval(intervalId);
  } else {
    updateTimer();
  }
}, 1000);

// 4. Обработчик кнопки: открывает ссылку в внешнем браузере
buttonEl.addEventListener('click', () => {
  if (tg) {
    // Важно: вызываем только в ответ на действие пользователя (клик)
    tg.openLink(GREETING_URL, {
      try_instant_view: false,
      external: true // Принудительно открыть во внешнем браузере
    });
  } else {
    // Запасной вариант, если страница открыта не в Telegram
    window.open(GREETING_URL, '_blank');
  }
});