const express = require('express');
const path = require('path');

const app = express();
const publicDir = path.join(__dirname, 'public');

app.use(express.static(publicDir));

const news = [
  { id: 1, title: 'Выход Node.js 22 LTS', category: 'Node', summary: 'Новая версия с улучшенной производительностью и поддержкой нативного WebSocket.' },
  { id: 2, title: 'Chrome 130: новые возможности PWA', category: 'Браузеры', summary: 'Улучшенная поддержка установки приложений и фоновой синхронизации.' },
  { id: 3, title: 'Service Worker API: итоги года', category: 'Web', summary: 'Статистика внедрения и новые паттерны кэширования.' },
  { id: 4, title: 'Express 5 официально стабилен', category: 'Node', summary: 'Обновлённый роутинг, асинхронные обработчики по умолчанию.' },
  { id: 5, title: 'Cache API: практики 2026', category: 'Web', summary: 'Как правильно версионировать кэши и не забивать диск.' },
  { id: 6, title: 'PWA на десктопе: тренды', category: 'PWA', summary: 'Всё больше пользователей устанавливают веб-приложения вместо нативных.' }
];

const tips = [
  { id: 1, title: 'Клонируйте Response', text: 'Перед cache.put всегда вызывайте response.clone() — поток тела одноразовый.' },
  { id: 2, title: 'sw.js в корне', text: 'Файл Service Worker кладите в корень сайта, чтобы его scope покрывал все маршруты.' },
  { id: 3, title: 'Очищайте старые кэши', text: 'В событии activate перебирайте caches.keys() и удаляйте устаревшие версии.' },
  { id: 4, title: 'skipWaiting + clients.claim', text: 'Ускоряют активацию нового SW без закрытия вкладок пользователя.' },
  { id: 5, title: 'Проверяйте response.ok', text: 'Не кэшируйте ответы 404/500 — иначе сломанный ответ застрянет в кэше.' }
];

app.get('/api/news', function (req, res) {
  res.json({
    serverTime: new Date().toISOString(),
    items: news
  });
});

app.get('/api/tips', function (req, res) {
  setTimeout(function () {
    res.json({
      updatedAt: new Date().toISOString(),
      items: tips
    });
  }, 700);
});

app.listen(3000, function () {
  console.log('http://localhost:3000');
});