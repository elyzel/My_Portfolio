(() => {
  const READING_LINE = .53;
  const RESPONSE_MS = 145;

  afterPortfolioIntro(() => {
    const section = document.getElementById('experiencia');
    const timeline = section?.querySelector('.timeline');
    const items = [...(timeline?.querySelectorAll('.timeline-item') ?? [])];
    const markers = items.map(item => item.querySelector('.timeline-marker'));
    if (!markers.length || markers.some(marker => !marker)) return;

    const header = document.querySelector('body > header');
    const root = document.documentElement;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const centers = new Float64Array(markers.length);
    const bottoms = new Float64Array(markers.length);
    const last = centers.length - 1;
    let inView = false;
    let listeners;
    let frame = null;
    let layoutChanged = true;
    let readingOffset = 0;
    let sampledY;
    let target = null;
    let position = null;
    let lastFrame = null;

    const clamp = value => Math.min(1, Math.max(0, value));
    const smooth = value => value * value * (3 - 2 * value);

    function measure(pageY) {
      const headerHeight = parseFloat(getComputedStyle(root).getPropertyValue('--header-height')) || 0;
      readingOffset = headerHeight + Math.max(0, innerHeight - headerHeight) * READING_LINE;
      markers.forEach((marker, index) => {
        const bounds = marker.getBoundingClientRect();
        centers[index] = pageY + bounds.top + bounds.height / 2;
        bottoms[index] = pageY + items[index].getBoundingClientRect().bottom;
      });
      layoutChanged = false;
    }

    function readPosition(pageY) {
      const readingY = pageY + readingOffset;
      let index = 0;
      while (index < last && readingY >= centers[index + 1]) index++;
      if (index === last) return last;
      return index + clamp((readingY - bottoms[index]) / Math.max(1, centers[index + 1] - bottoms[index]));
    }

    function render(time) {
      frame = null;
      const pageY = scrollY;
      const remeasured = layoutChanged;
      if (remeasured) measure(pageY);
      // Abrir um tópico atualiza a geometria sem trocar a experiência ativa.
      if (target === null || (!remeasured && pageY !== sampledY)) {
        target = readPosition(pageY);
      }
      sampledY = pageY;

      const elapsed = lastFrame === null ? 16 : Math.min(50, time - lastFrame);
      const remaining = target - (position ?? target);
      position = Math.abs(remaining) < .003 ? target : position + remaining * (1 - Math.exp(-elapsed / RESPONSE_MS));

      const index = Math.floor(position);
      const next = Math.min(index + 1, last);
      const dot = centers[index] + (centers[next] - centers[index]) * (position - index);

      timeline.style.setProperty('--dot-y', (dot - centers[0]) + 'px');
      items.forEach((item, itemIndex) => {
        const distance = Math.abs(itemIndex - position);
        item.style.setProperty('--lit', (1 - smooth(clamp(distance))).toFixed(4));
      });
      timeline.classList.add('timeline-live');
      lastFrame = position === target ? null : time;
      if (lastFrame !== null) schedule();
    }

    function schedule() {
      if (listeners && frame === null) frame = requestAnimationFrame(render);
    }

    function invalidate() {
      layoutChanged = true;
      schedule();
    }

    const layoutObserver = new ResizeObserver(invalidate);

    function sync() {
      if (inView && motion.matches) {
        if (listeners) return;
        listeners = new AbortController();
        const { signal } = listeners;
        addEventListener('scroll', schedule, { signal, passive: true });
        addEventListener('resize', invalidate, { signal });
        addEventListener('pageshow', invalidate, { signal });
        for (const element of [document.body, header, timeline, ...items]) {
          layoutObserver.observe(element);
        }
        invalidate();
        return;
      }

      listeners?.abort();
      listeners = null;
      layoutObserver.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      target = position = lastFrame = null;
      timeline.classList.remove('timeline-live');
    }

    const viewportObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    viewportObserver.observe(section);
    motion.addEventListener('change', sync);
    document.fonts?.ready.then(invalidate);
  });
})();
