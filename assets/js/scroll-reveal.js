(() => {
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (!root.classList.contains('js-reveal') || !motion.matches) return;

  afterPortfolioIntro(() => {
    if (!motion.matches) return;
    const main = document.querySelector('main');
    const selector = '[data-reveal]';
    const settings = getComputedStyle(root);
    const threshold = Number(settings.getPropertyValue('--reveal-threshold').trim() || .15);
    const rootMargin = settings.getPropertyValue('--reveal-root-margin').trim() || '0px 0px -10% 0px';
    const pending = new Set();
    const revealed = new WeakSet();
    const listeners = new AbortController();
    const { signal } = listeners;

    function clearState(element) {
      delete element.dataset.revealState;
      element.style.removeProperty('--reveal-index');
    }

    function show(element, animate = false) {
      if (pending.delete(element)) observer.unobserve(element);
      revealed.add(element);
      if (!animate) {
        clearState(element);
        return;
      }

      const group = element.parentElement;
      if (group.hasAttribute('data-reveal-group')) {
        element.style.setProperty('--reveal-index', Array.from(group.children).indexOf(element));
      }
      element.dataset.revealState = 'entering';
    }

    function targetSection(hash) {
      const id = hash.slice(1).split('/')[0];
      return document.getElementById(id)?.closest('main > section');
    }

    function throughSection(element, section) {
      return section && (section.contains(element) ||
        element.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING);
    }

    function showAnchor(hash) {
      const section = targetSection(hash);
      if (!section) return;
      for (const element of main.querySelectorAll(selector)) {
        if (throughSection(element, section)) show(element);
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!pending.has(entry.target) || !entry.target.isConnected) continue;
        // Um cartão muito alto pode nunca atingir o limite proporcional.
        const tall = entry.rootBounds && entry.boundingClientRect.height * threshold > entry.rootBounds.height;
        if (entry.isIntersecting && (entry.intersectionRatio >= threshold || tall)) show(entry.target, true);
      }

      // Um salto de rolagem pode atravessar um elemento entre duas amostras.
      for (const element of pending) {
        const bounds = element.getBoundingClientRect();
        if (bounds.height > 0 && bounds.bottom <= 0) show(element);
      }
    }, { threshold: [0, threshold], rootMargin });

    function register(element, section, initial = false) {
      if (revealed.has(element) || pending.has(element) || !main.contains(element)) return;
      const bounds = element.getBoundingClientRect();
      if (throughSection(element, section) || (bounds.height > 0 &&
          (bounds.bottom <= 0 || (initial && bounds.top < innerHeight)))) {
        show(element);
        return;
      }
      pending.add(element);
      element.dataset.revealState = 'pending';
      observer.observe(element);
    }

    const mutations = new MutationObserver(records => {
      const section = targetSection(location.hash);
      for (const { addedNodes } of records) {
        for (const node of addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(selector)) register(node, section);
          for (const element of node.querySelectorAll(selector)) register(element, section);
        }
      }
      for (const element of pending) {
        if (main.contains(element)) continue;
        observer.unobserve(element);
        pending.delete(element);
        clearState(element);
      }
    });

    function finishAnimation(event) {
      if (event.animationName !== 'page-scroll-reveal') return;
      const element = event.target.closest(selector);
      if (element?.dataset.revealState === 'entering') clearState(element);
    }

    main.addEventListener('animationend', finishAnimation, { signal });
    main.addEventListener('animationcancel', finishAnimation, { signal });
    main.addEventListener('focusin', event => {
      for (let element = event.target.closest(selector); element; element = element.parentElement.closest(selector)) {
        if (element.dataset.revealState) show(element);
      }
    }, { signal });
    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (anchor) showAnchor(anchor.hash);
    }, { signal });
    addEventListener('hashchange', () => showAnchor(location.hash), { signal });
    motion.addEventListener('change', () => {
      if (motion.matches) return;
      for (const element of main.querySelectorAll('[data-reveal-state]')) show(element);
      observer.disconnect();
      mutations.disconnect();
      listeners.abort();
    }, { signal });

    const initialSection = targetSection(location.hash);
    for (const element of main.querySelectorAll(selector)) register(element, initialSection, true);
    mutations.observe(main, { childList: true, subtree: true });
  });
})();
