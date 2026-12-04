(() => {
  if (!('IntersectionObserver' in window)) return;

  afterPortfolioIntro(() => {
    const scenes = document.querySelectorAll('#experiencia .scene');
    const inView = new Set();

    function syncPlayback(scene) {
      scene.classList.toggle('is-playing', inView.has(scene) && !document.hidden);
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          inView.add(target);
          target.classList.add('scene-ready');
        } else {
          inView.delete(target);
        }
        syncPlayback(target);
      }
    });

    for (const scene of scenes) observer.observe(scene);
    document.addEventListener('visibilitychange', () => {
      for (const scene of inView) syncPlayback(scene);
    });
  });
})();
