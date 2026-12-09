// Karlsberg Quest landing page: the little script.
// The page reads and the play link works without it. It does three things:
//   1. keeps the top bar in view and gives it a solid ground once the hero is gone,
//   2. turns the hero poster into the silent loop, but only when that is welcome:
//      no reduced motion, no data saver, the browser can play a file, autoplay is allowed,
//   3. gives the trailer one large play button and, on small screens, the smaller file.
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const savesData =
    Boolean(connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ''))) ||
    window.matchMedia('(prefers-reduced-data: reduce)').matches;

  // --- 1. top bar ------------------------------------------------------------------------------
  const bar = document.querySelector('.bar:not(.bar--plain)');
  const hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => bar.classList.toggle('bar--solid', !entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px' },
    ).observe(hero);
  }

  // --- 3. trailer (before the hero code, which may return early) -------------------------------
  const frame = document.querySelector('.trailer__frame');
  const film = frame && frame.querySelector('.trailer__video');
  const playButton = frame && frame.querySelector('.trailer__play');
  if (film && playButton) {
    // Nothing of the film has been fetched (preload="none"), so the file can still be chosen:
    // the 720p one for small screens and for visitors who save data.
    const small = Math.min(window.screen.width, window.screen.height) < 600 || window.innerWidth < 768;
    if ((small || savesData) && film.dataset.small) film.src = film.dataset.small;

    const showFilm = () => {
      frame.classList.remove('is-armed');
      frame.classList.add('is-playing');
    };
    frame.classList.add('is-armed');
    playButton.hidden = false;
    playButton.addEventListener('click', () => {
      showFilm();
      const attempt = film.play();
      if (attempt && attempt.catch) attempt.catch(() => {}); // the native controls remain
      film.focus({ preventScroll: true });
    });
    film.addEventListener('play', showFilm);
  }

  // --- 2. hero loop ----------------------------------------------------------------------------
  const video = document.querySelector('.hero__loop');
  if (!video || !hero) return;
  if (reducedMotion.matches || savesData) return; // the poster stays

  let sources;
  try {
    sources = JSON.parse(video.dataset.loop || '[]');
  } catch {
    return;
  }
  // The renditions that fit this viewport, largest first; within one size in the order given
  // (MP4 before WebM). Only types the browser says it can play.
  const fitting = sources
    .filter((s) => window.innerWidth >= (s.minWidth || 0))
    .sort((a, b) => (b.minWidth || 0) - (a.minWidth || 0));
  const candidates = fitting
    .filter((s) => (s.minWidth || 0) === (fitting[0].minWidth || 0))
    .filter((s) => video.canPlayType(s.type) !== '');
  if (!candidates.length) return; // the poster stays

  const button = document.querySelector('.hero__pause');
  let userPaused = false;
  let inView = true;
  let started = false;

  const sync = () => {
    if (!started) return;
    const shouldPlay = !userPaused && inView && !document.hidden && !reducedMotion.matches;
    if (shouldPlay) {
      const attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(() => {}); // autoplay refused: the poster stays
    } else {
      video.pause();
    }
  };

  const backToPoster = () => {
    video.classList.remove('is-playing');
    if (button) button.hidden = true;
  };

  const tryNext = () => {
    const next = candidates.shift();
    if (!next) {
      started = false;
      video.removeAttribute('src');
      backToPoster(); // no file plays here: the poster stays
      return;
    }
    video.src = next.src;
    video.load();
    sync();
  };

  const start = () => {
    started = true;
    video.muted = true; // some browsers only honour the property, not the attribute
    video.addEventListener('playing', () => {
      if (reducedMotion.matches) return;
      video.classList.add('is-playing');
      if (button) button.hidden = false;
    });
    video.addEventListener('error', () => {
      backToPoster();
      tryNext();
    });
    tryNext();
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', sync);
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        video.pause();
        backToPoster();
      } else {
        sync();
      }
    });
  }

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
