const navArrow = document.querySelector('.nav-dropdown-arrow-btn');
const navMenu = document.querySelector('.nav-dropdown-menu');
const navWrap = document.querySelector('.nav-dropdown');

if (navArrow && navMenu && navWrap) {
  navArrow.addEventListener('click', function (e) {
    e.stopPropagation();
    navWrap.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  document.addEventListener('click', function (e) {
    if (!navWrap.contains(e.target)) {
      navWrap.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
}

const settingsGearBtn = document.querySelector('.settings-gear-btn');
const settingsPanel = document.getElementById('settings-panel');
const settingsWrap = document.querySelector('.settings-wrap');
const themeToggle = document.getElementById('theme-toggle');
const fontSizeSlider = document.getElementById('font-size-slider');
const fontSizeLabels = document.querySelectorAll('.font-size-labels span');

if (settingsGearBtn && settingsPanel && settingsWrap) {
  settingsGearBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    settingsPanel.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!settingsWrap.contains(e.target)) {
      settingsPanel.classList.remove('open');
    }
  });
}

const zoomLevels = ['1', '1.12', '1.25'];

function applyFontSize(level) {
  document.body.style.zoom = zoomLevels[level];
  fontSizeLabels.forEach(function (label) {
    label.classList.toggle('active', label.getAttribute('data-size') === String(level));
  });
}

function applyTheme(isDark) {
  document.body.classList.toggle('light-mode', !isDark);
  if (themeToggle) themeToggle.classList.toggle('on', isDark);
}

const savedFontSize = localStorage.getItem('hyena-font-size') || '0';
const savedTheme = localStorage.getItem('hyena-theme') || 'dark';

applyFontSize(savedFontSize);
applyTheme(savedTheme === 'dark');
if (fontSizeSlider) fontSizeSlider.value = savedFontSize;

if (fontSizeSlider) {
  fontSizeSlider.addEventListener('input', function () {
    applyFontSize(this.value);
    localStorage.setItem('hyena-font-size', this.value);
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', function () {
    const nowDark = !themeToggle.classList.contains('on');
    applyTheme(nowDark);
    localStorage.setItem('hyena-theme', nowDark ? 'dark' : 'light');
  });
}

const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const headerLeftNav = document.querySelector('.header-left');

if (mobileNavToggle && headerLeftNav) {
  mobileNavToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    headerLeftNav.classList.toggle('mobile-open');
  });
  document.addEventListener('click', function (e) {
    if (!headerLeftNav.contains(e.target) && e.target !== mobileNavToggle) {
      headerLeftNav.classList.remove('mobile-open');
    }
  });
}
