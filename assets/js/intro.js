(() => {
  const root = document.documentElement;
  const overlay = document.getElementById('portfolio-intro');
  const lifecycle = window.portfolioIntro;
  if (!lifecycle) {
    overlay?.remove();
    return;
  }

  const { finish, signal } = lifecycle;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!overlay || location.hash || motion.matches || getComputedStyle(overlay).position !== 'fixed') {
    finish();
    return;
  }

  const timeline = {
    shield: 1300,
    monogramDelay: 500,
    monogram: 1500,
    name: 1500,
    motto: 1950,
    seam: 3300,
    fade: 3650,
    fadeDuration: 450,
    open: 4100,
    openDuration: 1200,
    end: 5550
  };
  const timers = [];
  let frame = 0;

  const canvas = overlay.querySelector('.portfolio-intro__rain');
  const counter = overlay.querySelector('.portfolio-intro__count');
  const message = overlay.querySelector('.portfolio-intro__message');
  const progress = overlay.querySelector('.portfolio-intro__progress');
  const covered = [...document.querySelectorAll('body > :is(header, main, footer)')]
    .filter(section => !section.inert);

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  signal.addEventListener('abort', () => {
    timers.forEach(clearTimeout);
    stopFrame();
    for (const section of covered) section.inert = false;
  }, { once: true });

  function createRain() {
    let context;
    try { context = canvas.getContext('2d'); } catch { return; }
    if (!context) return;

    const cell = 14;
    const color = getComputedStyle(overlay).getPropertyValue('--mint').trim();
    let width;
    let height;
    let columns;
    let lastFrame = -Infinity;

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.font = cell + 'px monospace';
      context.fillStyle = color;
      columns = Array.from({ length: Math.ceil(width / cell) }, () =>
        Math.floor(Math.random() * (height / cell + 12)) - 12
      );
    }

    resize();
    addEventListener('resize', resize, { signal, passive: true });

    function draw(now) {
      if (now - lastFrame < 45) return;
      lastFrame = now;
      context.clearRect(0, 0, width, height);
      columns.forEach((row, column) => {
        for (let tail = 0; tail < 6; tail++) {
          const y = (row - tail) * cell;
          if (y < 0 || y > height) continue;
          context.globalAlpha = .55 * (1 - tail / 6);
          context.fillText(Math.random() < .5 ? '0' : '1', column * cell, y);
        }
        columns[column] = (row - 6) * cell > height ? -Math.floor(Math.random() * 20) : row + 1;
      });
    }

    return { draw, stop: () => removeEventListener('resize', resize) };
  }

  function start() {
    for (const section of covered) section.inert = true;
    overlay.hidden = false;
    addEventListener('keydown', event => {
      if (event.key === 'Tab') {
        event.preventDefault();
        overlay.focus({ preventScroll: true });
      } else if (['Escape', 'Enter', ' '].includes(event.key) && !event.isComposing) {
        event.preventDefault();
        finish();
      }
    }, { signal });
    addEventListener('hashchange', () => finish(), { signal });
    motion.addEventListener('change', event => {
      if (event.matches) finish();
    }, { signal });
    overlay.focus({ preventScroll: true });

    for (const [property, duration] of Object.entries({
      '--intro-shield': timeline.shield,
      '--intro-monogram-delay': timeline.monogramDelay,
      '--intro-monogram': timeline.monogram,
      '--intro-fade': timeline.fadeDuration,
      '--intro-open': timeline.openDuration
    })) overlay.style.setProperty(property, duration + 'ms');

    const rain = createRain();
    const statuses = [
      [0, 'verificando ambiente'],
      [35, 'desenhando a marca'],
      [70, 'preparando o portfólio'],
      [100, 'portfólio pronto']
    ];
    let previous = -1;
    const startTime = performance.now();
    rain?.draw(startTime);

    function updateProgress(percent) {
      if (percent === previous) return;
      previous = percent;
      counter.textContent = String(percent).padStart(3, '0');
      progress.style.transform = 'scaleX(' + percent / 100 + ')';
      message.textContent = statuses.findLast(([threshold]) => percent >= threshold)[1];
    }

    function animate(now) {
      rain?.draw(now);
      updateProgress(Math.max(0, Math.min(100, Math.round((now - startTime) / timeline.seam * 100))));
      frame = requestAnimationFrame(animate);
    }

    function schedule(delay, action) {
      timers.push(setTimeout(action, delay));
    }

    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(now => {
        overlay.classList.add('is-drawing');
        animate(now);
      });
    });
    schedule(timeline.name, () => overlay.classList.add('is-name-visible'));
    schedule(timeline.motto, () => overlay.classList.add('is-motto-visible'));
    schedule(timeline.seam, () => overlay.classList.add('has-seam'));
    schedule(timeline.fade, () => {
      stopFrame();
      rain?.stop();
      updateProgress(100);
      overlay.classList.add('is-fading');
    });
    schedule(timeline.open, () => {
      overlay.classList.add('is-opening');
      root.classList.add('intro-revealing');
      dispatchEvent(new Event('portfolio:intro-reveal'));
    });
    schedule(timeline.end, finish);
    try { sessionStorage.setItem('introSeen', '1'); } catch { /* Sem armazenamento, a página continua acessível. */ }
  }

  try { start(); } catch { finish(); }
})();
