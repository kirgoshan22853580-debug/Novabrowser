const homeView = document.getElementById('homeView');
const browserView = document.getElementById('browserView');
const addressInput = document.getElementById('addressInput');
const toolbarAddress = document.getElementById('toolbarAddress');
const webFrame = document.getElementById('webFrame');
const frameNotice = document.getElementById('frameNotice');
const statusText = document.getElementById('statusText');

let currentUrl = '';
let historyStack = [];
let historyIndex = -1;
let noticeTimer;

function normalizeInput(value) {
  const text = value.trim();
  if (!text) return '';
  if (/^(https?:\/\/)/i.test(text)) return text;
  if (/^localhost(:\d+)?([/?#].*)?$/i.test(text) || /^[\w.-]+\.[a-z]{2,}([/:?#].*)?$/i.test(text)) {
    return 'https://' + text;
  }
  return 'https://www.google.com/search?q=' + encodeURIComponent(text);
}

function showBrowser() {
  homeView.classList.add('hidden');
  browserView.classList.remove('hidden');
}
function showHome() {
  browserView.classList.add('hidden');
  homeView.classList.remove('hidden');
  statusText.textContent = 'NOVA готова к работе';
}
function navigate(value, addHistory = true) {
  const url = normalizeInput(value);
  if (!url) return;
  currentUrl = url;
  toolbarAddress.value = url;
  showBrowser();
  frameNotice.classList.remove('show');
  clearTimeout(noticeTimer);
  webFrame.src = url;
  statusText.textContent = 'Открываем страницу…';
  if (addHistory) {
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(url);
    historyIndex = historyStack.length - 1;
  }
  // Many websites block iframe embedding. Show a clear fallback instead of a blank page.
  noticeTimer = setTimeout(() => {
    frameNotice.classList.add('show');
    statusText.textContent = 'Если страница не загрузилась, откройте её отдельно';
  }, 4500);
  webFrame.onload = () => {
    clearTimeout(noticeTimer);
    statusText.textContent = 'Страница загружена или отвечает';
  };
}
document.getElementById('searchForm').addEventListener('submit', e => {
  e.preventDefault(); navigate(addressInput.value);
});
document.getElementById('toolbarForm').addEventListener('submit', e => {
  e.preventDefault(); navigate(toolbarAddress.value);
});
document.querySelectorAll('.quick-links button').forEach(button => {
  button.addEventListener('click', () => navigate(button.dataset.url));
});
document.getElementById('homeButton').addEventListener('click', e => { e.preventDefault(); showHome(); });
document.getElementById('toolbarHome').addEventListener('click', showHome);
document.getElementById('reloadBtn').addEventListener('click', () => { if (currentUrl) navigate(currentUrl, false); });
document.getElementById('backBtn').addEventListener('click', () => {
  if (historyIndex > 0) { historyIndex--; navigate(historyStack[historyIndex], false); }
});
document.getElementById('forwardBtn').addEventListener('click', () => {
  if (historyIndex < historyStack.length - 1) { historyIndex++; navigate(historyStack[historyIndex], false); }
});
document.getElementById('openExternal').addEventListener('click', () => {
  if (currentUrl) window.open(currentUrl, '_blank', 'noopener,noreferrer');
});
document.getElementById('bookmarkBtn').addEventListener('click', () => {
  if (!currentUrl) return;
  const saved = JSON.parse(localStorage.getItem('novaBookmarks') || '[]');
  if (!saved.includes(currentUrl)) saved.push(currentUrl);
  localStorage.setItem('novaBookmarks', JSON.stringify(saved));
  document.getElementById('bookmarkBtn').textContent = '★';
  statusText.textContent = 'Ссылка добавлена в избранное на этом устройстве';
});
