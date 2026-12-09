// Karlsberg Quest landing page: the little script.
// The page reads, the play link works and the trailer has its native controls without it.
// It does four things:
//   1. keeps the top bar in view and gives it a solid ground once the hero is gone,
//   2. lets the language switch land on the section the visitor is reading,
//   3. gives the trailer one large play button and, on large screens, the 1080p file,
//   4. turns the hero poster into the silent loop, but only when that is welcome: after the
//      page has loaded, with no reduced motion and no data saver, while the hero is in view.
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = window.matchMedia('(prefers-reduced-data: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const savesData = () => reducedData.matches || Boolean(
    connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || '')),
  );

  const bar = document.querySelector('.bar:not(.bar--plain)');
  const hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => bar.classList.toggle('bar--solid', !entry.isIntersecting),
      { rootMargin: '-64px 0px 0px 0px' },
    ).observe(hero);
  }

  const language = document.querySelector('[data-alternates]');
  if (language) {
    const destination = language.getAttribute('href');
    const alternates = JSON.parse(language.dataset.alternates);
    const sections = [...document.querySelectorAll('main section[id], .era[id], footer[id]')]
      .filter((section) => Object.hasOwn(alternates, section.id));
    const syncLanguage = () => {
      const readingLine = (bar?.offsetHeight || 0) + 32;
      const section = sections.findLast((item) => item.getBoundingClientRect().top <= readingLine);
      const target = section ? alternates[section.id] : '';
      language.setAttribute('href', target ? `${destination}#${target}` : destination);
    };
    language.addEventListener('pointerenter', syncLanguage);
    language.addEventListener('focus', syncLanguage);
    language.addEventListener('click', syncLanguage);
  }

  const frame = document.querySelector('.trailer__frame');
  const film = frame?.querySelector('.trailer__video');
  const playButton = frame?.querySelector('.trailer__play');
  if (film && playButton) {
    const showFilm = () => {
      frame.classList.remove('is-armed');
      frame.classList.add('is-playing');
    };
    frame.classList.add('is-armed');
    playButton.hidden = false;
    playButton.addEventListener('click', () => {
      if (!savesData() && window.matchMedia('(min-width: 80rem) and (pointer: fine)').matches) {
        film.src = film.dataset.large;
      }
      showFilm();
      film.focus({ preventScroll: true });
      film.play().catch(() => {}); // The native controls and download link remain available.
    }, { once: true });
    film.addEventListener('play', showFilm);
  }

  const video = document.querySelector('.hero__loop');
  const button = document.querySelector('.hero__pause');
  if (!video || !hero || !button) return;
  const sources = JSON.parse(video.dataset.loop);
  let candidates = [];
  let pageLoaded = false;
  let inView = !('IntersectionObserver' in window);
  let userPaused = false;
  let exhausted = false;

  const allowed = () => !reducedMotion.matches && !savesData();

  function resetVideo() {
    video.classList.remove('is-playing');
    if (document.activeElement === button) hero.querySelector('.hero__cta a').focus({ preventScroll: true });
    button.hidden = true;
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }

  function tryNext() {
    const next = candidates.shift();
    if (!next) {
      exhausted = true;
      resetVideo();
      return;
    }
    video.src = next.src;
  }

  function sync() {
    if (!allowed()) {
      resetVideo();
      exhausted = false;
      return;
    }
    if (!pageLoaded || !inView || document.hidden || userPaused || exhausted) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) {
      candidates = sources.filter(({ minWidth, type }) => window.innerWidth >= minWidth && video.canPlayType(type));
      tryNext();
    }
    if (video.hasAttribute('src')) video.play().catch(() => {});
  }

  video.muted = true;
  video.addEventListener('playing', () => {
    if (!allowed() || userPaused) return;
    video.classList.add('is-playing');
    button.hidden = false;
  });
  video.addEventListener('error', () => {
    resetVideo();
    if (allowed()) {
      tryNext();
      sync();
    }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }).observe(video);
  }
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener?.('change', sync);
  reducedData.addEventListener?.('change', sync);
  connection?.addEventListener?.('change', sync);
  button.addEventListener('click', () => {
    userPaused = !userPaused;
    button.setAttribute('aria-pressed', String(userPaused));
    sync(); // paused, the loop holds its frame; the button stays to start it again
  });

  const afterLoad = () => {
    pageLoaded = true;
    sync();
  };
  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad, { once: true });
})();
