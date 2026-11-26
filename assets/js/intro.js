(() => {
  const MOSTRAR_COMANDO = true;
  const NOME = 'Eliseu Marinho';
  const README = [
    '# Eliseu Marinho',
    '',
    '- Idade: 21',
    '- Graduação: Engenharia de Software (em andamento)',
    '- Objetivo: estágio em Desenvolvimento ou Desenvolvedor Júnior',
    '',
    '> abrindo portfólio...'
  ];

  const root = document.documentElement;
  const overlay = document.getElementById('terminal-intro');
  if (!root.classList.contains('intro-on') || getComputedStyle(overlay).position !== 'fixed') {
    overlay.remove();
    return;
  }

  const transcript = overlay.querySelector('.terminal-intro__transcript');
  const command = overlay.querySelector('.terminal-intro__command');
  const prompt = command.parentElement;
  let activeLine = prompt;
  const skip = overlay.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;
  const site = [...document.body.children].filter(element =>
    element instanceof HTMLElement && element !== overlay && !element.inert && element.tagName !== 'SCRIPT'
  );
  let timer;

  function schedule(next, delay) {
    timer = setTimeout(next, delay);
  }

  function finish() {
    clearTimeout(timer);
    listeners.abort();
    overlay.remove();
    root.classList.remove('intro-on', 'intro-leaving');
    for (const element of site) element.inert = false;
    if (!location.hash) scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.brand').focus({ preventScroll: true });
    dispatchEvent(new Event('portfolio:intro-end'));
  }

  function leave() {
    if (motion.matches) {
      finish();
      return;
    }
    overlay.addEventListener('animationend', event => {
      if (event.target === overlay && event.animationName === 'terminal-out') finish();
    }, { signal });
    root.classList.add('intro-leaving');
    // Libera o site mesmo se a animação CSS não emitir animationend.
    schedule(finish, 1050);
  }

  function printReadme(index = 0) {
    const line = document.createElement('div');
    const text = README[index];
    line.className = 'terminal-intro__line';
    if (text.startsWith('# ')) line.classList.add('terminal-intro__title');
    if (text.startsWith('> ')) line.classList.add('terminal-intro__status');
    line.textContent = text;
    activeLine.classList.remove('terminal-intro__line--active');
    line.classList.add('terminal-intro__line--active');
    activeLine = line;
    transcript.append(line);
    overlay.scrollTop = overlay.scrollHeight;
    if (index + 1 === README.length) schedule(leave, 1300);
    else schedule(() => printReadme(index + 1), 125);
  }

  function type(text, next, erase = false) {
    let length = erase ? text.length : 0;
    function step() {
      length += erase ? -1 : 1;
      command.textContent = text.slice(0, length);
      prompt.style.setProperty('--terminal-command-width', length + 'ch');
      if (length === (erase ? 0 : text.length)) next();
      else schedule(step, (erase ? 28 : 58) + Math.random() * 35);
    }
    schedule(step, 65);
  }

  function showReadme() {
    if (MOSTRAR_COMANDO) type('cat README.md', () => schedule(printReadme, 210));
    else {
      prompt.remove();
      printReadme();
    }
  }

  try { sessionStorage.setItem('introSeen', '1'); } catch { /* Armazenamento indisponível. */ }

  for (const element of site) element.inert = true;
  overlay.hidden = false;
  skip.addEventListener('click', finish, { signal });
  addEventListener('keydown', event => {
    if (event.key === 'Tab') {
      event.preventDefault();
      skip.focus({ preventScroll: true });
      return;
    }
    if (event.key !== 'Escape' && event.key !== 'Enter') return;
    event.preventDefault();
    finish();
  }, { signal });
  addEventListener('hashchange', finish, { signal });
  motion.addEventListener('change', event => {
    if (event.matches) finish();
  }, { signal });
  skip.focus({ preventScroll: true });
  schedule(() => type(NOME, () => schedule(() => type(NOME, showReadme, true), 350)), 1300);
})();
