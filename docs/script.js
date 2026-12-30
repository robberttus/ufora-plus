(() => {
  'use strict';

  // Live Dark Mode & Accentkleur demo (net zoals in Ufora+ zelf!)
  const themeBtn = document.getElementById('siteThemeBtn');
  const accentDots = document.querySelectorAll('.accent-dot');

  const applyTheme = (theme) => {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    try { localStorage.setItem('ufora_plus_site_theme', resolved); } catch {}
    if (themeBtn) {
      themeBtn.textContent = resolved === 'dark' ? '☀ Licht' : '🌙 Donker';
    }
  };

  const applyAccent = (color) => {
    if (!/^#[0-9a-f]{6}$/i.test(color || '')) return;
    document.documentElement.style.setProperty('--accent', color);
    try { localStorage.setItem('ufora_plus_site_accent', color); } catch {}
    accentDots.forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.color?.toLowerCase() === color.toLowerCase());
    });
  };

  try {
    const savedTheme = localStorage.getItem('ufora_plus_site_theme');
    if (savedTheme) applyTheme(savedTheme);
    const savedAccent = localStorage.getItem('ufora_plus_site_accent');
    if (savedAccent) applyAccent(savedAccent);
  } catch {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  accentDots.forEach((dot) => {
    dot.addEventListener('click', () => applyAccent(dot.dataset.color));
  });

  // Hero screenshot switcher (Licht vs Donker)
  const heroImg = document.getElementById('heroPreviewImg');
  const previewTabs = document.querySelectorAll('.preview-tab');
  previewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      previewTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      if (heroImg && tab.dataset.src) {
        heroImg.src = tab.dataset.src;
        heroImg.alt = tab.dataset.alt || heroImg.alt;
      }
    });
  });

  // Lightbox voor screenshots
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('[data-zoomable="1"]').forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
        lightbox.classList.add('is-open');
      });
    });
    lightbox.addEventListener('click', () => lightbox.classList.remove('is-open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
    });
  }
})();
