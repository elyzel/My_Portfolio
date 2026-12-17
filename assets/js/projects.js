(() => {
  const PROJETOS = [
    {
      id: 'tabletop',
      titulo: 'TableTop Web',
      categoria: 'Segurança',
      resumo: 'Simulador em duas fases para praticar contenção, investigação e resposta a incidentes.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      capa: 'assets/img/projects/tabletop/fase-2-capa.webp',
      larguraCapa: 960,
      alturaCapa: 480,
      repo: 'https://github.com/elyzel/TableTop_Web',
      demo: 'https://tabletop-two-phi.vercel.app/',
      rotuloDemo: 'Jogar TableTop',
      problema: 'Exercitar decisões de resposta a incidentes em um cenário fictício.',
      solucao: 'Criei um exercício no navegador que combina contenção de um incidente, investigação de três servidores e um relatório ao final.',
      apresentacao: 'tabletop'
    },
    {
      id: 'logharvest',
      titulo: 'LogHarvest',
      categoria: 'Segurança',
      resumo: 'Exporta eventos do Windows e reúne evidências forenses locais no Windows e no Ubuntu.',
      stack: ['PowerShell', 'Windows Event Log', 'systemd journal'],
      capa: 'assets/img/projects/logharvest/inicio.webp',
      larguraCapa: 1457,
      alturaCapa: 486,
      repo: 'https://github.com/elyzel/LogHarvest',
      problema: 'Eventos e evidências de um incidente ficam distribuídos em fontes com formatos e permissões diferentes.',
      solucao: 'Organizei a coleta local por plataforma e perfil. O pacote reúne eventos normalizados, artefatos disponíveis, um manifesto e hashes SHA-256 para verificação.',
      apresentacao: 'logharvest'
    },
    {
      id: 'nexuslog',
      titulo: 'Traceback',
      categoria: 'Segurança',
      resumo: 'Consolida logs e inventários do LogHarvest em um relatório interativo para reconstruir a sequência de um incidente e consultar os registros que sustentam cada indício.',
      stack: ['React', 'TypeScript', 'Vite', 'Web Workers', 'WebAssembly (Rust/EVTX)', 'Vitest', 'Vercel'],
      capa: 'assets/img/projects/nexuslog/traceback-capa.webp',
      altCapa: 'Marca Traceback sobre fundo escuro quadriculado.',
      larguraCapa: 1344,
      alturaCapa: 756,
      matiz: 188,
      repo: 'https://github.com/elyzel/NexusLog',
      demo: 'https://nexuslogs-sage.vercel.app/',
      problema: 'Investigar um incidente exige cruzar eventos, inventários e contas espalhados em vários arquivos e formatos. A ausência de um dado pode indicar que o evento não aconteceu ou que a fonte não foi coletada.',
      solucao: 'O Traceback lê o pacote de coleta no navegador, sem enviar os arquivos a servidores. Normaliza os registros, aplica regras de detecção e apresenta os resultados em abas interligadas, com acesso à evidência de origem e à cobertura da coleta.',
      capacidades: [
        ['Linha do tempo da atividade', 'Organiza eventos em ordem cronológica e permite filtrar por período, host, usuário e IP. Ao abrir um registro, é possível consultar os eventos anteriores e posteriores.'],
        ['Inventário dos hosts', 'Lista processos, softwares e versões, serviços, tarefas agendadas e conexões de rede, conforme a coleta. Cada observação indica o horário de captura e o arquivo de origem.'],
        ['Contas, grupos e privilégios', 'Mostra contas locais e membros dos grupos coletados. Destaca quem pertence ao grupo Administradores de forma direta ou por meio de um grupo local aninhado.'],
        ['Indícios e MITRE ATT&CK', 'Sinaliza falhas repetidas de autenticação, limpeza de logs e criação de serviços ou tarefas. Associa a tática ou técnica quando há correspondência.'],
        ['Detalhes e evidências dos incidentes', 'Mostra o que acionou cada regra, a severidade, o período e os registros de origem. Permite fixar evidências e exportar uma narrativa em Markdown.'],
        ['Entidades e histórico de navegação', 'Permite investigar usuários, IPs, hosts e processos. Separa eventos de inventários. Na aba Navegação, dá para buscar visitas e downloads por domínio ou URL e abrir o registro na linha do tempo.'],
        ['Cobertura e integridade da coleta', 'Identifica fontes coletadas, vazias ou com falha e verifica os hashes SHA-256 declarados no pacote forense.']
      ],
      perfisColeta: {
        perfis: ['Acesso e autenticação', 'Persistência e execução', 'Completo'],
        perguntas: ['Quem entrou?', 'O que rodou?', 'As duas perguntas no mesmo caso'],
        nota: 'Em qualquer perfil, a aba Cobertura mostra quais fontes foram efetivamente coletadas.',
        orientacoes: [
          'Use Acesso e autenticação para investigar quem acessou a máquina ou quais contas são administradoras. O perfil também abrange visitas e downloads.',
          'Use Persistência e execução para investigar o que foi executado ou configurado para voltar a rodar, como processos, scripts, serviços e tarefas, e consultar versões de software.',
          'Use Completo para reconstruir um incidente de ponta a ponta e cruzar, por exemplo, um logon, um download e a execução de um processo.',
          'Com pouco tempo, comece pela Triagem no perfil correspondente. Ela prioriza dados voláteis. Use a profundidade Completa para obter histórico de navegação, membros de grupos e versões de software.'
        ],
        comparacao: [
          ['Linha do tempo e detalhes dos eventos coletados', true, true, true],
          ['Logons, falhas de autenticação e sessões RDP', true, false, true],
          ['Contas locais, grupos e membros de Administradores', true, false, true],
          ['Histórico de visitas e downloads de navegadores', true, false, true],
          ['Inventário de conexões TCP', true, true, true],
          ['Inventário de processos e softwares instalados', false, true, true],
          ['Serviços, tarefas agendadas e atividade de PowerShell', false, true, true],
          ['Indícios com mapeamento MITRE ATT&CK', 'Conforme os eventos de acesso', 'Conforme os eventos de execução', 'Conforme as evidências dos dois perfis'],
          ['Manifesto da coleta e verificação SHA-256', true, true, true]
        ]
      },
      galeria: [
        { src: 'assets/img/projects/nexuslog/nexuslog-timeline.webp', largura: 1424, altura: 712, legenda: 'Linha do tempo', alt: 'Linha do tempo com filtros globais e eventos fictícios agrupados por categoria.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-entidades.webp', largura: 1440, altura: 960, legenda: 'Entidades', alt: 'Lista de usuários fictícios com contagem de registros e primeiro e último avistamento.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-visao-geral.webp', largura: 1440, altura: 960, legenda: 'Visão geral', alt: 'Resumo de eventos, indícios por severidade, hosts, usuários, cobertura da coleta e mapa de calor por fonte.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-tempo.webp', largura: 1440, altura: 960, legenda: 'Atividade no período', alt: 'Configuração de fusos e gráfico de eventos e indícios ao longo do período analisado.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-achados.webp', largura: 1440, altura: 960, legenda: 'Achados', alt: 'Tabela de indícios fictícios com filtros de severidade e regra, e horário de início em UTC.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-inventario.webp', largura: 1440, altura: 960, legenda: 'Inventário', alt: 'Inventário do caso fictício com tarefas, processos e serviços, indicadores e acesso ao registro de origem.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-cobertura.webp', largura: 1440, altura: 960, legenda: 'Cobertura', alt: 'Tabela de cobertura com status, quantidade de registros e intervalo observado por fonte.' },
        { src: 'assets/img/projects/nexuslog/nexuslog-navegacao.webp', largura: 1440, altura: 960, legenda: 'Navegação', alt: 'Download fictício com filtros de tipo, domínio e navegador e acesso ao registro na linha do tempo.' }
      ]
    },
    {
      id: 'safevoice',
      titulo: 'SafeVoice',
      categoria: 'Mobile',
      resumo: 'Protótipo mobile de alerta de emergência com localização em tempo real, premiado na FETIN 2026.',
      stack: ['Dart', 'Flutter', 'Python'],
      matiz: 267,
      problema: 'Acionar um alerta rapidamente e informar contatos de confiança em uma emergência.',
      solucao: 'O protótipo associa o acionamento a um botão físico do celular, compartilha a localização e notifica os contatos cadastrados. Ficou em 2º lugar na FETIN 2026.',
      apresentacao: 'safevoice'
    },
    {
      id: 'salom',
      titulo: 'Salom Finance',
      categoria: 'Dev',
      resumo: 'Organiza orçamento, transações, metas e investimentos em um painel de finanças pessoais.',
      stack: ['Python', 'Flask', 'OpenPyXL', 'pdfplumber'],
      matiz: 150,
      repo: 'https://github.com/elyzel/Salom_Finance_Desktop',
      problema: 'Consolidar receitas, despesas e investimentos que ficam espalhados em extratos e registros.',
      solucao: 'Reuni orçamento, metas e aportes em um só painel, com lançamento manual e importação de extratos em PDF.',
      apresentacao: 'salom'
    },
    {
      id: 'monitor-b3',
      titulo: 'Monitor de ações da B3',
      categoria: 'Automação',
      resumo: 'Acompanha variações de ações brasileiras, gera relatórios e envia alertas por WhatsApp.',
      stack: ['Python', 'Streamlit'],
      matiz: 35,
      repo: 'https://github.com/elyzel/Agente_MonitoramentoB3',
      problema: 'Acompanhar manualmente oscilações de uma lista de ações em diferentes períodos.',
      solucao: 'Automatizei alertas por limite configurável e reuni relatórios de variação, comparação com o Ibovespa e histórico em um painel.'
    }
  ];

  const showcase = document.querySelector('#projetos');
  const filters = showcase.querySelector('.project-filters');
  const track = showcase.querySelector('.project-track');
  const previous = showcase.querySelector('.project-previous');
  const next = showcase.querySelector('.project-next');
  const counter = showcase.querySelector('.project-indicator');
  const progress = showcase.querySelector('.project-progress span');
  const dialog = showcase.querySelector('.project-detail');
  const dialogTitle = dialog.querySelector('h3');
  const dialogBody = dialog.querySelector('.project-detail-body');
  const closeButton = dialog.querySelector('.project-close');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const categories = ['Todos', ...new Set(PROJETOS.map(project => project.categoria))];
  let category = 'Todos';
  let slides = [];
  let current = 0;
  let requested = null;
  let observer;
  let visibleProject;
  let returnFocus;
  let drag;
  let suppressClick = false;
  let backdropStart = false;

  function element(parent, tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    parent.append(node);
    return node;
  }

  function addLink(parent, label, url, primary = false) {
    const link = element(parent, 'a', label, primary ? 'button primary' : 'button');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', label + '. Abre em nova aba.');
    return link;
  }

  function renderSlide(project, index, count) {
    const slide = element(track, 'li', '', 'project-slide');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', (index + 1) + ' de ' + count);
    const card = element(slide, 'article', '', 'project-card');
    const cover = element(card, 'div', '', 'project-card-media');
    cover.style.setProperty('--h', project.matiz ?? 157);
    if (project.capa) {
      const image = element(cover, 'img', '', 'project-cover');
      image.alt = project.altCapa ?? '';
      image.draggable = false;
      image.width = project.larguraCapa;
      image.height = project.alturaCapa;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = project.capa;
    }

    const body = element(card, 'div', '', 'project-card-body');
    element(body, 'p', project.categoria, 'project-category');
    element(body, 'h3', project.titulo, 'project-card-title');
    element(body, 'p', project.resumo, 'project-summary');
    if (project.stack?.length) {
      const stack = element(body, 'p', project.stack.join(' · '), 'project-stack');
      stack.setAttribute('aria-label', 'Tecnologias: ' + stack.textContent);
    }

    const button = element(body, 'button', 'Ver detalhes', 'button primary');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.setAttribute('aria-label', 'Ver detalhes de ' + project.titulo);
    button.addEventListener('click', () => {
      goTo(index, false);
      history.pushState(history.state, '', '#projetos/' + project.id);
      openDetails(project, button);
    });
    return slide;
  }

  function setCurrent(index) {
    current = index;
    slides.forEach((slide, position) => {
      const active = position === index;
      slide.classList.toggle('is-active', active);
      const action = slide.querySelector('.button');
      if (active) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
      action.tabIndex = active ? 0 : -1;
    });
    const position = String(index + 1).padStart(2, '0');
    const total = String(slides.length).padStart(2, '0');
    const text = position + ' / ' + total;
    if (counter.textContent !== text) counter.textContent = text;
    progress.style.transform = 'scaleX(' + ((index + 1) / slides.length) + ')';

    const atStart = index === 0;
    const atEnd = index === slides.length - 1;
    if ((atStart && document.activeElement === previous) || (atEnd && document.activeElement === next)) {
      track.focus({ preventScroll: true });
    }
    previous.disabled = atStart;
    next.disabled = atEnd;
  }

  function scrollPosition(slide) {
    return slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2;
  }

  function goTo(index, animate = true) {
    if (!slides.length) return;
    const position = Math.max(0, Math.min(slides.length - 1, index));
    const smooth = animate && motion.matches && position !== current;
    requested = smooth ? position : null;
    if (!smooth) setCurrent(position);
    track.scrollTo({ left: scrollPosition(slides[position]), behavior: smooth ? 'smooth' : 'instant' });
  }

  function observeSlides() {
    observer?.disconnect();
    if (!slides.length) return;
    // Mede a interseção na janela central, sem contar os vizinhos.
    const inset = Math.max(0, (track.clientWidth - slides[0].offsetWidth) / 2);
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .6) {
          const index = slides.indexOf(entry.target);
          if (index < 0) continue;
          if (index === requested) requested = null;
          setCurrent(index);
        }
      }
    }, { root: track, rootMargin: '0px -' + inset + 'px', threshold: .6 });
    slides.forEach(slide => observer.observe(slide));
  }

  function render(nextCategory, startIndex = 0) {
    category = nextCategory;
    const projects = category === 'Todos' ? PROJETOS : PROJETOS.filter(project => project.categoria === category);
    for (const chip of filters.children) {
      chip.setAttribute('aria-pressed', String(chip.textContent === category));
    }
    track.replaceChildren();
    slides = projects.map((project, index) => renderSlide(project, index, projects.length));
    goTo(startIndex, false);
    observeSlides();
  }

  function detailGroup(label, content) {
    if (!content) return;
    const section = element(dialogBody, 'section');
    element(section, 'h4', label);
    element(section, 'p', content);
  }

  function renderCapabilities(capabilities) {
    const section = element(dialogBody, 'section');
    element(section, 'h4', 'Capacidades');
    const list = element(section, 'ul', '', 'project-capabilities');
    for (const [title, description] of capabilities) {
      const item = element(list, 'li');
      element(item, 'h5', title);
      element(item, 'p', description);
    }
  }

  function renderCollectionProfiles(collection) {
    const section = element(dialogBody, 'section', '', 'project-profile');
    element(section, 'h4', 'Qual perfil de coleta usar?');
    const callout = element(section, 'div', '', 'project-profile-callout');
    const profiles = element(callout, 'dl');
    collection.perguntas.forEach((question, index) => {
      element(profiles, 'dt', question);
      element(profiles, 'dd', collection.perfis[index]);
    });
    element(callout, 'p', collection.nota);

    const guidance = element(section, 'ul', '', 'project-profile-guidance');
    collection.orientacoes.forEach(item => element(guidance, 'li', item));

    const compare = element(section, 'div', '', 'project-compare');
    compare.tabIndex = 0;
    compare.setAttribute('role', 'region');
    const table = element(compare, 'table');
    const caption = element(table, 'caption', 'Comparação dos perfis na profundidade de coleta Completa');
    caption.id = 'project-compare-caption';
    compare.setAttribute('aria-labelledby', caption.id);
    const headers = element(element(table, 'thead'), 'tr');
    for (const label of ['Recurso', ...collection.perfis]) {
      element(headers, 'th', label).scope = 'col';
    }
    const body = element(table, 'tbody');
    for (const [resource, ...values] of collection.comparacao) {
      const row = element(body, 'tr');
      element(row, 'th', resource).scope = 'row';
      for (const value of values) {
        const cell = element(row, 'td');
        if (typeof value === 'boolean') {
          element(cell, 'span', value ? '✓' : '—').setAttribute('aria-hidden', 'true');
          element(cell, 'span', value ? 'Incluído' : 'Não incluído', 'project-compare-label');
        } else {
          cell.textContent = value;
        }
      }
    }
  }

  function addGalleryImage(parent, capture) {
    const image = element(parent, 'img');
    image.width = capture.largura;
    image.height = capture.altura;
    image.alt = capture.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = capture.src;
    return image;
  }

  function renderGallery(captures) {
    const section = element(dialogBody, 'section', '', 'project-gallery');
    element(section, 'h4', 'Galeria de capturas');
    const list = element(section, 'ul', '', 'project-gallery-list');
    list.setAttribute('role', 'list');
    const viewer = element(section, 'dialog', '', 'project-gallery-viewer');
    const header = element(viewer, 'div', '', 'project-detail-head');
    const title = element(header, 'h5');
    title.id = 'project-gallery-preview-title';
    viewer.setAttribute('aria-labelledby', title.id);
    const close = element(header, 'button', 'Fechar', 'button');
    close.type = 'button';
    close.autofocus = true;
    close.addEventListener('click', () => viewer.close());
    const frame = element(viewer, 'div', '', 'project-gallery-frame');
    let opener;
    viewer.addEventListener('close', () => {
      if (dialog.open) opener?.focus({ preventScroll: true });
    });

    for (const capture of captures) {
      const item = element(list, 'li');
      const button = element(item, 'button', '', 'project-gallery-thumbnail');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-label', 'Ampliar ' + capture.legenda);
      addGalleryImage(button, capture);
      element(button, 'span', capture.legenda);
      button.addEventListener('click', () => {
        opener = button;
        title.textContent = capture.legenda;
        frame.replaceChildren();
        addGalleryImage(frame, capture);
        viewer.showModal();
        viewer.scrollTop = 0;
      });
    }
  }

  function openDetails(project, trigger) {
    if (visibleProject?.id === project.id && dialog.open) return;
    visibleProject = project;
    returnFocus = trigger;
    dialogTitle.textContent = project.titulo;
    dialogBody.replaceChildren();
    if (project.capacidades) element(dialogBody, 'p', project.resumo, 'project-detail-summary');
    detailGroup('Problema', project.problema);
    detailGroup('Solução', project.solucao);
    detailGroup('Aprendizado', project.aprendizado);
    if (project.stack?.length) detailGroup('Tecnologias', project.stack.join(' · '));
    if (project.capacidades) renderCapabilities(project.capacidades);
    if (project.perfisColeta) renderCollectionProfiles(project.perfisColeta);
    if (project.galeria?.length) renderGallery(project.galeria);

    if (project.demo || project.repo) {
      const actions = element(dialogBody, 'div', '', 'project-actions');
      if (project.demo) addLink(actions, project.rotuloDemo ?? 'Ver demo', project.demo, true);
      if (project.repo) addLink(actions, 'Ver código no GitHub', project.repo, !project.demo);
    }

    if (project.apresentacao) {
      const template = document.querySelector('#story-' + project.apresentacao);
      const section = element(dialogBody, 'section', '', 'project-detail-presentation');
      element(section, 'h4', 'Veja funcionando');
      section.append(template.content.cloneNode(true));
    }
    if (dialog.open) closeButton.focus({ preventScroll: true });
    else dialog.showModal();
    dialog.scrollTop = 0;
  }

  function syncHash() {
    const hash = location.hash;
    const id = hash === '#salom' ? 'salom' : hash.startsWith('#projetos/') ? hash.slice(10) : '';
    const index = PROJETOS.findIndex(project => project.id === id);
    if (index < 0) {
      if (dialog.open) dialog.close();
      return;
    }

    if (category !== 'Todos') render('Todos');
    goTo(index, false);
    showcase.scrollIntoView({ behavior: 'instant' });
    openDetails(PROJETOS[index], slides[index].querySelector('.button'));
  }

  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const moved = drag.moved;
    drag = null;
    if (!moved) return;
    const position = track.scrollLeft;
    let closest = 0;
    slides.forEach((slide, index) => {
      if (Math.abs(scrollPosition(slide) - position) < Math.abs(scrollPosition(slides[closest]) - position)) closest = index;
    });
    track.classList.remove('is-dragging');
    goTo(closest);
  }

  categories.forEach(label => {
    const chip = element(filters, 'button', label, 'button');
    chip.type = 'button';
    chip.setAttribute('aria-controls', track.id);
    chip.addEventListener('click', () => {
      if (category !== label) render(label);
    });
  });

  previous.addEventListener('click', () => goTo((requested ?? current) - 1));
  next.addEventListener('click', () => goTo((requested ?? current) + 1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const position = requested ?? current;
    const targets = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: 0, End: slides.length - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    goTo(targets[event.key]);
  });

  track.addEventListener('pointerdown', event => {
    requested = null;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick = false;
    drag = { id: event.pointerId, x: event.clientX, position: track.scrollLeft, moved: false };
  });
  track.addEventListener('wheel', () => { requested = null; }, { passive: true });
  addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    if (!(event.buttons & 1)) {
      finishDrag(event);
      return;
    }
    const distance = event.clientX - drag.x;
    if (!drag.moved && Math.abs(distance) < 6) return;
    if (!drag.moved) {
      drag.moved = suppressClick = true;
      track.classList.add('is-dragging');
    }
    event.preventDefault();
    track.scrollLeft = drag.position - distance;
  });
  for (const event of ['pointerup', 'pointercancel']) {
    addEventListener(event, finishDrag);
  }
  addEventListener('blur', () => finishDrag({ pointerId: drag?.id }));
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('click', event => {
    if (suppressClick && event.detail) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  }, true);

  function onBackdrop(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX >= rect.right ||
      event.clientY < rect.top || event.clientY >= rect.bottom;
  }

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', event => { backdropStart = onBackdrop(event); });
  dialog.addEventListener('click', event => {
    if (backdropStart && onBackdrop(event)) dialog.close();
    backdropStart = false;
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const hash = '#projetos/' + visibleProject?.id;
    if (location.hash === hash || location.hash === '#salom') history.pushState(history.state, '', '#projetos');
    visibleProject = null;
    dialogBody.replaceChildren();
    returnFocus?.focus({ preventScroll: true });
  });

  for (const project of PROJETOS) {
    const fragment = element(showcase.querySelector('.project-fragments'), 'span');
    fragment.id = 'projetos/' + project.id;
  }
  addEventListener('hashchange', syncHash);
  addEventListener('popstate', syncHash);
  render('Todos', 3);
  new ResizeObserver(() => {
    if (drag?.moved) return;
    goTo(requested ?? current, false);
    observeSlides();
  }).observe(track);
  syncHash();
})();
