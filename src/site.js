// Karlsberg Quest landing page: the little script.
// The page reads and the play link works without it. It does two things:
//   1. keeps the top bar in view and gives it a solid ground once the hero is gone,
//   2. turns the hero poster into the silent loop, but only when that is welcome:
//      no reduced motion, no data saver, the browser can play the file, autoplay is allowed.
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');

  // --- 1. top bar ------------------------------------------------------------------------------
  const bar = document.querySelector('.bar:not(.bar--plain)');
  const hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => bar.classList.toggle('bar--solid', !entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px' },
    ).observe(hero);
  }

  // --- 2. hero loop ----------------------------------------------------------------------------
  const video = document.querySelector('.hero__loop');
  if (!video || !hero) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const savesData =
    (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ''))) ||
    window.matchMedia('(prefers-reduced-data: reduce)').matches;
  if (reducedMotion.matches || savesData) return; // the poster stays

  let sources;
  try {
    sources = JSON.parse(video.dataset.loop || '[]');
  } catch {
    return;
  }
  // Largest matching rendition first, then the first type this browser can play.
  const pick = sources
    .filter((s) => window.innerWidth >= (s.minWidth || 0))
    .sort((a, b) => (b.minWidth || 0) - (a.minWidth || 0))
    .find((s) => video.canPlayType(s.type) !== '');
  if (!pick) return;

  const button = document.querySelector('.hero__pause');
  let userPaused = false;
  let inView = true;

  const sync = () => {
    const shouldPlay = !userPaused && inView && !document.hidden && !reducedMotion.matches;
    if (shouldPlay) {
      const attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(() => {}); // autoplay refused: the poster stays
    } else {
      video.pause();
    }
  };

  const start = () => {
    video.muted = true; // some browsers only honour the property, not the attribute
    video.src = pick.src;
    video.addEventListener(
      'playing',
      () => {
        video.classList.add('is-playing');
        if (button) button.hidden = false;
      },
      { once: true },
    );
    video.addEventListener('error', () => video.classList.remove('is-playing'));
    video.load();
    sync();
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (video.src) sync();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => video.src && sync());
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) {
      video.pause();
      video.classList.remove('is-playing');
      if (button) button.hidden = true;
    } else if (video.src) {
      video.classList.add('is-playing');
      if (button) button.hidden = false;
      sync();
    }
  });

  if (button) {
    const label = button.querySelector('.vh');
    button.addEventListener('click', () => {
      userPaused = !userPaused;
      button.setAttribute('aria-pressed', String(userPaused));
      if (label) label.textContent = userPaused ? button.dataset.resume : button.dataset.pause;
      sync();
    });
  }

  // The loop must never compete with the poster, the fonts or the first paint.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', () => window.setTimeout(start, 200), { once: true });
})();
