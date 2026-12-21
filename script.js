
const homeView = document.getElementById('homeView');
const browserView = document.getElementById('browserView');
const addressInput = document.getElementById('addressInput');
const toolbarAddress = document.getElementById('toolbarAddress');
const webFrame = document.getElementById('webFrame');
const frameNotice = document.getElementById('frameNotice');
const statusText = document.getElementById('statusText');

let currentUrl = '';

function handleInput(value) {
  const text = value.trim();
  if (!text) return;

  const isAddress =
    /^(https?:\/\/)/i.test(text) ||
    /^[\w-]+\.[a-z]{2,}/i.test(text);

  if (isAddress) {
    const url = /^https?:\/\//i.test(text)
      ? text
      : 'https://' + text;

    currentUrl = url;
    toolbarAddress.value = url;
    homeView.classList.add('hidden');
    browserView.classList.remove('hidden');
    frameNotice.classList.remove('show');
    webFrame.src = url;
  } else {
    const searchUrl =
      'https://www.google.com/search?q=' +
      encodeURIComponent(text);

    window.open(searchUrl, '_blank');
    statusText.textContent = 'Поиск открыт в новой вкладке';
  }
}

document.getElementById('searchForm')
  .addEventListener('submit', e => {
    e.preventDefault();
    handleInput(addressInput.value);
  });

document.getElementById('toolbarForm')
  .addEventListener('submit', e => {
    e.preventDefault();
    handleInput(toolbarAddress.value);
  });

document.querySelectorAll('.quick-links button')
  .forEach(button => {
    button.addEventListener('click', () => {
      handleInput(button.dataset.url);
    });
  });

document.getElementById('homeButton')
  .addEventListener('click', e => {
    e.preventDefault();
    browserView.classList.add('hidden');
    homeView.classList.remove('hidden');
  });

document.getElementById('toolbarHome')
  .addEventListener('click', () => {
    browserView.classList.add('hidden');
    homeView.classList.remove('hidden');
  });

document.getElementById('openExternal')
  .addEventListener('click', () => {
    if (currentUrl) window.open(currentUrl, '_blank');
  });
