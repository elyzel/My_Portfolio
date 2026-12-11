# 🎨 Portfólio Profissional - Eliseu Marinho

> Portfólio web moderno e responsivo, desenvolvido com HTML5, CSS3 e JavaScript vanilla

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 🌟 Visão Geral

Este é um portfólio profissional desenvolvido seguindo as **melhores práticas de desenvolvimento web**:

- ✅ **Arquitetura Modular**: Código organizado e fácil de manter
- ✅ **Design Responsivo**: Funciona perfeitamente em todos os dispositivos
- ✅ **Acessibilidade**: WCAG 2.1 Level AA
- ✅ **Performance**: Carregamento rápido e otimizado
- ✅ **Tema Claro/Escuro**: Preferência do sistema, escolha manual persistida e sincronização entre abas
- ✅ **Vanilla JS** — Three.js é carregado sob demanda para o palco do Salom

### 📋 Seções do Portfólio

A primeira visita da sessão abre uma intro animada de terminal. Use **Pular intro**, Enter ou Esc para ir direto ao portfólio. Links com fragmento e a preferência por movimento reduzido pulam a animação.

1. **Início** (`#inicio`) — Apresentação com chuva binária discreta no fundo e acesso rápido a Projetos e Contato.
2. **Sobre** (`#sobre`) — Perfil, trajetória e disponibilidade em uma janela README.
3. **Experiência** — Histórico profissional.
4. **Stack** — Linguagens, web, ferramentas, automação e segurança.
5. **Projetos** — Carrossel com prévia dos vizinhos, filtros por categoria e detalhes em diálogo.
6. **Contato** — Cards de E-mail e WhatsApp com botões de cópia, seguidos por LinkedIn, GitHub e download do currículo.

---

## 📂 Estrutura do Projeto

```
My Portfolio/
│
├── 📄 index.html              # Página principal
│
├── 📁 assets/                 # Recursos do projeto
│   ├── css/                   # Estilos organizados
│   │   ├── variables.css     # Tokens de design
│   │   ├── base.css          # Reset e base
│   │   ├── layout.css        # Layouts
│   │   ├── components.css    # Componentes
│   │   ├── projects.css      # Projetos
│   │   ├── animations.css    # Animações
│   │   └── intro.css         # Terminal e entrada do site
│   │
│   └── js/                    # Scripts
│       ├── site-navigation.js # Seção ativa e altura do cabeçalho
│       ├── scroll-animations.js # Entrada da seção Sobre e palcos
│       ├── intro.js            # Sequência da intro
│       ├── projects.js        # Dados, vitrine, painel e navegação
│       ├── digital-rain.js    # Fundo binário do hero
│       ├── contact.js         # Cópia de e-mail e telefone
│       └── theme-toggle.js    # Alternância e persistência do tema
│
└── 📁 docs/                   # Documentação completa
    ├── README.md             # Doc principal
    ├── QUICK-START.md        # Início rápido (5 min)
    ├── ARCHITECTURE.md       # Arquitetura técnica
    ├── CUSTOMIZATION.md      # Guia de customização
    └── PROJECT-STRUCTURE.md  # Estrutura detalhada
```

---

## 🚀 Quick Start

### 1. Clone ou baixe o projeto
```bash
git clone [seu-repositorio]
cd "My Portfolio"
```

### 2. Abra no navegador

**Opção A: Duplo clique**
- Dê duplo clique em `index.html`

**Opção B: Servidor local** (recomendado)
```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

Para repetir a intro na mesma sessão, abra `http://localhost:8000/?intro=1`. Para testar o acesso direto à seção Sobre, abra `http://localhost:8000/#sobre`. Veja como editar o texto ou desativar a intro no [Guia de customização](./docs/CUSTOMIZATION.md#intro-de-terminal).

### 3. Comece a personalizar! 🎨

Siga o [**Quick Start Guide**](./docs/QUICK-START.md) para fazer suas primeiras modificações em **5 minutos**.

---

## 📖 Documentação

| Documento | Descrição | Tempo de leitura |
|-----------|-----------|------------------|
| [**Quick Start**](./docs/QUICK-START.md) | Comece em 5 minutos | ⏱️ 5 min |
| [**README Completo**](./docs/README.md) | Visão geral detalhada | ⏱️ 15 min |
| [**Architecture**](./docs/ARCHITECTURE.md) | Arquitetura técnica | ⏱️ 25 min |
| [**Customization**](./docs/CUSTOMIZATION.md) | Guia de personalização | ⏱️ 20 min |
| [**Project Structure**](./docs/PROJECT-STRUCTURE.md) | Estrutura visual | ⏱️ 10 min |

---

## 🎯 Features

### Projetos Destacados

Use Anterior e Próximo, arraste o trilho com o mouse ou deslize na tela. Com foco no trilho, use as setas esquerda e direita, Home ou End. **Ver detalhes** abre o diálogo, que fecha pelo ×, por Esc ou por um clique fora dele. Os links `#projetos/salom`, `#projetos/safevoice` e o endereço antigo `#salom` abrem os projetos diretamente. Quando disponíveis, as demonstrações aparecem em **Veja funcionando**, dentro dos detalhes.

Para adicionar um projeto, edite o array `PROJETOS` em `assets/js/projects.js`. Os filtros são gerados a partir das categorias cadastradas.

#### 🔐 SafeVoice
- Aplicativo de segurança pessoal
- 🏆 2º lugar na FETIN 2026
- Python • Dart • Flutter

#### 💰 Salom Finance
- Gerenciador financeiro pessoal
- Controle de orçamento e investimentos
- Python • Web App

### Características Técnicas

- 🎨 **CSS Modular**: 6 arquivos especializados
- ⚡ **IntersectionObserver** — Destaca a seção ativa, detecta a entrada dos palcos e pausa a chuva fora do hero
- 📱 **Mobile First**: Design responsivo
- ♿ **A11Y**: Navegação por teclado e leitores de tela
- 🌓 **Temas**: Alternância manual, preferência do sistema e escolha sincronizada entre abas
- 🎭 **CSS Variables**: Customização fácil

---

## 🛠 Tecnologias

### Frontend
- **HTML5**: Estrutura semântica
- **CSS3**: Estilos avançados
  - CSS Grid & Flexbox
  - Custom Properties
  - Animações nativas
- **JavaScript**: Interatividade
  - Vanilla JS (zero frameworks)
  - Intersection Observer API

### Design
- **Fontes**: Google Fonts
  - Bricolage Grotesque
  - Instrument Sans

---

## 🎨 Customização

### Cores

Edite `assets/css/variables.css`:

```css
:root {
    --accent: #086957;    /* Sua cor de destaque */
    --bg: #f3f5f2;        /* Cor de fundo */
    --ink: #102725;       /* Cor do texto */
}
```

### Conteúdo

Edite `index.html`:

```html
<!-- Seu nome -->
<a class="brand" href="#inicio">Seu Nome</a>

<!-- Seu título -->
<h1>
    <span>Seu título</span>
    <span>profissional</span>
    <span>aqui.</span>
</h1>
```

Edite `PROJETOS` em `assets/js/projects.js` para atualizar os cards e os detalhes.

**📘 Guia completo**: [CUSTOMIZATION.md](./docs/CUSTOMIZATION.md)

---

## 📱 Responsividade

| Condição | Layout |
|----------|--------|
| Até 36rem | Marca acima do menu, com quebra de linha quando necessário |
| Até 42rem | Painel e contato em uma coluna, setas de projeto compactas |
| Acima de 42rem | Duas colunas no detalhe, LinkedIn e GitHub lado a lado |
| A partir de 53rem de largura e 38rem de altura | Palcos sticky quando o movimento é permitido |

O cabeçalho destaca a seção visível. A altura medida compensa a rolagem por âncoras.

-------------|------------|--------|
| 📱 Mobile pequeno | < 400px | 1 coluna, header empilhado |
| 📱 Mobile | 400px - 672px | 1-2 colunas |
| 📱 Tablet | 672px - 848px | 2 colunas |
| 💻 Desktop | > 848px | Layout completo + animações |

---

## ♿ Acessibilidade

- ✅ **WCAG 2.1 Level AA**
- ✅ Navegação por teclado
- ✅ ARIA labels apropriadas
- ✅ Contraste adequado
- ✅ Foco visível
- ✅ Semântica HTML5
- ✅ Respeita `prefers-reduced-motion`

---

## ⚡ Performance

### Otimizações Implementadas

- ✅ CSS modular (cache eficiente)
- ✅ JavaScript assíncrono
- ✅ Preconnect para fontes
- ✅ Intersection Observer (não scroll listeners)
- ✅ CSS Custom Properties (GPU)
- ✅ SVG inline (sem requests HTTP)

### Métricas Esperadas

- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Total Blocking Time**: < 200ms

---

## 🌐 Compatibilidade

| Navegador | Versão Mínima |
|-----------|---------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile (iOS/Android) | ✅ |

---

## 📊 Estatísticas

- **Arquivos CSS**: 7
- **Arquivos JS**: 7
- **Componentes**: 12+
- **Seções**: 6
- **Documentação**: ~6.500 palavras

---

## 🎓 Para Estudar

Este projeto é excelente para aprender:

### CSS
- ✅ CSS Custom Properties (variáveis)
- ✅ CSS Grid e Flexbox
- ✅ Media Queries
- ✅ Animações e Transitions
- ✅ Metodologia modular

### JavaScript
- ✅ Intersection Observer API
- ✅ DOM Manipulation
- ✅ Event Listeners
- ✅ ES6+ features

### Boas Práticas
- ✅ Separação de responsabilidades
- ✅ Código modular
- ✅ Documentação completa
- ✅ Nomenclatura semântica
- ✅ Arquitetura escalável

---

## 🚀 Deploy

Este projeto pode ser hospedado gratuitamente em:

- **GitHub Pages**: Gratuito e fácil
- **Netlify**: Deploy contínuo
- **Vercel**: Performance otimizada
- **Render**: Alternativa moderna

### Deploy no GitHub Pages

```bash
# 1. Crie um repositório no GitHub
# 2. Faça push do código
git init
git add .
git commit -m "Initial commit"
git remote add origin [seu-repositorio]
git push -u origin main

# 3. Ative GitHub Pages nas configurações do repo
# Settings → Pages → Source: main branch
```

---

## 🔄 Roadmap

### Implementar
- [ ] Formulário de contato funcional
- [ ] Seção de blog
- [ ] Mais projetos
- [ ] Galeria de imagens

### Otimizar
- [ ] Lazy loading de imagens
- [ ] Service Worker
- [ ] Minificação CSS/JS
- [ ] Critical CSS inline

### Expandir
- [ ] Versão em inglês
- [ ] Modo de alto contraste
- [ ] Animações 3D (Three.js)

---

## 📄 Licença

Este projeto é de **uso pessoal**. Sinta-se livre para usar como **inspiração** para seu próprio portfólio, mas por favor, **não copie diretamente**.

---

## 👤 Autor

**Eliseu Marinho**

- 🎓 Estudante de Engenharia de Software no Inatel
- 💼 Estagiário em Segurança da Informação
- 🚀 Em busca da primeira vaga como desenvolvedor

---

## 🤝 Contribuindo

Este é um projeto pessoal, mas sugestões são bem-vindas!

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## ⭐ Agradecimentos

- **Google Fonts** pelas fontes tipográficas
- **MDN Web Docs** pela documentação
- **CSS-Tricks** pelas técnicas avançadas
- Comunidade dev brasileira 🇧🇷

---

## 📞 Contato

Para mais informações ou colaborações, entre em contato através das informações disponíveis no site.

---

<div align="center">

**Desenvolvido com ❤️ e ☕ por Eliseu Marinho**

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=About.me&logoColor=white)](.)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/elyzel)

---

⭐ Se este projeto te ajudou, considere dar uma estrela!

**Última atualização**: Novembro 2026

</div>
