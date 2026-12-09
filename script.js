document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 0. DADOS DO CARROSSEL + PALETAS DE CORES & TIPOGRAFIA POR FOTO
  // Cada foto transforma dinamicamente o fundo, o canvas interativo e as fontes!
  // =========================================================================
  const SLIDES = [
    {
      src: 'assets/maos-teclado.jpg',
      alt: 'Close-up das mãos de Gilmar sobre as teclas na Comunidade das Nações',
      tag: '01 / 09 · COMUNIDADE DAS NAÇÕES',
      title: 'Comunidade das Nações — Harmonia & Toque',
      desc: 'Atuação como tecladista na Comunidade das Nações, construindo atmosferas sonoras e dinâmicas ao vivo.',
      theme: {
        isDark: true,
        bgPage: '#12100e',
        bgSurface: 'rgba(26, 23, 20, 0.85)',
        bgCard: 'rgba(34, 30, 26, 0.92)',
        bgNav: 'rgba(18, 16, 14, 0.86)',
        primary: '#f59e0b',
        primaryContrast: '#12100e',
        secondary: '#60a5fa',
        textMain: '#f7f2eb',
        textMuted: '#b8aea0',
        borderSubtle: 'rgba(247, 242, 235, 0.16)',
        borderStrong: 'rgba(247, 242, 235, 0.85)',
        fontDisplay: "'Cormorant Garamond', Georgia, serif",
        fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
        canvasRgbPrimary: [245, 158, 11],
        canvasRgbSecondary: [96, 165, 250]
      }
    },
    {
      src: 'assets/privia-luz-vermelha.jpg',
      alt: 'Gilmar Almeida tocando teclado Casio Privia na Comunidade das Nações',
      tag: '02 / 09 · COMUNIDADE DAS NAÇÕES',
      title: 'Comunidade das Nações — Ambiência & Arranjos',
      desc: 'Construção de timbres, camadas de sintetizadores e condução harmônica nos cultos da Comunidade das Nações.',
      theme: {
        isDark: true,
        bgPage: '#140b0e',
        bgSurface: 'rgba(29, 16, 20, 0.85)',
        bgCard: 'rgba(38, 21, 26, 0.92)',
        bgNav: 'rgba(20, 11, 14, 0.86)',
        primary: '#ff3b5c',
        primaryContrast: '#ffffff',
        secondary: '#f59e0b',
        textMain: '#fff1f3',
        textMuted: '#c7a7ae',
        borderSubtle: 'rgba(255, 241, 243, 0.16)',
        borderStrong: 'rgba(255, 241, 243, 0.85)',
        fontDisplay: "'Syne', system-ui, sans-serif",
        fontBody: "'Figtree', system-ui, sans-serif",
        canvasRgbPrimary: [255, 59, 92],
        canvasRgbSecondary: [245, 158, 11]
      }
    },
    {
      src: 'assets/palco-monitoracao.jpg',
      alt: 'Gilmar Almeida tocando teclado com fones de monitoração azuis na Comunidade das Nações',
      tag: '03 / 09 · COMUNIDADE DAS NAÇÕES',
      title: 'Comunidade das Nações — Escuta & Precisão',
      desc: 'Direção harmônica, monitoração e dinâmica de banda ao vivo nas celebrações da Comunidade das Nações.',
      theme: {
        isDark: false,
        bgPage: '#f5eef2',
        bgSurface: 'rgba(255, 250, 253, 0.86)',
        bgCard: 'rgba(255, 255, 255, 0.92)',
        bgNav: 'rgba(245, 238, 242, 0.86)',
        primary: '#2342d6',
        primaryContrast: '#ffffff',
        secondary: '#d9536f',
        textMain: '#16141f',
        textMuted: '#575266',
        borderSubtle: 'rgba(22, 20, 31, 0.14)',
        borderStrong: 'rgba(22, 20, 31, 0.85)',
        fontDisplay: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontBody: "'Figtree', system-ui, sans-serif",
        canvasRgbPrimary: [35, 66, 214],
        canvasRgbSecondary: [217, 83, 111]
      }
    },
    {
      src: 'assets/desafio-top1717.jpg',
      alt: 'Gilmar Almeida no Legendários Brasília',
      tag: '04 / 09 · LEGENDÁRIOS BRASÍLIA',
      title: 'Legendários Brasília — Superação & Propósito',
      desc: 'Vivência e jornada de transformação no movimento Legendários Brasília.',
      theme: {
        isDark: false,
        bgPage: '#f3ede4',
        bgSurface: 'rgba(252, 249, 244, 0.88)',
        bgCard: 'rgba(255, 254, 251, 0.93)',
        bgNav: 'rgba(243, 237, 228, 0.86)',
        primary: '#9c5221',
        primaryContrast: '#ffffff',
        secondary: '#d96b27',
        textMain: '#1f1812',
        textMuted: '#5e5146',
        borderSubtle: 'rgba(31, 24, 18, 0.14)',
        borderStrong: 'rgba(31, 24, 18, 0.85)',
        fontDisplay: "'Cormorant Garamond', Georgia, serif",
        fontBody: "'Figtree', system-ui, sans-serif",
        canvasRgbPrimary: [156, 82, 33],
        canvasRgbSecondary: [217, 107, 39]
      }
    },
    {
      src: 'assets/legendarios-reto.jpg',
      alt: 'Gilmar Almeida tocando teclado no REM Brasília',
      tag: '05 / 09 · REM BRASÍLIA',
      title: 'REM Brasília — Música ao Ar Livre',
      desc: 'Servindo nos teclados durante o REM Brasília (Reto de Empoderamento Matrimonial).',
      theme: {
        isDark: false,
        bgPage: '#edf3fb',
        bgSurface: 'rgba(248, 251, 255, 0.88)',
        bgCard: 'rgba(255, 255, 255, 0.93)',
        bgNav: 'rgba(237, 243, 251, 0.86)',
        primary: '#0055cc',
        primaryContrast: '#ffffff',
        secondary: '#e85d2a',
        textMain: '#0f1929',
        textMuted: '#475770',
        borderSubtle: 'rgba(15, 25, 41, 0.14)',
        borderStrong: 'rgba(15, 25, 41, 0.85)',
        fontDisplay: "'Bricolage Grotesque', system-ui, sans-serif",
        fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
        canvasRgbPrimary: [0, 85, 204],
        canvasRgbSecondary: [232, 93, 42]
      }
    },
    {
      src: 'assets/perfil-palco.jpg',
      alt: 'Gilmar Almeida tocando teclado na CN Valparaíso',
      tag: '06 / 09 · CN VALPARAÍSO',
      title: 'CN Valparaíso — Minha Casa Musical',
      desc: 'Registro específico na CN Valparaíso, onde atuo regularmente nos cultos, arranjos e direção de teclados.',
      theme: {
        isDark: false,
        bgPage: '#f4f2ec',
        bgSurface: 'rgba(255, 254, 250, 0.88)',
        bgCard: 'rgba(255, 255, 255, 0.92)',
        bgNav: 'rgba(244, 242, 236, 0.86)',
        primary: '#1d32f2',
        primaryContrast: '#ffffff',
        secondary: '#d4942a',
        textMain: '#12131a',
        textMuted: '#555769',
        borderSubtle: 'rgba(18, 19, 26, 0.14)',
        borderStrong: 'rgba(18, 19, 26, 0.85)',
        fontDisplay: "'Space Grotesk', system-ui, sans-serif",
        fontBody: "'Figtree', system-ui, sans-serif",
        canvasRgbPrimary: [29, 50, 242],
        canvasRgbSecondary: [212, 148, 42]
      }
    },
    {
      src: 'assets/jam-session.jpg',
      alt: 'Jam Musical fundada por Gilmar Almeida na CN Valparaíso',
      tag: '07 / 09 · JAM SESSION CN WORSHIP · CN VALPARAÍSO',
      title: 'Jam Session CN Worship (Criada em 14 de Novembro)',
      desc: 'Encontro musical criado para unir músicos e cantores em um ambiente leve de liberdade criativa, arranjos espontâneos, sonoridades instrumentais e adoração.',
      theme: {
        isDark: true,
        bgPage: '#0b1024',
        bgSurface: 'rgba(17, 25, 52, 0.84)',
        bgCard: 'rgba(22, 32, 66, 0.90)',
        bgNav: 'rgba(11, 16, 36, 0.86)',
        primary: '#4f7cff',
        primaryContrast: '#ffffff',
        secondary: '#38bdf8',
        textMain: '#f1f5ff',
        textMuted: '#a5b4dc',
        borderSubtle: 'rgba(165, 180, 220, 0.18)',
        borderStrong: 'rgba(241, 245, 255, 0.85)',
        fontDisplay: "'Space Grotesk', system-ui, sans-serif",
        fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
        canvasRgbPrimary: [79, 124, 255],
        canvasRgbSecondary: [56, 189, 248]
      }
    },
    {
      src: 'assets/sessao-brasil.jpg',
      alt: 'Gilmar Almeida tocando na CN Valparaíso vestindo a camisa do Brasil',
      tag: '08 / 09 · CN VALPARAÍSO',
      title: 'CN Valparaíso — Sessão & Groove',
      desc: 'Mais um registro especial tocando na CN Valparaíso, trazendo identidade rítmica e musicalidade ao vivo.',
      theme: {
        isDark: false,
        bgPage: '#f7f5e8',
        bgSurface: 'rgba(255, 254, 246, 0.88)',
        bgCard: 'rgba(255, 255, 255, 0.93)',
        bgNav: 'rgba(247, 245, 232, 0.86)',
        primary: '#0f7a43',
        primaryContrast: '#ffffff',
        secondary: '#d4a017',
        textMain: '#121d16',
        textMuted: '#48594e',
        borderSubtle: 'rgba(18, 29, 22, 0.14)',
        borderStrong: 'rgba(18, 29, 22, 0.85)',
        fontDisplay: "'Syne', system-ui, sans-serif",
        fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
        canvasRgbPrimary: [15, 122, 67],
        canvasRgbSecondary: [212, 160, 23]
      }
    },
    {
      src: 'assets/nord-stage-3.jpg',
      alt: 'Gilmar Almeida tocando Nord Stage 3 na CN Valparaíso juntamente com a cantora Anna Clara Rocha',
      tag: '09 / 09 · CN VALPARAÍSO · FT. ANNA CLARA ROCHA',
      title: 'CN Valparaíso com Anna Clara Rocha',
      desc: 'Ministração e execução nos teclados na CN Valparaíso juntamente com a cantora Anna Clara Rocha.',
      theme: {
        isDark: false,
        bgPage: '#f6f0ea',
        bgSurface: 'rgba(255, 252, 248, 0.86)',
        bgCard: 'rgba(255, 255, 255, 0.92)',
        bgNav: 'rgba(246, 240, 234, 0.86)',
        primary: '#d92626',
        primaryContrast: '#ffffff',
        secondary: '#c88a28',
        textMain: '#181412',
        textMuted: '#5b514a',
        borderSubtle: 'rgba(24, 20, 18, 0.14)',
        borderStrong: 'rgba(24, 20, 18, 0.85)',
        fontDisplay: "'Bricolage Grotesque', system-ui, sans-serif",
        fontBody: "'Figtree', system-ui, sans-serif",
        canvasRgbPrimary: [217, 38, 38],
        canvasRgbSecondary: [200, 138, 40]
      }
    }
  ];

  // Tema editorial padrão (usado fora da seção de fotos para leitura confortável)
  const DEFAULT_THEME = {
    isDark: false,
    bgPage: '#f4f7fb',
    bgSurface: 'rgba(255, 255, 255, 0.90)',
    bgCard: 'rgba(255, 255, 255, 0.96)',
    bgNav: 'rgba(244, 247, 251, 0.86)',
    primary: '#3888e8',
    primaryContrast: '#ffffff',
    secondary: '#111318',
    textMain: '#0e1014',
    textMuted: '#4b5262',
    borderSubtle: 'rgba(14, 16, 20, 0.14)',
    borderStrong: 'rgba(14, 16, 20, 0.88)',
    fontDisplay: "'Bricolage Grotesque', system-ui, sans-serif",
    fontBody: "'Figtree', system-ui, sans-serif",
    canvasRgbPrimary: [56, 136, 232],
    canvasRgbSecondary: [17, 19, 24]
  };

  // Controla se o visitante está próximo/vendo a seção de fotos (#sobre)
  let isNearPhotoSection = false;

  // Cores ativas interpoladas suavemente no canvas de fundo
  let currentPrimaryRgb = [...DEFAULT_THEME.canvasRgbPrimary];
  let targetPrimaryRgb = [...DEFAULT_THEME.canvasRgbPrimary];
  let currentSecondaryRgb = [...DEFAULT_THEME.canvasRgbSecondary];
  let targetSecondaryRgb = [...DEFAULT_THEME.canvasRgbSecondary];
  let isDarkTheme = DEFAULT_THEME.isDark;

  const ripples = [];

  function applyThemeObject(t, triggerRipple = false) {
    const root = document.documentElement;

    root.style.setProperty('--bg-page', t.bgPage);
    root.style.setProperty('--bg-surface', t.bgSurface);
    root.style.setProperty('--bg-card', t.bgCard);
    root.style.setProperty('--bg-nav', t.bgNav);
    root.style.setProperty('--accent-primary', t.primary);
    root.style.setProperty('--accent-primary-contrast', t.primaryContrast);
    root.style.setProperty('--accent-secondary', t.secondary);
    root.style.setProperty('--text-main', t.textMain);
    root.style.setProperty('--text-muted', t.textMuted);
    root.style.setProperty('--border-subtle', t.borderSubtle);
    root.style.setProperty('--border-strong', t.borderStrong);
    root.style.setProperty('--font-display', t.fontDisplay);
    root.style.setProperty('--font-body', t.fontBody);

    document.body.dataset.themeMode = t.isDark ? 'dark' : 'light';
    isDarkTheme = t.isDark;

    targetPrimaryRgb = [...t.canvasRgbPrimary];
    targetSecondaryRgb = [...t.canvasRgbSecondary];

    if (triggerRipple) {
      ripples.push({
        x: window.innerWidth * 0.65,
        y: window.innerHeight * 0.45,
        radius: 16,
        maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.75,
        alpha: 0.30,
        isSecondary: false
      });
    }
  }

  function applySlideTheme(slide, triggerRipple = true) {
    if (!isNearPhotoSection) {
      applyThemeObject(DEFAULT_THEME, false);
      return;
    }
    applyThemeObject(slide.theme, triggerRipple);
  }

  // =========================================================================
  // 1. RENDERIZAÇÃO E CONTROLE DO CARROSSEL FOTOGRÁFICO
  // =========================================================================
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselThumbs = document.getElementById('carouselThumbs');
  const slideTag = document.getElementById('slideTag');
  const slideTitle = document.getElementById('slideTitle');
  const slideDesc = document.getElementById('slideDesc');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const autoplayToggle = document.getElementById('autoplayToggle');
  const autoplayIcon = document.getElementById('autoplayIcon');
  const photoCarousel = document.getElementById('photoCarousel');

  let activeIndex = 0;
  let isAutoplaying = !reduceMotion;
  let autoplayTimer = null;

  if (carouselTrack && carouselThumbs) {
    SLIDES.forEach((slide, idx) => {
      // Slide principal
      const slideEl = document.createElement('div');
      slideEl.className = `carousel-slide${idx === 0 ? ' active' : ''}`;
      slideEl.setAttribute('aria-hidden', idx === 0 ? 'false' : 'true');

      const img = document.createElement('img');
      img.src = slide.src;
      img.alt = slide.alt;
      img.loading = idx === 0 ? 'eager' : 'lazy';
      slideEl.appendChild(img);
      carouselTrack.appendChild(slideEl);

      // Miniatura
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = `thumb-btn${idx === 0 ? ' active' : ''}`;
      thumbBtn.setAttribute('role', 'tab');
      thumbBtn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      thumbBtn.setAttribute('aria-label', `Ver foto ${idx + 1}: ${slide.title}`);

      const tImg = document.createElement('img');
      tImg.src = slide.src;
      tImg.alt = '';
      tImg.loading = 'lazy';
      thumbBtn.appendChild(tImg);

      thumbBtn.addEventListener('click', () => {
        goToSlide(idx, true);
        resetAutoplay();
      });
      carouselThumbs.appendChild(thumbBtn);
    });
  }

  function goToSlide(index, triggerRipple = true) {
    activeIndex = (index + SLIDES.length) % SLIDES.length;
    const currentSlide = SLIDES[activeIndex];

    const allSlides = document.querySelectorAll('.carousel-slide');
    const allThumbs = document.querySelectorAll('.thumb-btn');

    allSlides.forEach((s, i) => {
      const active = i === activeIndex;
      s.classList.toggle('active', active);
      s.setAttribute('aria-hidden', String(!active));
    });

    allThumbs.forEach((t, i) => {
      const active = i === activeIndex;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (slideTag) slideTag.textContent = currentSlide.tag;
    if (slideTitle) slideTitle.textContent = currentSlide.title;
    if (slideDesc) slideDesc.textContent = currentSlide.desc;

    applySlideTheme(currentSlide, triggerRipple);
  }

  // Aplica a paleta inicial sem ripple brusco
  applySlideTheme(SLIDES[0], false);

  if (prevSlideBtn) {
    prevSlideBtn.addEventListener('click', () => {
      goToSlide(activeIndex - 1, true);
      resetAutoplay();
    });
  }

  if (nextSlideBtn) {
    nextSlideBtn.addEventListener('click', () => {
      goToSlide(activeIndex + 1, true);
      resetAutoplay();
    });
  }

  // Suporte a swipe (arrastar dedo no mobile) no carrossel
  if (carouselTrack) {
    let touchStartX = 0;
    carouselTrack.addEventListener('pointerdown', (e) => {
      touchStartX = e.clientX;
    });
    carouselTrack.addEventListener('pointerup', (e) => {
      const diff = e.clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? activeIndex + 1 : activeIndex - 1, true);
        resetAutoplay();
      }
    });
  }

  function startAutoplay() {
    if (!isAutoplaying) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(activeIndex + 1, true);
    }, 5200);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    if (isAutoplaying) startAutoplay();
  }

  if (autoplayToggle) {
    autoplayToggle.addEventListener('click', () => {
      isAutoplaying = !isAutoplaying;
      autoplayToggle.setAttribute('aria-pressed', String(isAutoplaying));
      if (autoplayIcon) autoplayIcon.textContent = isAutoplaying ? '❚❚' : '▶';
      if (isAutoplaying) startAutoplay();
      else stopAutoplay();
    });
  }

  // Pausa suavemente enquanto o usuário passa o mouse sobre a foto para ler
  if (photoCarousel) {
    photoCarousel.addEventListener('mouseenter', stopAutoplay);
    photoCarousel.addEventListener('mouseleave', () => {
      if (isAutoplaying) startAutoplay();
    });
  }

  startAutoplay();

  // Observa a proximidade da seção de fotos (#sobre):
  // Quando entra na área de visualização, ativa a paleta e tipografia da foto atual;
  // Quando sai para o Hero ou para as seções técnicas/musicais abaixo, restaura o tema padrão.
  const sobreSection = document.getElementById('sobre');
  if (sobreSection && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasNear = isNearPhotoSection;
          isNearPhotoSection = entry.isIntersecting;
          if (isNearPhotoSection && !wasNear) {
            applySlideTheme(SLIDES[activeIndex], true);
          } else if (!isNearPhotoSection && wasNear) {
            applyThemeObject(DEFAULT_THEME, false);
          }
        });
      },
      {
        rootMargin: '-12% 0px -12% 0px',
        threshold: 0.15
      }
    );
    sectionObserver.observe(sobreSection);
  }

  // =========================================================================
  // 2. FUNDO INTERATIVO CAMALEÃO (Sincronizado com as Cores de Cada Foto)
  // =========================================================================
  const bgCanvas = document.getElementById('bgInteractiveCanvas');

  if (bgCanvas && !reduceMotion) {
    const bctx = bgCanvas.getContext('2d');
    let width = (bgCanvas.width = window.innerWidth);
    let height = (bgCanvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false };

    window.addEventListener('resize', () => {
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
      initNodes();
    });

    window.addEventListener('pointermove', (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    });

    window.addEventListener('pointerleave', () => {
      mouse.active = false;
    });

    window.addEventListener('pointerdown', (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.35,
        alpha: 0.28,
        isSecondary: false
      });
    });

    const GLYPHS = [
      { text: '♯', type: 'secondary' },
      { text: '♭', type: 'secondary' },
      { text: '♩', type: 'secondary' },
      { text: '♫', type: 'secondary' },
      { text: '440Hz', type: 'secondary' },
      { text: 'B3', type: 'secondary' },
      { text: '< />', type: 'primary' },
      { text: '{ }', type: 'primary' },
      { text: 'UX', type: 'primary' },
      { text: 'UI', type: 'primary' },
      { text: '01', type: 'primary' },
      { text: '⚡', type: 'secondary' }
    ];

    let nodes = [];
    function initNodes() {
      const count = Math.min(Math.floor((width * height) / 48000), 28);
      nodes = Array.from({ length: count }, (_, i) => {
        const g = GLYPHS[i % GLYPHS.length];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          text: g.text,
          type: g.type,
          phase: Math.random() * Math.PI * 2,
          size: g.text.length > 2 ? 11 : 15
        };
      });
    }
    initNodes();

    let time = 0;

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function animateBackground() {
      requestAnimationFrame(animateBackground);
      time += 0.014;

      // Transição suave das cores do canvas ao trocar a foto do carrossel
      for (let c = 0; c < 3; c++) {
        currentPrimaryRgb[c] = lerp(currentPrimaryRgb[c], targetPrimaryRgb[c], 0.06);
        currentSecondaryRgb[c] = lerp(currentSecondaryRgb[c], targetSecondaryRgb[c], 0.06);
      }

      const pRgb = `${Math.round(currentPrimaryRgb[0])}, ${Math.round(currentPrimaryRgb[1])}, ${Math.round(currentPrimaryRgb[2])}`;
      const sRgb = `${Math.round(currentSecondaryRgb[0])}, ${Math.round(currentSecondaryRgb[1])}, ${Math.round(currentSecondaryRgb[2])}`;

      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      bctx.clearRect(0, 0, width, height);

      // A. Grade Arquitetônica de Pontos Magnéticos
      const spacing = 46;
      const influenceRadius = 175;
      for (let gx = spacing / 2; gx < width; gx += spacing) {
        for (let gy = spacing / 2; gy < height; gy += spacing) {
          let drawX = gx;
          let drawY = gy;
          let dotRadius = 1.1;
          let dotAlpha = isDarkTheme ? 0.16 : 0.11;

          if (mouse.active) {
            const dx = mouse.x - gx;
            const dy = mouse.y - gy;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius) {
              const force = 1 - dist / influenceRadius;
              drawX += dx * force * 0.16;
              drawY += dy * force * 0.16;
              dotRadius += force * 1.8;
              dotAlpha += force * 0.34;
            }
          }

          bctx.fillStyle = `rgba(${pRgb}, ${dotAlpha})`;
          bctx.beginPath();
          bctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          bctx.fill();
        }
      }

      // B. Ondas Harmônicas no Fundo
      const scrollOffset = window.scrollY * 0.25;
      const waveCount = 4;
      for (let w = 0; w < waveCount; w++) {
        bctx.beginPath();
        const baseY = height * (0.28 + w * 0.16) - (scrollOffset % 140);
        const freq = 0.0028 + w * 0.0007;
        const amp = 16 + w * 6;
        const speed = time * (0.8 + w * 0.22);

        bctx.strokeStyle =
          w % 2 === 0
            ? `rgba(${pRgb}, ${isDarkTheme ? 0.13 : 0.075})`
            : `rgba(${sRgb}, ${isDarkTheme ? 0.12 : 0.065})`;
        bctx.lineWidth = 1.2;

        for (let x = 0; x <= width; x += 14) {
          let cursorPull = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = baseY - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              cursorPull = Math.sin((1 - dist / 220) * Math.PI) * (mouse.y - baseY) * 0.25;
            }
          }
          const y = baseY + Math.sin(x * freq + speed) * amp + cursorPull;
          if (x === 0) bctx.moveTo(x, y);
          else bctx.lineTo(x, y);
        }
        bctx.stroke();
      }

      // C. Ondas Expansivas (Ripples)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 4.2;
        r.alpha *= 0.965;

        bctx.strokeStyle = `rgba(${pRgb}, ${r.alpha})`;
        bctx.lineWidth = 1.5;
        bctx.beginPath();
        bctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        bctx.stroke();

        if (r.alpha < 0.008 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // D. Símbolos Temáticos Flutuantes
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';

      nodes.forEach((node, idx) => {
        node.x += node.vx;
        node.y += node.vy + Math.sin(time + node.phase) * 0.15;

        if (node.x < -30) node.x = width + 30;
        if (node.x > width + 30) node.x = -30;
        if (node.y < -30) node.y = height + 30;
        if (node.y > height + 30) node.y = -30;

        let alpha = isDarkTheme ? 0.24 : 0.17;

        if (mouse.active) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 0.1) {
            const push = 1 - dist / 160;
            node.x += (dx / dist) * push * 1.4;
            node.y += (dy / dist) * push * 1.4;
            alpha += push * 0.38;

            bctx.strokeStyle = `rgba(${pRgb}, ${push * 0.22})`;
            bctx.lineWidth = 0.9;
            bctx.beginPath();
            bctx.moveTo(mouse.x, mouse.y);
            bctx.lineTo(node.x, node.y);
            bctx.stroke();
          }
        }

        for (let j = idx + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const d = Math.hypot(node.x - other.x, node.y - other.y);
          if (d < 150) {
            bctx.strokeStyle = `rgba(${pRgb}, ${(1 - d / 150) * (isDarkTheme ? 0.12 : 0.06)})`;
            bctx.lineWidth = 0.7;
            bctx.beginPath();
            bctx.moveTo(node.x, node.y);
            bctx.lineTo(other.x, other.y);
            bctx.stroke();
          }
        }

        bctx.font = `600 ${node.size}px "JetBrains Mono", monospace`;
        bctx.fillStyle =
          node.type === 'secondary'
            ? `rgba(${sRgb}, ${alpha + 0.04})`
            : `rgba(${pRgb}, ${alpha})`;
        bctx.fillText(node.text, node.x, node.y);
      });
    }

    animateBackground();
  }

  // =========================================================================
  // 3. SCROLL REVEAL ELEGANTE
  // =========================================================================
  const reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // =========================================================================
  // 4. MENU MOBILE & PDF
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const btnPrint = document.getElementById('btnPrint');
  if (btnPrint) btnPrint.addEventListener('click', () => window.print());

  // =========================================================================
  // 5. SIMULADOR INTERATIVO DO PROJETO SENTINELA
  // =========================================================================
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = document.querySelectorAll('.tab-panel');

  function selectTab(btn) {
    if (!btn) return;
    tabButtons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    tabPanels.forEach((p) => {
      const on = p.id === `tab-${btn.dataset.tab}`;
      p.classList.toggle('active', on);
      p.hidden = !on;
    });
  }

  tabButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => selectTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = tabButtons[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length];
      next.focus();
      selectTab(next);
    });
  });

  const roleChips = document.querySelectorAll('.role-chip');
  const simEmailField = document.getElementById('simEmailField');
  const simLoginBtn = document.getElementById('simLoginBtn');

  roleChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      roleChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (simEmailField) simEmailField.textContent = chip.dataset.user;
    });
  });

  if (simLoginBtn) {
    simLoginBtn.addEventListener('click', () => {
      selectTab(document.getElementById('t-triagem'));
    });
  }

  const callTvBtns = document.querySelectorAll('.call-tv-btn');
  const tvPatientDisplay = document.getElementById('tvPatientDisplay');
  const tvRoomDisplay = document.getElementById('tvRoomDisplay');

  callTvBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (tvPatientDisplay) tvPatientDisplay.textContent = btn.dataset.patient;
      if (tvRoomDisplay) tvRoomDisplay.textContent = btn.dataset.room.toUpperCase();
      selectTab(document.getElementById('t-tv'));
    });
  });
});
