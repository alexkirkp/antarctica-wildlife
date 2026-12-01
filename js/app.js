/* ==========================================================================
   Antarctica Wildlife Field Guide — App Controller & Offline State
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_SPOTTED = 'antarctica_spotted_v1';
  const STORAGE_THEME = 'antarctica_sun_mode_v1';
  const STORAGE_REGION = 'antarctica_region_v1';
  const STORAGE_IOS_BANNER_DISMISSED = 'antarctica_ios_banner_dismissed_v1';
  const STORAGE_ANDROID_BANNER_DISMISSED = 'antarctica_android_banner_dismissed_v1';

  const REGIONS = {
    antarctica: {
      id: 'antarctica',
      title: 'Antarctica ID',
      docTitle: 'Antarctica Wildlife Field Guide',
      defaultCategory: 'penguins',
      freqContext: 'Ushuaia → Peninsula',
      freqAriaContext: 'from Ushuaia to Antarctic Peninsula',
      navIcons: { penguins: '🐧', birds: '🕊️', seals: '🦭', whales: '🐋' },
      navLabels: { penguins: 'Penguins', birds: 'Birds', seals: 'Seals', whales: 'Whales' },
      getCategories: () => window.ANTARCTICA_CATEGORIES,
      getSpecies: () => window.ANTARCTICA_SPECIES
    },
    ushuaia: {
      id: 'ushuaia',
      title: 'Ushuaia ID',
      docTitle: 'Ushuaia Wildlife Field Guide',
      defaultCategory: 'ushuaia-birds',
      freqContext: 'Ushuaia & Beagle Channel',
      freqAriaContext: 'in Ushuaia and the Beagle Channel',
      getCategories: () => window.USHUAIA_CATEGORIES,
      getSpecies: () => window.USHUAIA_SPECIES
    }
  };

  const initialRegion = localStorage.getItem(STORAGE_REGION) === 'ushuaia' ? 'ushuaia' : 'antarctica';

  const state = {
    region: initialRegion,
    category: REGIONS[initialRegion].defaultCategory,
    filter: 'all',
    selectedSpeciesId: null,
    spotted: loadSpotted(),
    sunMode: localStorage.getItem(STORAGE_THEME) === 'true'
  };

  // DOM References
  const backBtn = document.getElementById('back-btn');
  const brandHeader = document.getElementById('brand-header');
  const brandTitle = document.getElementById('brand-title');
  const spottedSummary = document.getElementById('spotted-summary');
  const offlinePill = document.getElementById('offline-pill');
  const offlinePillText = document.getElementById('offline-pill-text');
  const iosInstallBanner = document.getElementById('ios-install-banner');
  const iosBannerDismiss = document.getElementById('ios-banner-dismiss');
  const androidInstallBanner = document.getElementById('android-install-banner');
  const androidInstallBtn = document.getElementById('android-install-btn');
  const androidBannerDismiss = document.getElementById('android-banner-dismiss');
  const regionBtn = document.getElementById('region-btn');
  const regionIcon = document.getElementById('region-icon');
  const regionLabel = document.getElementById('region-label');
  const contrastBtn = document.getElementById('contrast-btn');
  const contrastIcon = document.getElementById('contrast-icon');
  const contrastLabel = document.getElementById('contrast-label');

  const listView = document.getElementById('list-view');
  const detailView = document.getElementById('detail-view');
  const filterChipsEl = document.getElementById('filter-chips');
  const speciesGridEl = document.getElementById('species-grid');
  const bottomNavEl = document.getElementById('bottom-nav');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  let listScrollY = 0;
  let pushedDetailState = false;

  const SUN_ICON_SVG =
    '<circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
    '<path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';
  const MOON_ICON_SVG =
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';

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
  function getActiveRegion() {
    return REGIONS[state.region] || REGIONS.antarctica;
  }

  function getActiveCategories() {
    return getActiveRegion().getCategories();
  }

  function getActiveSpecies() {
    return getActiveRegion().getSpecies();
  }

  function findRegionForSpecies(id) {
    if (window.USHUAIA_SPECIES && window.USHUAIA_SPECIES.some((s) => s.id === id)) return 'ushuaia';
    if (window.ANTARCTICA_SPECIES && window.ANTARCTICA_SPECIES.some((s) => s.id === id)) return 'antarctica';
    return null;
  }

  function findRegionForCategory(cat) {
    if (window.USHUAIA_CATEGORIES && window.USHUAIA_CATEGORIES[cat]) return 'ushuaia';
    if (window.ANTARCTICA_CATEGORIES && window.ANTARCTICA_CATEGORIES[cat]) return 'antarctica';
    return null;
  }

  const TRIP_FREQUENCY_META = {
    'very-common': { label: 'Very Common', level: 4, hint: 'Almost guaranteed on trips' },
    'common': { label: 'Common', level: 3, hint: 'Regularly seen on trips' },
    'uncommon': { label: 'Uncommon', level: 2, hint: 'Occasionally seen on trips' },
    'rare': { label: 'Rare', level: 1, hint: 'Rarely seen on trips' }
  };

  function renderFrequencyIndicator(freqKey, showContext = false) {
    const meta = TRIP_FREQUENCY_META[freqKey];
    if (!meta) return '';
    const region = getActiveRegion();
    const dots = Array.from({ length: 4 }, (_, i) =>
      `<span class="freq-dot ${i < meta.level ? 'filled' : ''}"></span>`
    ).join('');
    const text = showContext ? `${meta.label} · ${region.freqContext}` : meta.label;
    return `
      <span class="trip-freq-indicator freq-${escapeHtml(freqKey)}" title="${escapeHtml(`${meta.label} (${region.freqContext})`)}" aria-label="Sighting likelihood ${escapeHtml(region.freqAriaContext)}: ${escapeHtml(meta.label)}">
        <span class="freq-dots" aria-hidden="true">${dots}</span>
        <span class="freq-label">${escapeHtml(text)}</span>
      </span>
    `;
  }

  function findSpecies(id) {
    return (
      getActiveSpecies().find((s) => s.id === id) ||
      (window.ANTARCTICA_SPECIES && window.ANTARCTICA_SPECIES.find((s) => s.id === id)) ||
      (window.USHUAIA_SPECIES && window.USHUAIA_SPECIES.find((s) => s.id === id)) ||
      null
    );
  }

  function getCategorySpecies(cat) {
    return getActiveSpecies().filter((s) => s.category === cat);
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
    if (contrastIcon) {
      contrastIcon.innerHTML = state.sunMode ? MOON_ICON_SVG : SUN_ICON_SVG;
    }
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
  function renderBottomNav() {
    if (!bottomNavEl) return;
    const region = getActiveRegion();
    const categories = getActiveCategories();
    bottomNavEl.innerHTML = Object.keys(categories)
      .map((catKey) => {
        const cat = categories[catKey];
        const icon = cat.icon || (region.navIcons && region.navIcons[catKey]) || '🐾';
        const label = (region.navLabels && region.navLabels[catKey]) || cat.label;
        const isActive = state.category === catKey;
        return `
          <button class="nav-tab ${isActive ? 'active' : ''}" type="button" data-category="${catKey}"${isActive ? ' aria-current="page"' : ''}>
            <span class="nav-icon" aria-hidden="true">${icon}</span>
            <span class="nav-label">${escapeHtml(label)}</span>
            <span class="nav-count" data-count-for="${catKey}">0/0</span>
          </button>
        `;
      })
      .join('');
    updateCounts();
  }

  function applyRegionUI() {
    const region = getActiveRegion();
    const isUshuaia = state.region === 'ushuaia';
    if (brandTitle) brandTitle.textContent = region.title;
    document.title = region.docTitle;
    if (regionBtn) {
      regionBtn.classList.toggle('is-ushuaia', isUshuaia);
      regionBtn.setAttribute('aria-pressed', String(isUshuaia));
      regionBtn.setAttribute(
        'aria-label',
        isUshuaia ? 'Switch to Antarctica Wildlife guide' : 'Switch to Ushuaia Wildlife guide'
      );
    }
    if (regionIcon) regionIcon.textContent = isUshuaia ? '🧊' : '🏔️';
    if (regionLabel) regionLabel.textContent = isUshuaia ? 'Antarctica' : 'Ushuaia';
    renderBottomNav();
  }

  function updateCounts() {
    const speciesList = getActiveSpecies();
    const total = speciesList.length;
    const totalSpotted = speciesList.filter((s) => isSpotted(s.id)).length;
    spottedSummary.textContent = `${totalSpotted} of ${total} species spotted`;

    Object.keys(getActiveCategories()).forEach((cat) => {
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
    const catConfig = getActiveCategories()[state.category];
    if (!catConfig) return;
    filterChipsEl.innerHTML = catConfig.filters
      .map((f) => {
        const isActive = f.id === state.filter;
        const active = isActive ? 'active' : '';
        return `<button type="button" class="filter-chip ${active}" data-filter="${f.id}" aria-pressed="${isActive}">${escapeHtml(f.label)}</button>`;
      })
      .join('');
  }

  /* -------------------- Fluke SVG Illustrations -------------------- */
  function renderFlukeSvg(id) {
    const water = `
      <path d="M16 106 Q72 99 130 106 T244 106" fill="none" stroke="currentColor" stroke-width="2.2" opacity="0.35" stroke-linecap="round"/>
      <path d="M54 113 Q92 109 130 113 T206 113" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.2" stroke-linecap="round"/>`;

    const svgs = {
      'humpback-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Humpback Whale scalloped black-and-white tail fluke">
          <defs>
            <clipPath id="clip-fluke-humpback">
              <path d="M119 110 C119 95 117 85 107 79 C82 72 44 58 12 24 C20 22 25 27 31 28 C37 24 43 29 49 30 C57 25 63 32 71 32 C79 27 86 35 95 34 C104 30 111 38 119 37 C123 36 126 40 130 54 C134 40 137 36 141 37 C149 38 156 30 165 34 C174 35 181 27 189 32 C197 32 203 25 211 30 C217 29 223 24 229 28 C235 27 240 22 248 24 C216 58 178 72 153 79 C143 85 141 95 141 110 Z"/>
            </clipPath>
          </defs>
          <path d="M119 110 C119 95 117 85 107 79 C82 72 44 58 12 24 C20 22 25 27 31 28 C37 24 43 29 49 30 C57 25 63 32 71 32 C79 27 86 35 95 34 C104 30 111 38 119 37 C123 36 126 40 130 54 C134 40 137 36 141 37 C149 38 156 30 165 34 C174 35 181 27 189 32 C197 32 203 25 211 30 C217 29 223 24 229 28 C235 27 240 22 248 24 C216 58 178 72 153 79 C143 85 141 95 141 110 Z" fill="#172433" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-humpback)">
            <path d="M26 32 C54 34 86 38 117 44 L130 59 L143 44 C174 38 206 34 234 32 C206 58 174 70 148 79 C140 82 135 87 130 93 C125 87 120 82 112 79 C86 70 54 58 26 32 Z" fill="#EEF5FC" opacity="0.96"/>
            <path d="M58 43 C70 38 84 42 89 48 C81 53 67 52 58 43 Z" fill="#172433" opacity="0.82"/>
            <path d="M168 41 C182 37 196 42 203 50 C192 54 176 51 168 41 Z" fill="#172433" opacity="0.78"/>
            <path d="M98 54 C105 51 113 54 115 60 C108 63 100 60 98 54 Z" fill="#172433" opacity="0.72"/>
            <circle cx="152" cy="59" r="3.5" fill="#172433" opacity="0.68"/>
            <circle cx="76" cy="59" r="2.6" fill="#172433" opacity="0.6"/>
            <circle cx="188" cy="57" r="2.8" fill="#172433" opacity="0.58"/>
            <path d="M118 85 Q130 79 142 85 L143 112 L117 112 Z" fill="#172433"/>
            <path d="M130 62 L130 108" stroke="#FFFFFF" stroke-width="2" opacity="0.12" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'southern-right-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Southern Right Whale broad smooth jet-black tail fluke">
          <defs>
            <clipPath id="clip-fluke-right">
              <path d="M117 110 C117 93 115 82 104 75 C76 68 38 54 10 18 C46 25 86 32 122 39 L130 59 L138 39 C174 32 214 25 250 18 C222 54 184 68 156 75 C145 82 143 93 143 110 Z"/>
            </clipPath>
          </defs>
          <path d="M117 110 C117 93 115 82 104 75 C76 68 38 54 10 18 C46 25 86 32 122 39 L130 59 L138 39 C174 32 214 25 250 18 C222 54 184 68 156 75 C145 82 143 93 143 110 Z" fill="#0F1722" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-right)">
            <path d="M24 27 C58 38 92 48 122 58" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.11" stroke-linecap="round"/>
            <path d="M236 27 C202 38 168 48 138 58" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.11" stroke-linecap="round"/>
            <path d="M130 62 L130 108" stroke="#FFFFFF" stroke-width="3" opacity="0.1" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'blue-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Blue Whale wide mottled blue-grey triangular tail fluke">
          <defs>
            <clipPath id="clip-fluke-blue">
              <path d="M118 110 C119 95 116 84 105 78 C76 70 38 56 8 36 C10 33 14 33 20 33 C56 34 94 36 125 38 L130 46 L135 38 C166 36 204 34 240 33 C246 33 250 33 252 36 C222 56 184 70 155 78 C144 84 141 95 142 110 Z"/>
            </clipPath>
          </defs>
          <path d="M118 110 C119 95 116 84 105 78 C76 70 38 56 8 36 C10 33 14 33 20 33 C56 34 94 36 125 38 L130 46 L135 38 C166 36 204 34 240 33 C246 33 250 33 252 36 C222 56 184 70 155 78 C144 84 141 95 142 110 Z" fill="#466B88" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-blue)">
            <path d="M44 43 C58 39 76 43 82 51 C69 55 51 52 44 43 Z" fill="#9FC3DC" opacity="0.52"/>
            <path d="M178 41 C194 38 212 43 218 50 C205 55 186 51 178 41 Z" fill="#9FC3DC" opacity="0.5"/>
            <path d="M88 53 C99 49 112 52 116 59 C104 63 92 60 88 53 Z" fill="#C4DFEE" opacity="0.44"/>
            <path d="M142 50 C154 47 166 51 170 57 C159 61 146 58 142 50 Z" fill="#C4DFEE" opacity="0.42"/>
            <ellipse cx="127" cy="67" rx="13" ry="4.5" fill="#9FC3DC" opacity="0.38" transform="rotate(-6 127 67)"/>
            <circle cx="64" cy="57" r="4" fill="#BBD8EC" opacity="0.38"/>
            <circle cx="192" cy="57" r="3.5" fill="#BBD8EC" opacity="0.38"/>
            <path d="M130 50 L130 108" stroke="#FFFFFF" stroke-width="2.2" opacity="0.14" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'fin-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Fin Whale smooth triangular white-underside tail fluke">
          <defs>
            <clipPath id="clip-fluke-fin">
              <path d="M119 110 C120 95 117 84 106 78 C78 69 44 55 16 32 C52 35 90 38 125 40 L130 51 L135 40 C170 38 208 35 244 32 C216 55 182 69 154 78 C143 84 140 95 141 110 Z"/>
            </clipPath>
          </defs>
          <path d="M119 110 C120 95 117 84 106 78 C78 69 44 55 16 32 C52 35 90 38 125 40 L130 51 L135 40 C170 38 208 35 244 32 C216 55 182 69 154 78 C143 84 140 95 141 110 Z" fill="#28394A" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-fin)">
            <path d="M30 39 C64 41 96 43 124 45 L130 56 L136 45 C164 43 196 41 230 39 C204 57 174 68 148 76 C140 79 135 84 130 90 C125 84 120 79 112 76 C86 68 56 57 30 39 Z" fill="#EEF5FB" opacity="0.95"/>
            <path d="M130 58 L130 108" stroke="#28394A" stroke-width="2" opacity="0.16" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'antarctic-minke-whale': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Antarctic Minke Whale sleek pointed tail fluke">
          <defs>
            <clipPath id="clip-fluke-minke">
              <path d="M122 110 C122 96 120 86 111 80 C86 71 56 57 34 36 C64 43 96 47 126 48 L130 58 L134 48 C164 47 196 43 226 36 C204 57 174 71 149 80 C140 86 138 96 138 110 Z"/>
            </clipPath>
          </defs>
          <path d="M122 110 C122 96 120 86 111 80 C86 71 56 57 34 36 C64 43 96 47 126 48 L130 58 L134 48 C164 47 196 43 226 36 C204 57 174 71 149 80 C140 86 138 96 138 110 Z" fill="#2F4356" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-minke)">
            <path d="M48 45 C74 49 100 52 125 53 L130 62 L135 53 C160 52 186 49 212 45 C190 61 166 71 146 78 C139 81 134 85 130 90 C126 85 121 81 114 78 C94 71 70 61 48 45 Z" fill="#D8E6F2" opacity="0.9"/>
            <path d="M130 63 L130 108" stroke="#2F4356" stroke-width="1.8" opacity="0.16" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'orca': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Orca bright white underside tail fluke with thick black border">
          <defs>
            <clipPath id="clip-fluke-orca">
              <path d="M118 110 C118 94 116 83 105 76 C78 68 44 56 22 33 C25 29 31 28 38 30 C68 35 98 38 125 40 L130 57 L135 40 C162 38 192 35 222 30 C229 28 235 29 238 33 C216 56 182 68 155 76 C144 83 142 94 142 110 Z"/>
            </clipPath>
          </defs>
          <path d="M118 110 C118 94 116 83 105 76 C78 68 44 56 22 33 C25 29 31 28 38 30 C68 35 98 38 125 40 L130 57 L135 40 C162 38 192 35 222 30 C229 28 235 29 238 33 C216 56 182 68 155 76 C144 83 142 94 142 110 Z" fill="#0D1520" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-orca)">
            <path d="M36 39 C64 42 94 44 121 47 L130 63 L139 47 C166 44 196 42 224 39 C202 58 172 68 148 75 C139 78 134 86 130 96 C126 86 121 78 112 75 C88 68 58 58 36 39 Z" fill="#FFFFFF"/>
            <path d="M130 64 L130 108" stroke="#0D1520" stroke-width="2.2" opacity="0.12" stroke-linecap="round"/>
          </g>
          ${water}
        </svg>`,
      'hourglass-dolphin': `
        <svg viewBox="0 0 260 120" class="fluke-svg" role="img" aria-label="Hourglass Dolphin small dark curved tail fluke">
          <defs>
            <clipPath id="clip-fluke-hourglass">
              <path d="M124 110 C125 97 123 88 116 82 C96 74 72 62 54 46 C78 52 104 56 126 58 L130 67 L134 58 C156 56 182 52 206 46 C188 62 164 74 144 82 C137 88 135 97 136 110 Z"/>
            </clipPath>
          </defs>
          <path d="M124 110 C125 97 123 88 116 82 C96 74 72 62 54 46 C78 52 104 56 126 58 L130 67 L134 58 C156 56 182 52 206 46 C188 62 164 74 144 82 C137 88 135 97 136 110 Z" fill="#16212E" class="fluke-outline" stroke-width="2" stroke-linejoin="round"/>
          <g clip-path="url(#clip-fluke-hourglass)">
            <path d="M68 54 C88 61 108 66 124 71" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.13" stroke-linecap="round"/>
            <path d="M192 54 C172 61 152 66 136 71" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.13" stroke-linecap="round"/>
            <path d="M130 69 L130 108" stroke="#FFFFFF" stroke-width="2" opacity="0.14" stroke-linecap="round"/>
          </g>
          ${water}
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
          <button type="button" class="reset-filter-btn" id="reset-filter-btn">Show All ${escapeHtml(getActiveCategories()[state.category].label)}</button>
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
              <div class="card-freq-row">
                ${renderFrequencyIndicator(sp.tripFrequency)}
              </div>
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
          <img src="${sp.image}" alt="${escapeHtml(sp.name)}" decoding="async">
        </div>
        <div class="detail-header-content">
          <h2 class="detail-title">${escapeHtml(sp.name)}</h2>
          <div class="detail-meta-row">
            <span class="detail-scientific">${escapeHtml(sp.scientific)}</span>
            <span class="detail-status">${escapeHtml(sp.status)}</span>
            ${renderFrequencyIndicator(sp.tripFrequency, true)}
          </div>
          <button type="button" id="spot-toggle-btn" class="spot-action-btn ${spotted ? 'spotted' : ''}" aria-pressed="${spotted}">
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
          ${
            sp.bestMonths
              ? `
          <div class="stat-box stat-box-full">
            <span class="stat-label">Best Months</span>
            <span class="stat-value">${escapeHtml(sp.bestMonths)}</span>
          </div>`
              : ''
          }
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
  function setRegion(regionKey, pushHash = true) {
    if (!REGIONS[regionKey]) return;
    state.region = regionKey;
    try {
      localStorage.setItem(STORAGE_REGION, regionKey);
    } catch {
      // Ignore storage errors
    }
    state.category = REGIONS[regionKey].defaultCategory;
    state.filter = 'all';
    state.selectedSpeciesId = null;
    pushedDetailState = false;
    applyRegionUI();
    setCategory(state.category, pushHash);
  }

  function setCategory(cat, pushHash = true) {
    const catRegion = findRegionForCategory(cat);
    if (!catRegion) return;
    if (catRegion !== state.region) {
      state.region = catRegion;
      try {
        localStorage.setItem(STORAGE_REGION, catRegion);
      } catch {
        // Ignore storage errors
      }
      applyRegionUI();
    }

    state.category = cat;
    state.filter = 'all';
    state.selectedSpeciesId = null;

    if (bottomNavEl) {
      bottomNavEl.querySelectorAll('.nav-tab').forEach((tab) => {
        const isActive = tab.getAttribute('data-category') === cat;
        tab.classList.toggle('active', isActive);
        if (isActive) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
    }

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

    const spRegion = findRegionForSpecies(id);
    if (spRegion && spRegion !== state.region) {
      state.region = spRegion;
      try {
        localStorage.setItem(STORAGE_REGION, spRegion);
      } catch {
        // Ignore storage errors
      }
      applyRegionUI();
    }

    if (!state.selectedSpeciesId) {
      listScrollY = window.scrollY;
    }

    state.category = sp.category;
    state.selectedSpeciesId = id;

    if (bottomNavEl) {
      bottomNavEl.querySelectorAll('.nav-tab').forEach((tab) => {
        const isActive = tab.getAttribute('data-category') === sp.category;
        tab.classList.toggle('active', isActive);
        if (isActive) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
    }

    brandHeader.classList.add('hidden');
    backBtn.classList.remove('hidden');
    listView.classList.add('hidden');
    detailView.classList.remove('hidden');

    renderDetail(id);
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pushHash) {
      pushedDetailState = true;
      history.pushState({ speciesId: id }, '', `#species/${id}`);
    }
  }

  function exitDetailView(restoreScroll = true) {
    state.selectedSpeciesId = null;
    pushedDetailState = false;
    backBtn.classList.add('hidden');
    brandHeader.classList.remove('hidden');
    detailView.classList.add('hidden');
    listView.classList.remove('hidden');
    renderFilters();
    renderSpeciesGrid();
    if (restoreScroll) {
      window.scrollTo({ top: listScrollY, behavior: 'instant' });
    }
  }

  function closeDetail() {
    if (pushedDetailState) {
      history.back();
      return;
    }
    exitDetailView(true);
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
    if (state.selectedSpeciesId && (!hash || hash === state.category)) {
      exitDetailView(true);
      return;
    }
    if (findRegionForCategory(hash)) {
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
  if (bottomNavEl) {
    bottomNavEl.addEventListener('click', (e) => {
      const tab = e.target.closest('.nav-tab');
      if (!tab) return;
      setCategory(tab.getAttribute('data-category'));
    });
  }

  if (regionBtn) {
    regionBtn.addEventListener('click', () => {
      const nextRegion = state.region === 'antarctica' ? 'ushuaia' : 'antarctica';
      setRegion(nextRegion, true);
      showToast(
        nextRegion === 'ushuaia'
          ? 'Switched to Ushuaia Wildlife Guide'
          : 'Switched to Antarctica Wildlife Guide'
      );
    });
  }

  filterChipsEl.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    state.filter = chip.getAttribute('data-filter');
    renderFilters();
    renderSpeciesGrid();
    const activeChip = filterChipsEl.querySelector('.filter-chip.active');
    if (activeChip) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      activeChip.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', inline: 'nearest', block: 'nearest' });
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.selectedSpeciesId) {
      closeDetail();
    }
  });

  /* -------------------- Boot -------------------- */
  applyTheme();
  applyRegionUI();
  syncFromHash();
  registerServiceWorker();
})();
