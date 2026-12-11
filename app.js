(() => {
  const data = window.GARGI_DATA;
  let currentLang = localStorage.getItem('gargi_lang') || 'de';

  const cursor = document.getElementById('customCursor');
  const finePointer =
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (finePointer && cursor) {
    document.body.classList.add('has-custom-cursor');
    let tx = -100, ty = -100, cx = -100, cy = -100;

    // 4-dot ball-animation trail
    const trail = Array.from({ length: 4 }, (_, i) => {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail';
      const size = Math.max(4, 9 - i * 1.6);
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.opacity = '0';
      document.body.appendChild(dot);
      return { el: dot, x: -100, y: -100, alpha: (0.45 - i * 0.09).toFixed(2) };
    });

    document.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const onDark = Boolean(e.target.closest('.gravity-hero'));
      cursor.classList.add('is-visible');
      cursor.classList.toggle('is-on-dark', onDark);
      trail.forEach((t) => {
        t.el.style.opacity = t.alpha;
        t.el.classList.toggle('is-on-dark', onDark);
      });
    });

    document.addEventListener('pointerleave', () => {
      cursor.classList.remove('is-visible');
      trail.forEach((t) => { t.el.style.opacity = '0'; });
    });

    document.addEventListener('pointerover', (e) => {
      cursor.classList.toggle('is-hover', Boolean(e.target.closest('a, button')));
    });

    function loop() {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;

      let prevX = cx;
      let prevY = cy;
      trail.forEach((t, idx) => {
        const ease = 0.24 - idx * 0.025;
        t.x += (prevX - t.x) * ease;
        t.y += (prevY - t.y) * ease;
        t.el.style.left = `${t.x}px`;
        t.el.style.top = `${t.y}px`;
        prevX = t.x;
        prevY = t.y;
      });

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // Möbius-style kinetic text convergence + replay
  const heroRoles = document.getElementById('heroRoles');
  const replayBtn = document.getElementById('replayMotionBtn');

  function triggerConvergence() {
    if (!heroRoles) return;
    heroRoles.classList.remove('is-animating');
    void heroRoles.offsetWidth;
    heroRoles.classList.add('is-animating');
  }
  triggerConvergence();
  if (replayBtn) replayBtn.addEventListener('click', triggerConvergence);

  // Subtle frosted topbar backdrop after scrolling
  const topbar = document.querySelector('.topbar');
  if (topbar) {
    const syncTopbar = () => topbar.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', syncTopbar, { passive: true });
    syncTopbar();
  }

  // Selected Work
  const workSection = document.getElementById('work');
  const workIndex = document.getElementById('workIndex');
  const filterBar = document.getElementById('filterBar');
  const spotlightMedia = document.getElementById('spotlightMedia');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightFrame = document.getElementById('spotlightFrame');
  const spotlightOpenBtn = document.getElementById('spotlightOpenBtn');

  const { projects, i18n, profile } = data;
  let activeFilter = 'All';
  let selectedId = projects[0].id;
  let frameTimer = null;
  let renderedSpotlightId = null;
  let scrollSync = null;
  let scrollPending = false;
  function queueScrollSync() {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => { scrollPending = false; if (scrollSync) scrollSync(); });
  }
  window.addEventListener('scroll', queueScrollSync, { passive: true });
  window.addEventListener('resize', queueScrollSync);

  const ambientTints = {
    'editorial-sales-publication': '#ECEEF2',
    'cube-fold-sales-brochure': '#E9EDF3',
    'shanghai-anniversary-identity': '#F0ECEF',
    'advertising-marketing-assets': '#EBEEF0',
    'zula-childrens-book': '#EFF0F3',
    'environmental-branding': '#EAEFF0'
  };

  function tTitle(p) { return currentLang === 'de' ? p.titleDe : p.title; }

  function getFiltered() {
    const base = activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.disciplines.includes(activeFilter));
    return base.slice(0, 4);
  }

  function setSpotlight(proj) {
    selectedId = proj.id;
    const list = getFiltered();
    const activeIdx = list.findIndex((p) => p.id === proj.id);

    if (workSection) {
      workSection.style.backgroundColor = ambientTints[proj.id] || '#F6F2EA';
    }

    if (workIndex) {
      workIndex.querySelectorAll('.work-row__btn').forEach((btn, idx) => {
        const isActive = btn.dataset.id === proj.id;
        const isNear = Math.abs(idx - activeIdx) === 1;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('is-near', !isActive && isNear);
      });
    }

    if (spotlightTitle) spotlightTitle.textContent = tTitle(proj);

    if (spotlightMedia && renderedSpotlightId !== proj.id) {
      renderedSpotlightId = proj.id;
      const frames = proj.images.slice(0, 3);
      spotlightMedia.innerHTML = frames.map((src, i) =>
        `<img src="${src}" alt="${tTitle(proj)} frame ${i + 1}" class="${i === 0 ? 'is-current' : ''}" />`
      ).join('');

      clearInterval(frameTimer);
      if (frames.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let idx = 0;
        frameTimer = setInterval(() => {
          const imgs = spotlightMedia.querySelectorAll('img');
          if (imgs.length <= 1) return;
          imgs[idx].classList.remove('is-current');
          idx = (idx + 1) % imgs.length;
          imgs[idx].classList.add('is-current');
        }, 3200);
      }
    }
  }

  function renderIndex() {
    if (!workIndex) return;
    const list = getFiltered();
    if (!list.some((p) => p.id === selectedId)) {
      selectedId = list[0]?.id;
    }

    workIndex.innerHTML = list.map((proj, i) => `
      <li class="work-row" data-row-id="${proj.id}">
        <button type="button" class="work-row__btn ${proj.id === selectedId ? 'is-active' : ''}" data-id="${proj.id}">
          <span class="work-row__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="work-row__name">${tTitle(proj)}</span>
        </button>
      </li>
    `).join('');

    workIndex.querySelectorAll('.work-row__btn').forEach((btn) => {
      const proj = projects.find((p) => p.id === btn.dataset.id);
      btn.addEventListener('focus', () => setSpotlight(proj));
      btn.addEventListener('click', () => {
        setSpotlight(proj);
        openCaseStudy(proj.id);
      });
    });

    // Pick exactly one row using stable row centers, independent of highlighting.
    scrollSync = () => {
      if (!window.matchMedia('(min-width: 901px)').matches) return;
      const rows = [...workIndex.querySelectorAll('.work-row')];
      const marker = window.innerHeight * 0.5;
      let nearest = null, distance = Infinity;
      rows.forEach(row => {
        const rect = row.getBoundingClientRect();
        const delta = Math.abs(rect.top + rect.height / 2 - marker);
        if (delta < distance) { distance = delta; nearest = row; }
      });
      const proj = nearest && projects.find(p => p.id === nearest.dataset.rowId);
      if (proj && proj.id !== selectedId) setSpotlight(proj);
    };
    queueScrollSync();

    const activeProj = list.find((p) => p.id === selectedId) || list[0];
    if (activeProj) setSpotlight(activeProj);
  }

  function openCaseStudy(projectId) {
    window.location.href = `./project.html?id=${encodeURIComponent(projectId)}`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('gargi_lang', lang);
    document.documentElement.lang = lang;
    const dict = i18n[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });

    const cvBtn = document.getElementById('introCvBtn');
    if (cvBtn) cvBtn.href = dict.introCvUrl;

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const active = btn.dataset.setLang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderIndex();
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang));
  });

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.work-filter');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterBar.querySelectorAll('.work-filter').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderIndex();
    });
  }

  if (spotlightFrame) spotlightFrame.addEventListener('click', () => openCaseStudy(selectedId));
  if (spotlightOpenBtn) spotlightOpenBtn.addEventListener('click', () => openCaseStudy(selectedId));

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        copyBtn.textContent = i18n[currentLang].copied;
        setTimeout(() => { copyBtn.textContent = i18n[currentLang].copyEmail; }, 2200);
      } catch {
        window.location.href = `mailto:${profile.email}`;
      }
    });
  }

  applyLanguage(currentLang);
})();
