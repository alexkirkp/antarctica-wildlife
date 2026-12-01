/* ==========================================================================
   Antarctica Wildlife Field Guide — App Controller & Offline State
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_SPOTTED = 'antarctica_spotted_v1';
  const STORAGE_THEME = 'antarctica_sun_mode_v1';
  const STORAGE_IOS_BANNER_DISMISSED = 'antarctica_ios_banner_dismissed_v1';
  const STORAGE_ANDROID_BANNER_DISMISSED = 'antarctica_android_banner_dismissed_v1';

  const state = {
    category: 'penguins',
    filter: 'all',
    selectedSpeciesId: null,
    spotted: loadSpotted(),
    sunMode: localStorage.getItem(STORAGE_THEME) === 'true'
  };

  // DOM References
  const backBtn = document.getElementById('back-btn');
  const brandHeader = document.getElementById('brand-header');
  const spottedSummary = document.getElementById('spotted-summary');
  const offlinePill = document.getElementById('offline-pill');
  const offlinePillText = document.getElementById('offline-pill-text');
  const iosInstallBanner = document.getElementById('ios-install-banner');
  const iosBannerDismiss = document.getElementById('ios-banner-dismiss');
  const androidInstallBanner = document.getElementById('android-install-banner');
  const androidInstallBtn = document.getElementById('android-install-btn');
  const androidBannerDismiss = document.getElementById('android-banner-dismiss');
  const contrastBtn = document.getElementById('contrast-btn');
  const contrastLabel = document.getElementById('contrast-label');

  const listView = document.getElementById('list-view');
  const detailView = document.getElementById('detail-view');
  const filterChipsEl = document.getElementById('filter-chips');
  const speciesGridEl = document.getElementById('species-grid');
  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  /* -------------------- Storage Helpers -------------------- */
  function loadSpotted() {
    try {
      const raw = localStorage.getItem(STORAGE_SPOTTED);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveSpotted() {
    try {
      localStorage.setItem(STORAGE_SPOTTED, JSON.stringify(state.spotted));
    } catch {
      // Ignore storage quota errors
    }
  }

  function isSpotted(id) {
    return Boolean(state.spotted[id]);
  }

  function toggleSpotted(id) {
    const species = findSpecies(id);
    if (!species) return;

    if (state.spotted[id]) {
      delete state.spotted[id];
      showToast(`Removed ${species.name} from sightings`);
    } else {
      state.spotted[id] = new Date().toISOString();
      showToast(`Spotted: ${species.name}!`);
    }
    saveSpotted();
    updateCounts();

    if (state.selectedSpeciesId === id) {
      renderDetail(id);
    } else {
      renderSpeciesGrid();
    }
  }

  /* -------------------- Data Helpers -------------------- */
  function findSpecies(id) {
    return window.ANTARCTICA_SPECIES.find((s) => s.id === id) || null;
  }

  function getCategorySpecies(cat) {
    return window.ANTARCTICA_SPECIES.filter((s) => s.category === cat);
  }

  function getFilteredSpecies() {
    const list = getCategorySpecies(state.category);
    if (state.filter === 'all') return list;
    if (state.filter === 'spotted') return list.filter((s) => isSpotted(s.id));
    return list.filter((s) => s.tags.includes(state.filter));
  }

  /* -------------------- Theme (Sun Glare Mode) -------------------- */
  function applyTheme() {
    document.body.classList.toggle('sun-mode', state.sunMode);
    contrastBtn.setAttribute('aria-pressed', String(state.sunMode));
    contrastLabel.textContent = state.sunMode ? 'Dark Mode' : 'Sun Mode';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.sunMode ? '#FFFFFF' : '#09192D');
    }
  }

  /* -------------------- Toast -------------------- */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2600);
  }

  /* -------------------- Counts & Badges -------------------- */
  function updateCounts() {
    const total = window.ANTARCTICA_SPECIES.length;
    const totalSpotted = Object.keys(state.spotted).filter((id) => findSpecies(id)).length;
    spottedSummary.textContent = `${totalSpotted} of ${total} species spotted`;

    Object.keys(window.ANTARCTICA_CATEGORIES).forEach((cat) => {
      const catSpecies = getCategorySpecies(cat);
      const catSpotted = catSpecies.filter((s) => isSpotted(s.id)).length;
      const badge = document.querySelector(`[data-count-for="${cat}"]`);
      if (badge) {
        badge.textContent = `${catSpotted}/${catSpecies.length}`;
      }
    });
  }

  /* -------------------- Render Filters -------------------- */
  function renderFilters() {
    const catConfig = window.ANTARCTICA_CATEGORIES[state.category];
    filterChipsEl.innerHTML = catConfig.filters
      .map((f) => {
        const active = f.id === state.filter ? 'active' : '';
        return `<button type="button" class="filter-chip ${active}" data-filter="${f.id}">${escapeHtml(f.label)}</button>`;
      })
      .join('');
  }

  /* -------------------- Fluke SVG Illustrations -------------------- */
  function renderFlukeSvg(id) {
    const svgs = {
      'humpback-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Humpback Whale scalloped black-and-white tail fluke">
          <path d="M130 96 C122 86 112 72 104 62 C82 40 44 22 14 26 C26 42 36 58 46 66 L54 60 L62 69 L72 62 L81 71 L91 64 L100 72 L111 66 L122 76 L130 58 L138 76 L149 66 L160 72 L169 64 L179 71 L188 62 L198 69 L206 60 L214 66 C224 58 234 42 246 26 C216 22 178 40 156 62 C148 72 138 86 130 96 Z" fill="#1C2A3A" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M130 92 C123 82 115 71 107 62 C92 48 68 35 42 34 C50 45 57 54 64 60 L72 56 L81 64 L91 58 L100 66 L111 61 L122 70 L130 56 L138 70 L149 61 L160 66 L169 58 L179 64 L188 56 L196 60 C203 54 210 45 218 34 C192 35 168 48 153 62 C145 71 137 82 130 92 Z" fill="#F0F6FC" opacity="0.92"/>
          <circle cx="88" cy="52" r="5" fill="#1C2A3A" opacity="0.7"/>
          <circle cx="174" cy="50" r="6" fill="#1C2A3A" opacity="0.7"/>
          <circle cx="105" cy="60" r="3.5" fill="#1C2A3A" opacity="0.65"/>
          <path d="M123 96 L137 96 L134 114 L126 114 Z" fill="#1C2A3A" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'southern-right-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Southern Right Whale broad smooth jet-black tail fluke">
          <path d="M130 96 C120 84 110 70 100 58 C78 34 40 16 10 22 C24 44 46 66 74 74 C94 79 114 78 125 74 L130 56 L135 74 C146 78 166 79 186 74 C214 66 236 44 250 22 C220 16 182 34 160 58 C150 70 140 84 130 96 Z" fill="#101822" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M122 96 L138 96 L135 114 L125 114 Z" fill="#101822" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'blue-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Blue Whale wide mottled blue-grey triangular tail fluke">
          <path d="M130 94 C118 82 104 70 88 58 C62 40 34 30 8 34 C34 52 64 68 96 72 C110 74 122 73 128 71 L130 64 L132 71 C138 73 150 74 164 72 C196 68 226 52 252 34 C226 30 198 40 172 58 C156 70 142 82 130 94 Z" fill="#4A6E8A" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="78" cy="54" rx="14" ry="5" fill="#9EC2DC" opacity="0.55" transform="rotate(-14 78 54)"/>
          <ellipse cx="182" cy="54" rx="14" ry="5" fill="#9EC2DC" opacity="0.55" transform="rotate(14 182 54)"/>
          <ellipse cx="110" cy="64" rx="9" ry="3.5" fill="#9EC2DC" opacity="0.45"/>
          <ellipse cx="152" cy="63" rx="10" ry="3.5" fill="#9EC2DC" opacity="0.45"/>
          <path d="M122 94 L138 94 L135 114 L125 114 Z" fill="#4A6E8A" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'fin-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Fin Whale smooth triangular white-underside tail fluke">
          <path d="M130 94 C119 82 106 68 92 56 C68 38 40 28 18 34 C40 52 68 68 98 73 C112 75 123 73 128 70 L130 62 L132 70 C137 73 148 75 162 73 C192 68 220 52 242 34 C220 28 192 38 168 56 C154 68 141 82 130 94 Z" fill="#2A3B4C" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M130 89 C121 79 109 68 96 58 C76 44 54 37 36 39 C54 53 77 65 102 68 C113 69 123 68 128 65 L130 60 L132 65 C137 68 147 69 158 68 C183 65 206 53 224 39 C206 37 184 44 164 58 C151 68 139 79 130 89 Z" fill="#EDF4FA" opacity="0.95"/>
          <path d="M123 94 L137 94 L134 114 L126 114 Z" fill="#2A3B4C" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'antarctic-minke-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Antarctic Minke Whale sleek pointed tail fluke">
          <path d="M130 94 C121 82 110 68 96 56 C74 38 50 32 30 38 C50 54 74 68 102 72 C114 74 124 72 128 69 L130 61 L132 69 C136 72 146 74 158 72 C186 68 210 54 230 38 C210 32 186 38 164 56 C150 68 139 82 130 94 Z" fill="#32465A" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M130 88 C122 78 112 67 100 58 C82 45 64 41 48 43 C64 55 83 64 105 67 C115 68 124 67 128 64 L130 59 L132 64 C136 67 145 68 155 67 C177 64 196 55 212 43 C196 41 178 45 160 58 C148 67 138 78 130 88 Z" fill="#D5E3F0" opacity="0.9"/>
          <path d="M124 94 L136 94 L134 114 L126 114 Z" fill="#32465A" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'orca': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Orca bright white underside tail fluke with thick black border">
          <path d="M130 96 C120 84 108 68 94 54 C72 34 44 26 24 34 C38 54 62 72 94 76 C110 78 122 74 127 69 L130 56 L133 69 C138 74 150 78 166 76 C198 72 222 54 236 34 C216 26 188 34 166 54 C152 68 140 84 130 96 Z" fill="#0F1722" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M130 88 C122 78 112 66 100 56 C82 42 62 36 44 40 C56 54 74 66 98 68 C110 69 121 67 126 63 L130 54 L134 63 C139 67 150 69 162 68 C186 66 204 54 216 40 C198 36 178 42 160 56 C148 66 138 78 130 88 Z" fill="#FFFFFF"/>
          <path d="M123 96 L137 96 L134 114 L126 114 Z" fill="#0F1722" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`,
      'hourglass-dolphin': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Hourglass Dolphin small dark curved tail fluke">
          <path d="M130 92 C123 82 115 72 104 62 C88 48 70 46 54 54 C70 64 88 74 108 75 C118 76 125 74 128 71 L130 65 L132 71 C135 74 142 76 152 75 C172 74 190 64 206 54 C190 46 172 48 156 62 C145 72 137 82 130 92 Z" fill="#182330" stroke="#7CC8F8" stroke-width="2" stroke-linejoin="round"/>
          <path d="M125 92 L135 92 L133 112 L127 112 Z" fill="#182330" stroke="#7CC8F8" stroke-width="1.5"/>
          <path d="M18 108 Q70 100 130 108 T242 108" fill="none" stroke="currentColor" stroke-width="2" opacity="0.28" stroke-linecap="round"/>
        </svg>`
    };
    return svgs[id] || '';
  }

  /* -------------------- Render Species Grid -------------------- */
  function renderSpeciesGrid() {
    if (state.category === 'whales' && state.filter === 'fluke-chart') {
      renderFlukeChart();
      return;
    }

    const list = getFilteredSpecies();

    if (list.length === 0) {
      speciesGridEl.innerHTML = `
        <div class="empty-state">
          <p>No species match this filter yet.</p>
          <button type="button" class="reset-filter-btn" id="reset-filter-btn">Show All ${escapeHtml(window.ANTARCTICA_CATEGORIES[state.category].label)}</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.filter = 'all';
          renderFilters();
          renderSpeciesGrid();
        });
      }
      return;
    }

    speciesGridEl.innerHTML = list
      .map((sp) => {
        const spotted = isSpotted(sp.id);
        return `
          <button type="button" class="species-card ${spotted ? 'is-spotted' : ''}" data-species-id="${sp.id}" role="listitem">
            <div class="card-media">
              <img src="${sp.image}" alt="${escapeHtml(sp.name)}" loading="lazy" decoding="async">
              <div class="card-badge-row">
                <span class="status-pill">${escapeHtml(sp.status)}</span>
                ${spotted ? '<span class="spotted-badge">✓ Spotted</span>' : ''}
              </div>
            </div>
            <div class="card-body">
              <h2 class="card-title">${escapeHtml(sp.name)}</h2>
              <p class="card-scientific">${escapeHtml(sp.scientific)}</p>
              <p class="card-tagline">${escapeHtml(sp.tagline)}</p>
            </div>
          </button>
        `;
      })
      .join('');
  }

  /* -------------------- Render Whale Fluke ID Chart -------------------- */
  function renderFlukeChart() {
    const order = { high: 0, medium: 1, low: 2 };
    const whales = getCategorySpecies('whales')
      .filter((sp) => sp.flukeId)
      .sort((a, b) => order[a.flukeId.frequencyLevel] - order[b.flukeId.frequencyLevel]);

    const introBanner = `
      <div class="fluke-intro-banner">
        <h2 class="fluke-intro-title">🐋 Quick Tail Fluke ID Guide</h2>
        <p class="fluke-intro-text">Ordered from most likely to least likely to lift its tail before diving. Compare <strong>trailing edge</strong>, <strong>central notch</strong>, and <strong>underside color</strong> — tap any whale for full details.</p>
      </div>
    `;

    const cards = whales
      .map((sp) => {
        const spotted = isSpotted(sp.id);
        const f = sp.flukeId;
        return `
          <button type="button" class="species-card fluke-card ${spotted ? 'is-spotted' : ''}" data-species-id="${sp.id}" role="listitem">
            <div class="fluke-visual-box">
              <div class="fluke-badge-row">
                <span class="fluke-freq-pill freq-${f.frequencyLevel}">Flukes: ${escapeHtml(f.frequency)}</span>
                ${spotted ? '<span class="spotted-badge">✓ Spotted</span>' : ''}
              </div>
              ${renderFlukeSvg(sp.id)}
            </div>
            <div class="card-body">
              <h2 class="card-title">${escapeHtml(sp.name)}</h2>
              <p class="fluke-summary-line">${escapeHtml(f.summary)}</p>
              <div class="fluke-mini-specs">
                <span><strong>Edge:</strong> ${escapeHtml(f.edge)}</span>
                <span><strong>Underside:</strong> ${escapeHtml(f.underside)}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    speciesGridEl.innerHTML = introBanner + cards;
  }

  /* -------------------- Render Species Detail -------------------- */
  function renderDetail(id) {
    const sp = findSpecies(id);
    if (!sp) return;

    const spotted = isSpotted(sp.id);
    const spottedTime = spotted ? formatTimestamp(state.spotted[sp.id]) : '';

    // Prev / Next within same category
    const catList = getCategorySpecies(sp.category);
    const idx = catList.findIndex((item) => item.id === sp.id);
    const prevSpecies = catList[(idx - 1 + catList.length) % catList.length];
    const nextSpecies = catList[(idx + 1) % catList.length];

    const similarSpecies = (sp.similar || [])
      .map((simId) => findSpecies(simId))
      .filter(Boolean);

    detailView.innerHTML = `
      <div class="detail-hero">
        <div class="detail-image-wrap">
          <img src="${sp.image}" alt="${escapeHtml(sp.name)}">
        </div>
        <div class="detail-header-content">
          <h2 class="detail-title">${escapeHtml(sp.name)}</h2>
          <div class="detail-meta-row">
            <span class="detail-scientific">${escapeHtml(sp.scientific)}</span>
            <span class="detail-status">${escapeHtml(sp.status)}</span>
          </div>
          <button type="button" id="spot-toggle-btn" class="spot-action-btn ${spotted ? 'spotted' : ''}">
            ${spotted ? '✓ Spotted on Expedition' : '+ Mark as Spotted'}
          </button>
          ${spotted ? `<p class="spot-timestamp">Logged ${escapeHtml(spottedTime)}</p>` : ''}
        </div>
      </div>

      <section class="detail-card id-cues-card" aria-label="Quick identification cues">
        <h3 class="section-heading">🔎 Quick ID Cues</h3>
        <ul class="cue-list">
          ${sp.idCues
            .map(
              (cue, i) => `
              <li>
                <span class="cue-bullet" aria-hidden="true">${i + 1}</span>
                <span>${escapeHtml(cue)}</span>
              </li>`
            )
            .join('')}
        </ul>
      </section>

      ${
        sp.flukeId
          ? `
        <section class="detail-card fluke-detail-card" aria-label="Tail fluke identification">
          <div class="fluke-detail-header">
            <h3 class="section-heading">🐋 Tail Fluke ID</h3>
            <span class="fluke-freq-pill freq-${sp.flukeId.frequencyLevel}">Flukes: ${escapeHtml(sp.flukeId.frequency)}</span>
          </div>
          <div class="fluke-detail-illustration">
            ${renderFlukeSvg(sp.id)}
          </div>
          <div class="stats-grid fluke-specs-grid">
            <div class="stat-box">
              <span class="stat-label">Trailing Edge</span>
              <span class="stat-value">${escapeHtml(sp.flukeId.edge)}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Underside Color</span>
              <span class="stat-value">${escapeHtml(sp.flukeId.underside)}</span>
            </div>
          </div>
          <ul class="cue-list fluke-tips-list">
            ${sp.flukeId.tips
              .map(
                (tip, i) => `
                <li>
                  <span class="cue-bullet" aria-hidden="true">${i + 1}</span>
                  <span>${escapeHtml(tip)}</span>
                </li>`
              )
              .join('')}
          </ul>
        </section>
      `
          : ''
      }

      <section class="detail-card" aria-label="Key facts and stats">
        <h3 class="section-heading">📏 At a Glance</h3>
        <div class="stats-grid">
          <div class="stat-box">
            <span class="stat-label">Size</span>
            <span class="stat-value">${escapeHtml(sp.size)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">Weight</span>
            <span class="stat-value">${escapeHtml(sp.weight)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">Habitat</span>
            <span class="stat-value">${escapeHtml(sp.habitat)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">Best Spotted</span>
            <span class="stat-value">${escapeHtml(sp.bestSpotted)}</span>
          </div>
        </div>
      </section>

      <section class="detail-card" aria-label="Field description">
        <h3 class="section-heading">📖 Field Notes</h3>
        <p class="detail-description">${escapeHtml(sp.description)}</p>
      </section>

      <section class="detail-card" aria-label="Interesting facts">
        <h3 class="section-heading">✨ Interesting Facts</h3>
        <ul class="facts-list">
          ${sp.facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join('')}
        </ul>
      </section>

      ${
        similarSpecies.length > 0
          ? `
        <section class="detail-card" aria-label="Similar species">
          <h3 class="section-heading">👀 Compare With</h3>
          <div class="similar-grid">
            ${similarSpecies
              .map(
                (sim) => `
                <button type="button" class="similar-btn" data-jump-species="${sim.id}">
                  <img class="similar-thumb" src="${sim.image}" alt="" aria-hidden="true">
                  <span>${escapeHtml(sim.name)}</span>
                </button>`
              )
              .join('')}
          </div>
        </section>
      `
          : ''
      }

      <div class="detail-pager" aria-label="Browse category species">
        <button type="button" class="pager-btn prev" data-jump-species="${prevSpecies.id}">
          <span class="pager-dir">← Previous</span>
          <span class="pager-name">${escapeHtml(prevSpecies.name)}</span>
        </button>
        <button type="button" class="pager-btn next" data-jump-species="${nextSpecies.id}">
          <span class="pager-dir">Next →</span>
          <span class="pager-name">${escapeHtml(nextSpecies.name)}</span>
        </button>
      </div>
    `;

    // Bind detail events
    const spotBtn = document.getElementById('spot-toggle-btn');
    if (spotBtn) {
      spotBtn.addEventListener('click', () => toggleSpotted(sp.id));
    }

    detailView.querySelectorAll('[data-jump-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSpecies(btn.getAttribute('data-jump-species'));
      });
    });
  }

  /* -------------------- Navigation & Views -------------------- */
  function setCategory(cat, pushHash = true) {
    if (!window.ANTARCTICA_CATEGORIES[cat]) return;
    state.category = cat;
    state.filter = 'all';
    state.selectedSpeciesId = null;

    navTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-category') === cat;
      tab.classList.toggle('active', isActive);
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    backBtn.classList.add('hidden');
    brandHeader.classList.remove('hidden');
    detailView.classList.add('hidden');
    listView.classList.remove('hidden');

    renderFilters();
    renderSpeciesGrid();
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pushHash) {
      history.replaceState(null, '', `#${cat}`);
    }
  }

  function openSpecies(id, pushHash = true) {
    const sp = findSpecies(id);
    if (!sp) return;

    state.category = sp.category;
    state.selectedSpeciesId = id;

    navTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-category') === sp.category;
      tab.classList.toggle('active', isActive);
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    brandHeader.classList.add('hidden');
    backBtn.classList.remove('hidden');
    listView.classList.add('hidden');
    detailView.classList.remove('hidden');

    renderDetail(id);
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pushHash) {
      history.pushState({ speciesId: id }, '', `#species/${id}`);
    }
  }

  function closeDetail() {
    state.selectedSpeciesId = null;
    backBtn.classList.add('hidden');
    brandHeader.classList.remove('hidden');
    detailView.classList.add('hidden');
    listView.classList.remove('hidden');
    renderFilters();
    renderSpeciesGrid();
    history.replaceState(null, '', `#${state.category}`);
  }

  function syncFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash.startsWith('species/')) {
      const id = hash.slice('species/'.length);
      if (findSpecies(id)) {
        openSpecies(id, false);
        return;
      }
    }
    if (window.ANTARCTICA_CATEGORIES[hash]) {
      setCategory(hash, false);
      return;
    }
    setCategory(state.category, false);
  }

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTimestamp(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  }

  /* -------------------- Offline Service Worker -------------------- */
  let swRegistration = null;
  let cacheStatus = { cached: 0, total: 0, complete: false };
  let storagePersisted = false;
  let deferredInstallPrompt = null;
  let wakeLockSentinel = null;

  function isStandaloneMode() {
    return Boolean(window.navigator.standalone) || window.matchMedia('(display-mode: standalone)').matches;
  }

  function isIosSafariTab() {
    const ua = navigator.userAgent || '';
    const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return isIos && !isStandaloneMode();
  }

  async function requestPersistentStorage() {
    if (!navigator.storage) return;
    try {
      if (typeof navigator.storage.persisted === 'function') {
        storagePersisted = await navigator.storage.persisted();
      }
      if (!storagePersisted && typeof navigator.storage.persist === 'function') {
        storagePersisted = await navigator.storage.persist();
      }
    } catch {
      // Ignore storage persistence errors
    }
  }

  async function acquireWakeLock() {
    if (wakeLockSentinel || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
      });
    } catch {
      // Wake Lock may be denied by battery saver or browser policy
    }
  }

  function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    wakeLockSentinel.release().catch(() => {});
    wakeLockSentinel = null;
  }

  function updateOfflinePill({ state: pillState, text }) {
    offlinePill.classList.toggle('ready', pillState === 'ready');
    offlinePill.classList.toggle('warning', pillState === 'warning');
    offlinePillText.textContent = text;
  }

  function applyCacheStatus(status) {
    cacheStatus = status;
    releaseWakeLock();
    if (status.complete) {
      updateOfflinePill({ state: 'ready', text: 'Offline Ready' });
    } else if (status.total > 0) {
      updateOfflinePill({
        state: 'warning',
        text: navigator.onLine
          ? `Cached ${status.cached}/${status.total} — Tap`
          : `Partial (${status.cached}/${status.total})`
      });
    }
  }

  function sendVerifyAndRepair(repair) {
    const target =
      navigator.serviceWorker.controller ||
      (swRegistration && (swRegistration.active || swRegistration.waiting || swRegistration.installing));
    if (target) {
      target.postMessage({ type: 'VERIFY_AND_REPAIR_CACHE', repair: Boolean(repair) });
    }
  }

  function initIosInstallBanner() {
    if (!iosInstallBanner) return;
    const dismissed = localStorage.getItem(STORAGE_IOS_BANNER_DISMISSED) === 'true';
    if (isIosSafariTab() && !dismissed) {
      iosInstallBanner.classList.remove('hidden');
    }
    if (iosBannerDismiss) {
      iosBannerDismiss.addEventListener('click', () => {
        iosInstallBanner.classList.add('hidden');
        try {
          localStorage.setItem(STORAGE_IOS_BANNER_DISMISSED, 'true');
        } catch {
          // Ignore storage quota errors
        }
      });
    }
  }

  function initAndroidInstallBanner() {
    if (!androidInstallBanner) return;

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      const dismissed = localStorage.getItem(STORAGE_ANDROID_BANNER_DISMISSED) === 'true';
      if (!isStandaloneMode() && !dismissed) {
        androidInstallBanner.classList.remove('hidden');
      }
    });

    if (androidInstallBtn) {
      androidInstallBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice.catch(() => null);
        deferredInstallPrompt = null;
        if (choice && choice.outcome === 'accepted') {
          androidInstallBanner.classList.add('hidden');
        }
      });
    }

    if (androidBannerDismiss) {
      androidBannerDismiss.addEventListener('click', () => {
        androidInstallBanner.classList.add('hidden');
        try {
          localStorage.setItem(STORAGE_ANDROID_BANNER_DISMISSED, 'true');
        } catch {
          // Ignore storage quota errors
        }
      });
    }

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      androidInstallBanner.classList.add('hidden');
      // Chrome on Android auto-grants persistent storage once installed as a PWA
      requestPersistentStorage();
      sendVerifyAndRepair(navigator.onLine);
      showToast('App installed! Offline cache is now protected.');
    });
  }

  function registerServiceWorker() {
    requestPersistentStorage();
    initIosInstallBanner();
    initAndroidInstallBanner();

    if (!('serviceWorker' in navigator)) {
      updateOfflinePill({ state: 'warning', text: 'Local Mode' });
      return;
    }

    navigator.serviceWorker.addEventListener('message', (event) => {
      const data = event.data;
      if (!data) return;

      if (data.type === 'SW_CACHE_PROGRESS') {
        acquireWakeLock();
        updateOfflinePill({
          state: 'progress',
          text: `Caching ${data.cached}/${data.total}…`
        });
      } else if (data.type === 'SW_CACHE_STATUS') {
        applyCacheStatus(data);
      }
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      sendVerifyAndRepair(navigator.onLine);
    });

    navigator.serviceWorker
      .register('./sw.js', { scope: './', updateViaCache: 'none' })
      .then((reg) => {
        swRegistration = reg;
        return navigator.serviceWorker.ready;
      })
      .then((reg) => {
        swRegistration = reg;
        // Verify actual cache contents (catches cache eviction or interrupted installs)
        sendVerifyAndRepair(navigator.onLine);
      })
      .catch(() => {
        updateOfflinePill({ state: 'warning', text: 'Online Only' });
      });

    // If the user comes back online with an incomplete cache, auto-repair it
    window.addEventListener('online', () => {
      if (!cacheStatus.complete) {
        sendVerifyAndRepair(true);
      }
    });

    // Mobile browsers suspend backgrounded tabs/PWAs mid-download; resume automatically on foreground
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        sendVerifyAndRepair(!cacheStatus.complete && navigator.onLine);
      } else {
        releaseWakeLock();
      }
    });

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        sendVerifyAndRepair(!cacheStatus.complete && navigator.onLine);
      }
    });
  }

  offlinePill.addEventListener('click', () => {
    if (!('serviceWorker' in navigator)) {
      showToast('Offline caching is not supported in this browser.');
      return;
    }

    if (cacheStatus.complete) {
      if (isIosSafariTab()) {
        showToast(`All ${cacheStatus.total} files cached. Tip: Add to Home Screen & open once online so iOS keeps it offline.`);
      } else if (deferredInstallPrompt && !isStandaloneMode()) {
        showToast(`All ${cacheStatus.total} files cached. Tip: Tap Install App so Android keeps the cache protected.`);
      } else {
        const persistNote = storagePersisted ? ' (persistent storage active)' : '';
        showToast(`Verified: all ${cacheStatus.total} files cached for offline use${persistNote}.`);
      }
      sendVerifyAndRepair(false);
    } else if (navigator.onLine) {
      updateOfflinePill({ state: 'progress', text: 'Caching…' });
      showToast('Downloading missing files for offline use…');
      sendVerifyAndRepair(true);
    } else {
      showToast(`Offline with ${cacheStatus.cached}/${cacheStatus.total} files cached. Connect briefly to finish caching.`);
    }
  });

  /* -------------------- Event Listeners -------------------- */
  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCategory(tab.getAttribute('data-category'));
    });
  });

  filterChipsEl.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    state.filter = chip.getAttribute('data-filter');
    renderFilters();
    renderSpeciesGrid();
    const activeChip = filterChipsEl.querySelector('.filter-chip.active');
    if (activeChip) {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  });

  filterChipsEl.addEventListener(
    'wheel',
    (e) => {
      if (filterChipsEl.scrollWidth <= filterChipsEl.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        filterChipsEl.scrollLeft += e.deltaY;
      }
    },
    { passive: false }
  );

  speciesGridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.species-card');
    if (!card) return;
    openSpecies(card.getAttribute('data-species-id'));
  });

  backBtn.addEventListener('click', () => {
    closeDetail();
  });

  contrastBtn.addEventListener('click', () => {
    state.sunMode = !state.sunMode;
    localStorage.setItem(STORAGE_THEME, String(state.sunMode));
    applyTheme();
    showToast(state.sunMode ? 'Sun Glare High-Contrast Mode ON' : 'Polar Navy Dark Mode ON');
  });

  window.addEventListener('popstate', syncFromHash);

  /* -------------------- Boot -------------------- */
  applyTheme();
  updateCounts();
  syncFromHash();
  registerServiceWorker();
})();
