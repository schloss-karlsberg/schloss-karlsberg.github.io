// Karlsberg Quest landing page: the little script.
// The page reads, the play link works and every video has its native controls without it.
// It does five things:
//   1. keeps the top bar in view and gives it a solid ground once the hero is gone,
//   2. lets the language switch land on the section the visitor is reading,
//   3. gives the trailer one large play button and, on large screens, the 1080p file, and lets
//      the hero's trailer link start it,
//   4. turns the hero poster into the silent loop,
//   5. plays the five clips of "What you do" while they are in view,
// and one small thing: the lantern on the staff takes the light of the era it is in.
//
// The rule for everything that plays by itself (4 and 5): never before the page has loaded,
// never under prefers-reduced-motion or with data saving on, only while in view and while the
// tab is visible, and always with a visible control to pause it.
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = window.matchMedia('(prefers-reduced-data: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const savesData = () => reducedData.matches || Boolean(
    connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || '')),
  );
  /** May something start playing by itself? */
  const allowed = () => !reducedMotion.matches && !savesData();
  const onPreferenceChange = (fn) => {
    reducedMotion.addEventListener?.('change', fn);
    reducedData.addEventListener?.('change', fn);
    connection?.addEventListener?.('change', fn);
  };
  const afterLoad = (fn) => {
    if (document.readyState === 'complete') fn();
    else window.addEventListener('load', fn, { once: true });
  };
  const hasObserver = 'IntersectionObserver' in window;
  /**
   * A video that is not the hero waits in a <noscript>, where it is a plain player with native
   * controls and a poster for visitors without the script. With the script its markup is taken
   * out as it is and the poster dropped: the lazy picture under it shows that frame already,
   * and the poster attribute would fetch its file at once, however far down the page it is.
   */
  const fromNoscript = (holder) => {
    const fallback = holder?.querySelector('noscript');
    if (!fallback) return null;
    const template = document.createElement('template');
    template.innerHTML = fallback.textContent;
    const video = template.content.querySelector('video');
    if (!video) return null;
    video.removeAttribute('poster');
    fallback.replaceWith(video);
    return video;
  };

  // --- 1. top bar ------------------------------------------------------------------------------
  const bar = document.querySelector('.bar:not(.bar--plain)');
  const hero = document.querySelector('.hero');
  const heroWords = hero && hero.querySelector('.hero__say');
  if (bar && heroWords && hasObserver) {
    // solid as soon as the hero's words begin to pass under the bar: they must never show
    // through it, on a tall screen or a phone on its side, and the legend below them follows
    new IntersectionObserver(
      ([entry]) => bar.classList.toggle('bar--solid', entry.intersectionRatio < 0.999),
      { rootMargin: `-${bar.offsetHeight}px 0px 0px 0px`, threshold: [0, 0.999] },
    ).observe(heroWords);
  }

  // --- 2. language switch ----------------------------------------------------------------------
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

  // --- 3. trailer ------------------------------------------------------------------------------
  const frame = document.querySelector('.trailer__frame');
  const film = fromNoscript(frame);
  const playButton = frame?.querySelector('.trailer__play');
  if (film && playButton) {
    // A default captions track loads its file as soon as the video is in the page: keep the
    // tracks aside until the visitor starts the film, so nothing of it is fetched before.
    const tracks = [...film.querySelectorAll('track')];
    for (const track of tracks) track.remove();
    const showFilm = () => {
      frame.classList.remove('is-armed');
      frame.classList.add('is-playing');
    };
    frame.classList.add('is-armed');
    playButton.hidden = false;
    let started = false;
    const start = () => {
      if (!started) {
        started = true;
        if (!savesData() && window.matchMedia('(min-width: 80rem) and (pointer: fine)').matches) {
          film.src = film.dataset.large;
        }
        film.append(...tracks.map((track) => track.cloneNode())); // fresh elements load and pick the default
      }
      showFilm();
      film.focus({ preventScroll: true });
      film.play().catch(() => {}); // The native controls and download link remain available.
    };
    playButton.addEventListener('click', start);
    film.addEventListener('play', showFilm);
    // The hero's "watch the trailer" link goes to the film's section, as it does without the
    // script. With it, the same click also starts the film: a click is the visitor's own
    // gesture, so the film may play with its sound. The script does the jump itself, so that
    // the focus can stay on the film and its keys work at once (the address and the back
    // button behave as with the plain link). A click that opens a new tab is left alone.
    // Back from the trailer (to the address the link left) takes the visitor away from the film:
    // it must not go on playing, with its sound, off screen.
    const trailerSection = frame.closest('section');
    window.addEventListener('popstate', () => {
      if (trailerSection && window.location.hash !== `#${trailerSection.id}` && !film.paused) film.pause();
    });
    for (const link of document.querySelectorAll('a[data-trailer]')) {
      link.addEventListener('click', (event) => {
        const section = document.getElementById(link.hash.slice(1));
        if (!section || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
        section.scrollIntoView(); // smooth or not: as the stylesheet says for this visitor
        start();
      });
    }
  }

  // --- 4. hero loop ----------------------------------------------------------------------------
  const heroVideo = document.querySelector('.hero__loop');
  const heroButton = document.querySelector('.hero__pause');
  if (heroVideo && hero && heroButton) {
    const sources = JSON.parse(heroVideo.dataset.loop);
    let candidates = [];
    let pageLoaded = false;
    let inView = !hasObserver;
    let userPaused = false;
    let exhausted = false;

    const resetVideo = () => {
      heroVideo.classList.remove('is-playing');
      if (document.activeElement === heroButton) hero.querySelector('.hero__cta a').focus({ preventScroll: true });
      heroButton.hidden = true;
      if (heroVideo.hasAttribute('src')) {
        heroVideo.pause();
        heroVideo.removeAttribute('src');
        heroVideo.load();
      }
    };
    const tryNext = () => {
      const next = candidates.shift();
      if (!next) {
        exhausted = true;
        resetVideo();
        return;
      }
      heroVideo.src = next.src;
    };
    const sync = () => {
      if (!allowed()) {
        resetVideo();
        exhausted = false;
        return;
      }
      if (!pageLoaded || !inView || document.hidden || userPaused || exhausted) {
        heroVideo.pause();
        return;
      }
      if (!heroVideo.hasAttribute('src')) {
        candidates = sources.filter(({ minWidth, type }) => window.innerWidth >= minWidth && heroVideo.canPlayType(type));
        tryNext();
      }
      if (heroVideo.hasAttribute('src')) heroVideo.play().catch(() => {});
    };

    heroVideo.muted = true;
    heroVideo.addEventListener('playing', () => {
      if (!allowed() || userPaused) return;
      heroVideo.classList.add('is-playing');
      heroButton.hidden = false;
    });
    heroVideo.addEventListener('error', () => {
      resetVideo();
      if (allowed()) {
        tryNext();
        sync();
      }
    });
    if (hasObserver) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      }).observe(heroVideo);
    }
    document.addEventListener('visibilitychange', sync);
    onPreferenceChange(sync);
    heroButton.addEventListener('click', () => {
      userPaused = !userPaused;
      heroButton.setAttribute('aria-pressed', String(userPaused));
      sync(); // paused, the loop holds its frame; the button stays to start it again
    });
    afterLoad(() => {
      pageLoaded = true;
      sync();
    });
  }

  // --- 5. the clips of "What you do" -----------------------------------------------------------
  // A clip is a picture (its first frame) with a video over it. The video gets a file and plays
  // only while the clip is in view; out of view, or with the tab hidden, it is paused. Small
  // screens decode at most two clips at once, the two most in view. Nothing starts by itself
  // under reduced motion or data saving: then the section's button, or a clip's own, starts it.
  const motion = document.querySelector('.motion');
  const figures = [...document.querySelectorAll('.clip[data-clip]')];
  if (motion && figures.length) {
    const smallScreen = window.matchMedia('(max-width: 47.99rem)');
    const playsWebm = document.createElement('video').canPlayType('video/webm; codecs="vp9"') === 'probably';
    let sectionPaused = !allowed(); // the visitor's choice for this page view; nothing is stored
    let pageLoaded = false;

    const clips = figures.map((figure) => {
      const video = fromNoscript(figure);
      const button = figure.querySelector('.clip__toggle');
      const clip = { figure, video, button, sources: JSON.parse(figure.dataset.clip), ratio: 0, choice: null, failed: false, tried: [] };
      // The script takes over from the native controls.
      video.removeAttribute('controls');
      video.replaceChildren();
      video.setAttribute('aria-hidden', 'true');
      video.tabIndex = -1;
      video.muted = true;
      button.hidden = false;
      figure.dataset.state = 'idle';
      video.addEventListener('playing', () => {
        figure.classList.add('is-live');
        setState(clip, 'playing');
      });
      video.addEventListener('pause', () => setState(clip, video.currentTime > 0 ? 'paused' : 'idle'));
      video.addEventListener('error', () => {
        // the WebM did not play after all: the MP4 of the same size is the safe one
        const fallback = clip.sources.mp4[clip.height];
        if (fallback && !clip.tried.includes(fallback)) load(clip, fallback);
        else {
          clip.failed = true; // the picture stays
          button.hidden = true;
          figure.classList.remove('is-waiting');
        }
        update(); // play the fallback, or give a failed clip's turn to the next one
      });
      button.addEventListener('click', () => {
        clip.choice = figure.dataset.state === 'playing' ? 'pause' : 'play';
        update();
      });
      return clip;
    });

    function setState(clip, state) {
      clip.figure.dataset.state = state;
      clip.button.setAttribute('aria-label', state === 'playing' ? clip.button.dataset.pause : clip.button.dataset.play);
    }
    function load(clip, src) {
      clip.tried.push(src);
      clip.video.src = src;
    }
    /**
     * 540p on small screens, 720p from tablet width up, 1080p only for a clip shown wide: wider
     * than 1280 CSS px, or at least 900 CSS px on a dense screen where 720p would be stretched
     * over more than 1800 device pixels (in practice: the walking band on a laptop or a large
     * tablet). Never 1080p with data saving on.
     */
    function pick(clip) {
      const { mp4, webm } = clip.sources;
      const shown = clip.figure.clientWidth;
      const wide = shown > 1280 || (shown >= 900 && shown * (window.devicePixelRatio || 1) >= 1800);
      clip.height = smallScreen.matches ? 540 : wide && !savesData() ? 1080 : 720;
      return clip.height === 720 && webm && playsWebm ? webm : mp4[clip.height];
    }
    /** The browser refuses to play without a gesture (a power saving mode, a policy): then
     *  the section counts as paused, so its button and the badges offer to start the clips. */
    function refused(error) {
      if (error?.name !== 'NotAllowedError' || sectionPaused) return;
      sectionPaused = true;
      for (const clip of clips) if (clip.choice !== 'play') clip.choice = null;
      update();
    }
    function update() {
      const wanted = clips
        .filter((clip) => !clip.failed && pageLoaded && !document.hidden && clip.ratio > 0 &&
          (clip.choice === 'play' || (clip.choice !== 'pause' && !sectionPaused)))
        // a clip the visitor started comes first, then whatever is most in view
        .sort((a, b) => (b.choice === 'play') - (a.choice === 'play') || b.ratio - a.ratio)
        .slice(0, smallScreen.matches ? 2 : clips.length);
      for (const clip of clips) {
        // A clip that will start by itself as soon as it is in view (or has a turn) shows its
        // still without a play badge: a badge would say "press me" where nothing is needed.
        clip.figure.classList.toggle('is-waiting', !clip.failed &&
          (clip.choice === 'play' || (clip.choice !== 'pause' && !sectionPaused)));
        if (wanted.includes(clip)) {
          if (!clip.video.hasAttribute('src')) load(clip, pick(clip));
          if (clip.video.paused) clip.video.play().catch(refused);
        } else if (!clip.video.paused) {
          clip.video.pause();
        }
      }
      motion.dataset.state = sectionPaused ? 'paused' : 'playing';
      motion.querySelector('.motion__label').textContent = sectionPaused ? motion.dataset.play : motion.dataset.pause;
    }

    motion.hidden = false;
    motion.addEventListener('click', () => {
      sectionPaused = !sectionPaused;
      for (const clip of clips) clip.choice = null; // the section's button speaks for all clips
      update();
    });
    if (hasObserver) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const clip = clips.find(({ figure }) => figure === entry.target);
          clip.ratio = entry.isIntersecting ? Math.max(entry.intersectionRatio, 0.01) : 0;
        }
        update();
      }, { rootMargin: '8% 0px', threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
      for (const { figure } of clips) observer.observe(figure);
    } else {
      sectionPaused = true; // without the observer a clip plays only when asked
    }
    document.addEventListener('visibilitychange', update);
    onPreferenceChange(() => {
      if (!allowed()) {
        sectionPaused = true;
        for (const clip of clips) clip.choice = null;
      }
      update();
    });
    afterLoad(() => {
      pageLoaded = true;
      update();
    });
    update();
  }

  // --- the lantern takes the light of the era it stands in -------------------------------------
  const light = document.querySelector('.staff__light');
  const eras = [...document.querySelectorAll('.era')];
  if (light && eras.length && hasObserver) {
    // a thin line across the screen at the lantern's height: the era that crosses it is "its" era
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const colour = getComputedStyle(entry.target).getPropertyValue('--light').trim();
        const before = light.style.getPropertyValue('--glow');
        if (!colour || before === colour) continue;
        light.style.setProperty('--glow', colour);
        if (!before || reducedMotion.matches) continue; // the first era just sets the colour
        light.classList.remove('is-entering');
        void light.offsetWidth; // restart the one-shot swell
        light.classList.add('is-entering');
      }
    }, { rootMargin: '-42% 0px -57% 0px' });
    for (const era of eras) observer.observe(era);
    light.addEventListener('animationend', () => light.classList.remove('is-entering'));
  }
})();
