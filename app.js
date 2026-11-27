/* ============================================================
   МОНОЛИТ — каталог памятников
   Данные, SVG-арт, фильтры, модалка, форма
   ============================================================ */

(() => {
  "use strict";

  /* ---------- Камень ---------- */

  const STONES = {
    gabbro: { label: "Габбро-диабаз", bg: "#E6E2DA", light: "#50564F", base: "#2B2E2C", deep: "#171918" },
    dym:    { label: "Дымовский гранит", bg: "#EAE5DC", light: "#9A968E", base: "#6C6A65", deep: "#4D4B47" },
    karel:  { label: "Карельский гранит", bg: "#EEE4DD", light: "#9C746C", base: "#6E4B44", deep: "#4E332E" },
    mans:   { label: "Мансуровский гранит", bg: "#EFE8DB", light: "#B9A88F", base: "#93816B", deep: "#6F604E" },
    amphi:  { label: "Гранатовый амфиболит", bg: "#E9E3E2", light: "#61575C", base: "#3B3538", deep: "#262124" },
    marble: { label: "Мрамор", bg: "#F1EDE5", light: "#EAE4D7", base: "#CFC7B8", deep: "#A89E8E" },
  };

  const CATEGORIES = [
    { key: "all", label: "Все модели" },
    { key: "single", label: "Одиночные" },
    { key: "double", label: "Двойные" },
    { key: "complex", label: "Комплексы" },
    { key: "shaped", label: "Фигурные" },
    { key: "author", label: "Авторские" },
  ];

  const MATERIALS = [
    { key: "all", label: "Любой" },
    { key: "gabbro", label: "Габбро-диабаз" },
    { key: "dym", label: "Дымовский" },
    { key: "karel", label: "Карельский" },
    { key: "mans", label: "Мансуровский" },
    { key: "amphi", label: "Амфиболит" },
    { key: "marble", label: "Мрамор" },
  ];

  const PRODUCTS = [
    {
      id: 1, name: "Тишина", category: "single", stone: "gabbro",
      size: "100×50×8 см", price: 68000, art: "rect", badge: "Хит", badgeType: "hit",
      desc: "Строгая вертикальная стела с мягкой фаской и скрытым креплением к основанию.",
    },
    {
      id: 2, name: "Арка", category: "single", stone: "dym",
      size: "110×60×8 см", price: 79500, art: "arch", badge: "Новинка", badgeType: "new", isNew: true,
      desc: "Арочная форма с плавным навершием — классика, которая выглядит современно.",
    },
    {
      id: 3, name: "Парус", category: "single", stone: "karel",
      size: "100×50×8 см", price: 62000, art: "slope",
      desc: "Асимметричный верх «парусом» и полированная лицевая плоскость.",
    },
    {
      id: 4, name: "Вертикаль 2", category: "double", stone: "gabbro",
      size: "120×100×8 см", price: 129000, art: "double",
      desc: "Две стелы разной высоты на общем основании — для супружеской пары.",
    },
    {
      id: 5, name: "Семья", category: "complex", stone: "mans",
      size: "320×180 см", price: 245000, art: "complex",
      desc: "Мемориальная композиция с центральной стелой, тумбами и местом под вазу.",
    },
    {
      id: 6, name: "Волна", category: "shaped", stone: "dym",
      size: "105×55×8 см", price: 74000, art: "wave",
      desc: "Волнообразное навершие и широкая база — мягкий, спокойный силуэт.",
    },
    {
      id: 7, name: "Крест", category: "single", stone: "gabbro",
      size: "140×70×10 см", price: 88000, art: "cross",
      desc: "Православный крест на массивном основании, ручная полировка.",
    },
    {
      id: 8, name: "Книга памяти", category: "shaped", stone: "marble",
      size: "110×70×8 см", price: 96000, art: "book",
      desc: "Форма раскрытой книги с глубокой гравировкой по желанию.",
    },
    {
      id: 9, name: "Свеча", category: "shaped", stone: "amphi",
      size: "120×45×8 см", price: 82000, art: "candle",
      desc: "Вытянутая стела с округлым верхом и тонкой линией фасада.",
    },
    {
      id: 10, name: "Горизонт", category: "single", stone: "karel",
      size: "70×140×8 см", price: 58000, art: "horizontal",
      desc: "Горизонтальная стела для широких участков и семейных захоронений.",
    },
    {
      id: 11, name: "Парный комплекс", category: "complex", stone: "mans",
      size: "360×200 см", price: 310000, art: "double",
      desc: "Двойная композиция с общим цветником и благоустройством участка.",
    },
    {
      id: 12, name: "Сердце", category: "shaped", stone: "mans",
      size: "100×90×8 см", price: 71000, art: "heart",
      desc: "Сердце из цельного камня — деликатный акцент на лицевой стороне.",
    },
    {
      id: 13, name: "Ангел", category: "author", stone: "marble",
      size: "150×80×10 см", price: 190000, art: "carved", badge: "Авторская работа",
      desc: "Авторская работа с резным силуэтом и индивидуальной гравировкой.",
    },
    {
      id: 14, name: "Минимал", category: "single", stone: "gabbro",
      size: "90×45×6 см", price: 54000, art: "minimal",
      desc: "Минималистичная плита без декора — только камень и надпись.",
    },
    {
      id: 15, name: "Резная арка", category: "author", stone: "karel",
      size: "115×60×10 см", price: 112000, art: "carved", badge: "Новинка", badgeType: "new", isNew: true,
      desc: "Резная арка с фигурными плечиками, выполняется по эскизу.",
    },
    {
      id: 16, name: "Классик", category: "single", stone: "mans",
      size: "105×55×9 см", price: 77000, art: "arch",
      desc: "Классическая арка с полукруглым навершием и спокойной геометрией.",
    },
    {
      id: 17, name: "Две стелы", category: "double", stone: "dym",
      size: "130×110×8 см", price: 149000, art: "double",
      desc: "Две вертикальные стелы для семейного захоронения.",
    },
    {
      id: 18, name: "Часовня", category: "complex", stone: "gabbro",
      size: "280×150 см", price: 420000, art: "complex", badge: "Под заказ",
      desc: "Комплекс с часовней, рассчитанный на семейный участок.",
    },
  ];

  /* ---------- SVG-силуэты ---------- */

  function monumentSVG(p, prefix) {
    const st = STONES[p.stone];
    const uid = `${prefix}${p.id}`;
    const fill = `url(#${uid})`;
    const stroke = "rgba(255,255,255,.18)";

    const plinth = (x, w, y = 396) => `
      <rect x="${x}" y="${y}" width="${w}" height="15" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${x - 8}" y="${y + 15}" width="${w + 16}" height="11" rx="3" fill="${st.deep}" opacity=".92"/>`;

    const highlight = `<path d="M150 160v180" stroke="rgba(255,255,255,.12)" stroke-width="2"/>`;
    let body = "";

    switch (p.art) {
      case "arch":
        body = `
          <path d="M132 396V214C132 166 164 140 200 140C236 140 268 166 268 214V396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <ellipse cx="200" cy="252" rx="27" ry="33" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1.5"/>
          ${plinth(110, 180)}`;
        break;
      case "wave":
        body = `
          <path d="M132 396V206C156 178 176 214 200 196C224 178 244 200 268 180V396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(110, 180)}`;
        break;
      case "slope":
        body = `
          <path d="M132 396V196Q200 176 268 222V396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(110, 180)}`;
        break;
      case "double":
        body = `
          <rect x="102" y="210" width="88" height="186" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="210" y="148" width="88" height="248" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(88, 224)}`;
        break;
      case "complex":
        body = `
          <path d="M158 380V240C158 198 178 176 200 176C222 176 242 198 242 240V380Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="112" y="338" width="44" height="42" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="244" y="338" width="44" height="42" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="104" y="380" width="192" height="12" rx="3" fill="${st.deep}"/>
          ${plinth(88, 224, 392)}`;
        break;
      case "cross":
        body = `
          <rect x="170" y="136" width="60" height="260" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="136" y="188" width="128" height="56" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(110, 180)}`;
        break;
      case "book":
        body = `
          <path d="M200 246C176 214 150 212 136 230V370C154 356 176 360 200 380C224 360 246 356 264 370V230C250 212 224 214 200 246Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M200 250V378" stroke="rgba(255,255,255,.15)" stroke-width="2" fill="none"/>
          ${plinth(112, 176)}`;
        break;
      case "candle":
        body = `
          <path d="M162 396V204C162 158 178 140 200 140C222 140 238 158 238 204V396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(118, 164)}`;
        break;
      case "horizontal":
        body = `
          <rect x="96" y="270" width="208" height="126" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(80, 240)}`;
        break;
      case "carved":
        body = `
          <path d="M120 396V256H148C148 218 168 198 200 198C232 198 252 218 252 256H280V396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(100, 200)}`;
        break;
      case "heart":
        body = `
          <path d="M200 396C166 364 136 334 136 298C136 270 158 250 182 254C192 256 198 262 200 270C202 262 208 256 218 254C242 250 264 270 264 298C264 334 234 364 200 396Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(122, 156, 396)}`;
        break;
      case "minimal":
        body = `
          <rect x="118" y="174" width="164" height="222" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${plinth(98, 204)}`;
        break;
      default:
        body = `
          <rect x="132" y="118" width="136" height="278" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          ${highlight}
          ${plinth(110, 180)}`;
    }

    return `
      <svg class="card__art" viewBox="0 0 400 500" role="img" aria-label="Силуэт памятника «${p.name}»" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${st.light}"/>
            <stop offset=".55" stop-color="${st.base}"/>
            <stop offset="1" stop-color="${st.deep}"/>
          </linearGradient>
          <radialGradient id="${uid}s" cx=".5" cy=".5" r=".5">
            <stop offset="0" stop-color="rgba(24,21,18,.26)"/>
            <stop offset="1" stop-color="rgba(24,21,18,0)"/>
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="436" rx="132" ry="17" fill="url(#${uid}s)"/>
        ${body}
      </svg>`;
  }

  /* ---------- Helpers ---------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmt = new Intl.NumberFormat("ru-RU");
  const catLabel = (key) => (CATEGORIES.find((c) => c.key === key) || {}).label || key;
  const stoneLabel = (key) => (STONES[key] || {}).label || key;

  const grid = $("#productGrid");
  const resultCount = $("#resultCount");
  const emptyState = $("#emptyState");
  const showMoreBtn = $("#showMoreBtn");
  const categoryChips = $("#categoryChips");
  const materialChips = $("#materialChips");
  const priceFilter = $("#priceFilter");
  const sortSelect = $("#sortSelect");
  const resetBtn = $("#resetBtn");
  const searchInput = $("#searchInput");
  const searchForm = $("#searchForm");

  const PAGE = 9;
  const STEP = 6;

  const state = {
    category: "all",
    material: "all",
    price: "all",
    sort: "popular",
    query: "",
    visible: PAGE,
  };

  /* ---------- Chips ---------- */

  function buildChips(container, items, key) {
    container.innerHTML = items
      .map(
        (item) =>
          `<button type="button" class="chip" data-key="${item.key}" aria-pressed="${item.key === "all"}">${item.label}</button>`
      )
      .join("");
    container.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      state[key] = chip.dataset.key;
      state.visible = PAGE;
      syncChips(container, state[key]);
      render();
    });
  }

  function syncChips(container, activeKey) {
    $$(".chip", container).forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.key === activeKey));
    });
  }

  buildChips(categoryChips, CATEGORIES, "category");
  buildChips(materialChips, MATERIALS, "material");

  /* ---------- Filtering ---------- */

  function priceMatch(product) {
    if (state.price === "all") return true;
    const [minRaw, maxRaw] = state.price.split("-");
    const min = Number(minRaw) || 0;
    const max = maxRaw ? Number(maxRaw) : Infinity;
    return product.price >= min && (max === Infinity || product.price <= max);
  }

  function queryMatch(product) {
    if (!state.query) return true;
    const haystack = [
      product.name,
      product.desc,
      stoneLabel(product.stone),
      catLabel(product.category),
      product.size,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(state.query);
  }

  function getList() {
    const list = PRODUCTS.filter(
      (p) =>
        (state.category === "all" || p.category === state.category) &&
        (state.material === "all" || p.stone === state.material) &&
        priceMatch(p) &&
        queryMatch(p)
    );

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "new") list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return list;
  }

  function resetVisibleIfNeeded() {
    state.visible = PAGE;
  }

  /* ---------- Render ---------- */

  function cardHTML(p) {
    const st = STONES[p.stone];
    const badge = p.badge
      ? `<span class="card__badge${p.badgeType ? " card__badge--" + p.badgeType : ""}">${p.badge}</span>`
      : "";
    return `
      <article class="card reveal" role="button" tabindex="0" data-id="${p.id}" aria-label="Подробнее: ${p.name}, ${stoneLabel(p.stone)}, от ${fmt.format(p.price)} рублей">
        <div class="card__media" style="--stone-bg:${st.bg}">
          ${badge}
          ${monumentSVG(p, "c")}
        </div>
        <div class="card__body">
          <p class="card__eyebrow">${catLabel(p.category)}</p>
          <h3 class="card__title">${p.name}</h3>
          <p class="card__meta">${stoneLabel(p.stone)} · ${p.size}</p>
          <div class="card__bottom">
            <p class="card__price"><span>от</span><strong>${fmt.format(p.price)} ₽</strong></p>
            <span class="card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </span>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const list = getList();
    const visible = list.slice(0, state.visible);

    grid.innerHTML = visible.map(cardHTML).join("");
    resultCount.textContent = list.length
      ? `Показано ${visible.length} из ${list.length}`
      : "Ничего не найдено";
    emptyState.hidden = list.length !== 0;
    showMoreBtn.hidden = visible.length >= list.length || list.length === 0;

    const isFiltered =
      state.category !== "all" ||
      state.material !== "all" ||
      state.price !== "all" ||
      Boolean(state.query);
    resetBtn.hidden = !isFiltered;

    observeReveals(grid);
  }

  /* ---------- Card actions ---------- */

  function openDialog(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    const dialog = $("#productDialog");
    const media = $("#dialogMedia");

    media.style.setProperty("--stone-bg", STONES[p.stone].bg);
    media.innerHTML = monumentSVG(p, "d");
    $("#dialogCategory").textContent = `${catLabel(p.category)} · ${stoneLabel(p.stone)}`;
    $("#dialogTitle").textContent = p.name;
    $("#dialogDesc").textContent = p.desc;
    $("#dialogPrice").innerHTML = `<small>от</small>${fmt.format(p.price)} ₽`;
    $("#dialogSpecs").innerHTML = `
      <div><dt>Материал</dt><dd>${stoneLabel(p.stone)}</dd></div>
      <div><dt>Размер</dt><dd>${p.size}</dd></div>
      <div><dt>Категория</dt><dd>${catLabel(p.category)}</dd></div>
      <div><dt>Срок изготовления</dt><dd>${p.category === "author" ? "3–6 недель" : "от 3 дней"}</dd></div>
      <div><dt>Гарантия</dt><dd>10 лет</dd></div>
      <div><dt>Установка</dt><dd>Рассчитывается по месту</dd></div>`;

    dialog.dataset.productId = String(p.id);
    dialog.showModal();
    $("#dialogClose").focus();
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (card) openDialog(Number(card.dataset.id));
  });

  grid.addEventListener("keydown", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDialog(Number(card.dataset.id));
    }
  });

  const dialog = $("#productDialog");
  $("#dialogClose").addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  $("#dialogCta").addEventListener("click", () => {
    const id = Number(dialog.dataset.productId);
    const p = PRODUCTS.find((item) => item.id === id);
    if (p) {
      $("#commentInput").value = `Интересует модель «${p.name}» (${stoneLabel(p.stone)}).`;
    }
    dialog.close();
    document.getElementById("lead").scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => $("#nameInput").focus({ preventScroll: true }), 450);
  });

  /* ---------- Controls ---------- */

  priceFilter.addEventListener("change", () => {
    state.price = priceFilter.value;
    resetVisibleIfNeeded();
    render();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    render();
  });

  resetBtn.addEventListener("click", () => {
    state.category = "all";
    state.material = "all";
    state.price = "all";
    state.sort = "popular";
    state.query = "";
    state.visible = PAGE;
    priceFilter.value = "all";
    sortSelect.value = "popular";
    searchInput.value = "";
    syncChips(categoryChips, "all");
    syncChips(materialChips, "all");
    render();
  });

  let searchTimer;
  searchInput.addEventListener("input", () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      state.query = searchInput.value.trim().toLowerCase();
      state.visible = PAGE;
      render();
    }, 120);
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = searchInput.value.trim().toLowerCase();
    state.visible = PAGE;
    render();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  showMoreBtn.addEventListener("click", () => {
    state.visible += STEP;
    render();
  });

  /* ---------- Nav category shortcuts ---------- */

  $$("[data-set-category]").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.setCategory;
      state.visible = PAGE;
      syncChips(categoryChips, state.category);
      render();
      closeNav();
    });
  });

  /* ---------- Header / mobile nav ---------- */

  const siteNav = $(".site-nav");
  const burger = $("#burgerBtn");
  const navBackdrop = $("#navBackdrop");

  function closeNav() {
    document.body.classList.remove("nav-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
  }

  function toggleNav() {
    const open = document.body.classList.toggle("nav-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  burger.addEventListener("click", toggleNav);
  navBackdrop.addEventListener("click", closeNav);
  $$(".main-nav a").forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener(
    "scroll",
    () => {
      siteNav.classList.toggle("is-scrolled", window.scrollY > 8);
    },
    { passive: true }
  );

  /* ---------- Form (demo) ---------- */

  const leadForm = $("#leadForm");
  const leadStatus = $("#leadStatus");

  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#nameInput").value.trim();
    const phone = $("#phoneInput").value.trim();
    const consent = leadForm.querySelector('[name="consent"]').checked;
    const digits = phone.replace(/\D/g, "");

    leadStatus.classList.remove("is-error");

    if (!name) {
      leadStatus.textContent = "Пожалуйста, укажите имя.";
      leadStatus.classList.add("is-error");
      $("#nameInput").focus();
      return;
    }
    if (digits.length < 10) {
      leadStatus.textContent = "Проверьте номер телефона — нужно не меньше 10 цифр.";
      leadStatus.classList.add("is-error");
      $("#phoneInput").focus();
      return;
    }
    if (!consent) {
      leadStatus.textContent = "Нужно согласие на обработку данных.";
      leadStatus.classList.add("is-error");
      return;
    }

    leadStatus.textContent = "Спасибо! Заявка отправлена — перезвоним в течение 15 минут.";
    leadForm.reset();
  });

  /* ---------- Reveal on scroll ---------- */

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }

  function observeReveals(root = document) {
    $$(".reveal:not(.in)", root).forEach((el) => {
      if (observer) observer.observe(el);
      else el.classList.add("in");
    });
  }

  $$(".tile, .steps__list li, .faq__list details").forEach((el) => el.classList.add("reveal"));

  /* ---------- Init ---------- */

  render();
  observeReveals();
})();
