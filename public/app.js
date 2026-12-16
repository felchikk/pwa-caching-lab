const networkStatus = document.getElementById('networkStatus');
const swStatus = document.getElementById('swStatus');
const newsList = document.getElementById('newsList');
const tipsList = document.getElementById('tipsList');
const newsTime = document.getElementById('newsTime');
const tipsTime = document.getElementById('tipsTime');
const refreshBtn = document.getElementById('refreshBtn');
const installBtn = document.getElementById('installBtn');

let deferredPrompt = null;

function updateNetworkStatus() {
  if (navigator.onLine) {
    networkStatus.textContent = 'Онлайн';
    networkStatus.classList.remove('offline');
  } else {
    networkStatus.textContent = 'Офлайн';
    networkStatus.classList.add('offline');
  }
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

async function loadNews() {
  try {
    const res = await fetch('/api/news');
    const data = await res.json();
    newsTime.textContent = 'Время сервера: ' + (data.serverTime || '—');
    newsList.innerHTML = '';
    const items = data.items || [];
    for (let i = 0; i < items.length; i++) {
      const card = document.createElement('div');
      card.className = 'card';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = items[i].title;
      const cat = document.createElement('div');
      cat.className = 'cat';
      cat.textContent = items[i].category;
      const text = document.createElement('div');
      text.className = 'text';
      text.textContent = items[i].summary;
      card.appendChild(title);
      card.appendChild(cat);
      card.appendChild(text);
      newsList.appendChild(card);
    }
  } catch (e) {
    newsTime.textContent = 'Нет соединения';
  }
}

async function loadTips() {
  try {
    const res = await fetch('/api/tips');
    const data = await res.json();
    tipsTime.textContent = 'Обновлено: ' + (data.updatedAt || '—');
    tipsList.innerHTML = '';
    const items = data.items || [];
    for (let i = 0; i < items.length; i++) {
      const card = document.createElement('div');
      card.className = 'card';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = items[i].title;
      const text = document.createElement('div');
      text.className = 'text';
      text.textContent = items[i].text;
      card.appendChild(title);
      card.appendChild(text);
      tipsList.appendChild(card);
    }
  } catch (e) {
    tipsTime.textContent = 'Нет соединения';
  }
}

refreshBtn.addEventListener('click', function () {
  loadNews();
  loadTips();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async function () {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      swStatus.textContent = 'SW активен, scope: ' + reg.scope;
    } catch (err) {
      swStatus.textContent = 'Ошибка SW: ' + err.message;
    }
  });
}

window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'inline-block';
});

installBtn.addEventListener('click', async function () {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.style.display = 'none';
});

window.addEventListener('appinstalled', function () {
  installBtn.style.display = 'none';
});

loadNews();
loadTips();