(() => {
  // Gerador de imagem SVG inline para capas/fallback (garante que nunca haja imagem quebrada)
  function makeSvgDataUri(title, subtitle, colorA = "#1d4ed8", colorB = "#60a5fa") {
    const safeTitle = String(title).replace(/[&<>]/g, "");
    const safeSub = String(subtitle).replace(/[&<>]/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${colorA}"/>
            <stop offset="100%" stop-color="${colorB}"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#g)"/>
        <circle cx="420" cy="40" r="110" fill="rgba(255,255,255,0.12)"/>
        <circle cx="60" cy="270" r="90" fill="rgba(255,255,255,0.10)"/>
        <rect x="28" y="28" width="110" height="28" rx="14" fill="rgba(255,255,255,0.22)"/>
        <text x="83" y="47" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">${safeSub}</text>
        <text x="30" y="220" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="800" fill="#ffffff">${safeTitle.slice(0, 22)}</text>
        <text x="30" y="252" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="600" fill="rgba(255,255,255,0.85)">${safeTitle.slice(22, 52)}</text>
      </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  // Lista de consoles com URLs reais da Wikimedia Commons + fallback automático em SVG
  const CONSOLES = [
    {
      id: "psp",
      name: "PSP",
      fullName: "PlayStation Portable (PSP)",
      badge: "Portátil • Emulador PPSSPP",
      emulator: "PPSSPP",
      description: "O portátil icônico da Sony. Selecione arquivos .ISO ou .CSO na sua biblioteca e acione a abertura no PPSSPP pelo Android.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Psp-1000.jpg/640px-Psp-1000.jpg",
      fallback: makeSvgDataUri("PSP", "SONY PORTÁTIL", "#1e3a8a", "#3b82f6")
    },
    {
      id: "ps1",
      name: "PlayStation 1",
      fullName: "PlayStation 1 (PS1)",
      badge: "Mesa • Emulador DuckStation",
      emulator: "DuckStation",
      description: "A lenda dos 32 bits que revolucionou os jogos em 3D. Organize seus backups .CHD, .BIN ou .CUE por aqui.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/PSX-Console-wController.png/640px-PSX-Console-wController.png",
      fallback: makeSvgDataUri("PlayStation 1", "PS1 • 32-BIT", "#1d4ed8", "#60a5fa")
    },
    {
      id: "ps2",
      name: "PlayStation 2",
      fullName: "PlayStation 2 (PS2)",
      badge: "Mesa • Emulador NetherSX2",
      emulator: "NetherSX2 / AetherSX2",
      description: "O console mais vendido da história, com uma das bibliotecas mais marcantes já criadas.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/PS2-Versions.png/640px-PS2-Versions.png",
      fallback: makeSvgDataUri("PlayStation 2", "PS2 • DVD", "#1e40af", "#38bdf8")
    },
    {
      id: "ps3",
      name: "PlayStation 3",
      fullName: "PlayStation 3 (PS3)",
      badge: "Mesa • Emulador RPCS3",
      emulator: "RPCS3 (Desktop)",
      description: "Geração HD com arquitetura Cell e grandes clássicos modernos. Recomendado para uso em PC.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Sony-PlayStation-3-2001A-wController-L.jpg/640px-Sony-PlayStation-3-2001A-wController-L.jpg",
      fallback: makeSvgDataUri("PlayStation 3", "PS3 • HD", "#0f172a", "#2563eb")
    },
    {
      id: "ps4",
      name: "PlayStation 4",
      fullName: "PlayStation 4 (PS4)",
      badge: "Mesa • Catálogo de Referência",
      emulator: "Compatibilidade em evolução",
      description: "Catálogo para organização e favoritos da oitava geração da família PlayStation.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/PS4-Console-wDS4.jpg/640px-PS4-Console-wDS4.jpg",
      fallback: makeSvgDataUri("PlayStation 4", "PS4", "#1d4ed8", "#0ea5e9")
    },
    {
      id: "ps5",
      name: "PlayStation 5",
      fullName: "PlayStation 5 (PS5)",
      badge: "Mesa • Catálogo de Referência",
      emulator: "Uso nativo",
      description: "A nova geração da Sony com design futurista e foco em velocidade e imersão.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/PlayStation_5_and_DualSense_with_transparent_background.png/640px-PlayStation_5_and_DualSense_with_transparent_background.png",
      fallback: makeSvgDataUri("PlayStation 5", "PS5", "#2563eb", "#93c5fd")
    },
    {
      id: "n64",
      name: "Nintendo 64",
      fullName: "Nintendo 64 (N64)",
      badge: "Mesa • Emulador M64Plus FZ",
      emulator: "M64Plus FZ",
      description: "Marco dos jogos 3D em cartucho com multiplayer local inesquecível.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/N64-Console-Set.png/640px-N64-Console-Set.png",
      fallback: makeSvgDataUri("Nintendo 64", "N64 • 64-BIT", "#1e40af", "#60a5fa")
    },
    {
      id: "nds",
      name: "Nintendo DS",
      fullName: "Nintendo DS (NDS)",
      badge: "Portátil • Emulador MelonDS",
      emulator: "MelonDS",
      description: "Duas telas, criatividade portátil e uma biblioteca imensa de RPGs e plataformas.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Nintendo-DS-Fat-Blue.png/640px-Nintendo-DS-Fat-Blue.png",
      fallback: makeSvgDataUri("Nintendo DS", "NDS • DUAL", "#0284c7", "#38bdf8")
    }
  ];

  // Catálogo em destaque (apenas referência visual, sem ROMs)
  const FEATURED_GAMES = [
    { id: "feat-gow", title: "God of War: Ghost of Sparta", consoleId: "psp", consoleName: "PSP", colorA: "#1d4ed8", colorB: "#3b82f6" },
    { id: "feat-daxter", title: "Daxter", consoleId: "psp", consoleName: "PSP", colorA: "#2563eb", colorB: "#0ea5e9" },
    { id: "feat-mgs", title: "Metal Gear Solid", consoleId: "ps1", consoleName: "PlayStation 1", colorA: "#0f172a", colorB: "#2563eb" },
    { id: "feat-sotc", title: "Shadow of the Colossus", consoleId: "ps2", consoleName: "PlayStation 2", colorA: "#1e3a8a", colorB: "#60a5fa" },
    { id: "feat-tlou", title: "The Last of Us", consoleId: "ps3", consoleName: "PlayStation 3", colorA: "#1e40af", colorB: "#38bdf8" },
    { id: "feat-sm64", title: "Super Mario 64", consoleId: "n64", consoleName: "Nintendo 64", colorA: "#1d4ed8", colorB: "#60a5fa" },
    { id: "feat-mkds", title: "Mario Kart DS", consoleId: "nds", consoleName: "Nintendo DS", colorA: "#0284c7", colorB: "#3b82f6" },
    { id: "feat-astro", title: "Astro's Playroom", consoleId: "ps5", consoleName: "PlayStation 5", colorA: "#2563eb", colorB: "#93c5fd" }
  ].map(g => ({
    ...g,
    cover: makeSvgDataUri(g.title, g.consoleName, g.colorA, g.colorB),
    isFeatured: true
  }));

  // IndexedDB para biblioteca local
  const DB_NAME = "RetroZoneDB";
  const STORE_NAME = "library";

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAll() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(item) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbDelete(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbClear() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // Estado da aplicação
  let selectedConsoleId = "psp";
  let libraryFilter = "all";
  let libraryGames = [];
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("rz_favorites") || "[]");
  let recents = JSON.parse(localStorage.getItem("rz_recents") || "[]");
  let pspPackage = localStorage.getItem("rz_psp_pkg") || "org.ppsspp.ppsspp";

  // Elementos DOM
  const heroBadge = document.getElementById("heroBadge");
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroImage = document.getElementById("heroImage");
  const consoleGrid = document.getElementById("consoleGrid");
  const featuredGamesGrid = document.getElementById("featuredGamesGrid");
  const libraryGrid = document.getElementById("libraryGrid");
  const libraryFilters = document.getElementById("libraryFilters");
  const favoritesGrid = document.getElementById("favoritesGrid");
  const recentGrid = document.getElementById("recentGrid");
  const importConsole = document.getElementById("importConsole");
  const importFile = document.getElementById("importFile");
  const importCover = document.getElementById("importCover");
  const toastEl = document.getElementById("toast");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalPrimaryBtn = document.getElementById("modalPrimaryBtn");
  const modalSecondaryBtn = document.getElementById("modalSecondaryBtn");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function formatBytes(bytes) {
    if (!bytes) return "Local";
    const mb = bytes / (1024 * 1024);
    if (mb < 1) return `${(bytes / 1024).toFixed(0)} KB`;
    if (mb > 1024) return `${(mb / 1024).toFixed(2)} GB`;
    return `${mb.toFixed(1)} MB`;
  }

  function getConsole(id) {
    return CONSOLES.find(c => c.id === id) || CONSOLES[0];
  }

  // Navegação
  function switchSection(sectionId) {
    document.querySelectorAll(".view-section").forEach(s => s.classList.remove("active"));
    document.getElementById(`section-${sectionId}`)?.classList.add("active");
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.section === sectionId);
    });
    closeSidebar();
    if (sectionId === "biblioteca") renderLibrary();
    if (sectionId === "favoritos") renderFavorites();
    if (sectionId === "recentes") renderRecents();
  }

  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
  }
  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("open");
  });
  sidebarOverlay.addEventListener("click", closeSidebar);

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  // Banner principal
  function updateHero(consoleId) {
    selectedConsoleId = consoleId;
    const c = getConsole(consoleId);
    heroBadge.textContent = c.badge;
    heroTitle.textContent = c.fullName;
    heroDesc.textContent = c.description;
    heroImage.onerror = () => { heroImage.src = c.fallback; };
    heroImage.src = c.image;
    heroImage.alt = c.fullName;
    renderConsoles();
  }

  // Render consoles
  function renderConsoles() {
    consoleGrid.innerHTML = "";
    const filtered = CONSOLES.filter(c =>
      !searchQuery || c.fullName.toLowerCase().includes(searchQuery) || c.name.toLowerCase().includes(searchQuery)
    );
    filtered.forEach(c => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `console-card ${c.id === selectedConsoleId ? "active" : ""}`;
      card.innerHTML = `
        <div class="console-thumb">
          <img src="${c.image}" alt="${c.name}" loading="lazy" />
        </div>
        <h4>${c.name}</h4>
        <span>${c.emulator}</span>
      `;
      const img = card.querySelector("img");
      img.onerror = () => { img.src = c.fallback; };
      card.addEventListener("click", () => updateHero(c.id));
      consoleGrid.appendChild(card);
    });
  }

  // Favoritos & Recentes
  function toggleFavorite(gameId) {
    if (favorites.includes(gameId)) {
      favorites = favorites.filter(id => id !== gameId);
      showToast("Removido dos favoritos.");
    } else {
      favorites.push(gameId);
      showToast("Adicionado aos favoritos!");
    }
    localStorage.setItem("rz_favorites", JSON.stringify(favorites));
    renderFeatured();
    renderLibrary();
    renderFavorites();
    renderRecents();
  }

  function addRecent(gameId) {
    recents = [gameId, ...recents.filter(id => id !== gameId)].slice(0, 12);
    localStorage.setItem("rz_recents", JSON.stringify(recents));
  }

  // Abrir emulador (PPSSPP para PSP com total transparência)
  function openModal({ title, html, primaryLabel, onPrimary }) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    if (primaryLabel && onPrimary) {
      modalPrimaryBtn.hidden = false;
      modalPrimaryBtn.textContent = primaryLabel;
      modalPrimaryBtn.onclick = onPrimary;
    } else {
      modalPrimaryBtn.hidden = true;
    }
    modalOverlay.hidden = false;
  }

  function closeModal() {
    modalOverlay.hidden = true;
  }
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  modalSecondaryBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", e => {
    if (e.target === modalOverlay) closeModal();
  });

  function launchGame(game) {
    addRecent(game.id);
    const consoleObj = getConsole(game.consoleId);

    if (game.isFeatured) {
      openModal({
        title: game.title,
        html: `
          <p>Este item faz parte do catálogo de referência do <strong>${consoleObj.name}</strong>.</p>
          <p>O RetroZone não inclui arquivos ROM ou ISO. Para jogar, adicione seu próprio arquivo legal na aba <strong>Biblioteca</strong>.</p>
        `,
        primaryLabel: "Ir para Biblioteca",
        onPrimary: () => {
          closeModal();
          importConsole.value = game.consoleId;
          switchSection("biblioteca");
        }
      });
      return;
    }

    if (game.consoleId === "psp") {
      const intentUrl = `intent://#Intent;package=${pspPackage};action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;end`;
      openModal({
        title: "Iniciar no PPSSPP",
        html: `
          <p>Arquivo selecionado: <strong>${game.fileName || game.title}</strong> (${formatBytes(game.size)}).</p>
          <p style="margin-top:10px;"><strong>Aviso importante sobre o Android:</strong> navegadores não têm permissão para enviar arquivos locais diretamente ao PPSSPP sem um aplicativo nativo.</p>
          <ol>
            <li>Toque em <strong>Abrir PPSSPP</strong> abaixo.</li>
            <li>Dentro do PPSSPP, vá em <em>Jogos → Procurar</em>.</li>
            <li>Selecione a pasta onde está o arquivo <strong>${game.fileName || game.title}</strong>.</li>
          </ol>
          <p style="margin-top:10px;font-size:0.84rem;">Os controles reais durante a partida são os controles virtuais ou Bluetooth do próprio PPSSPP.</p>
        `,
        primaryLabel: "Abrir PPSSPP",
        onPrimary: () => {
          window.location.href = intentUrl;
          showToast("Tentando abrir o PPSSPP no Android...");
        }
      });
    } else {
      openModal({
        title: `Emulador recomendado: ${consoleObj.emulator}`,
        html: `
          <p>Arquivo selecionado: <strong>${game.fileName || game.title}</strong>.</p>
          <p style="margin-top:10px;">A abertura direta pelo navegador ainda não está disponível para ${consoleObj.name}. Abra o aplicativo <strong>${consoleObj.emulator}</strong> no seu aparelho e carregue o arquivo manualmente.</p>
        `
      });
    }
  }

  // Criar card de jogo
  function createGameCard(game) {
    const isFav = favorites.includes(game.id);
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-cover">
        <img src="${game.cover}" alt="${game.title}" loading="lazy" />
        <button class="fav-btn ${isFav ? "active" : ""}" title="${isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}" aria-label="Favoritar">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="game-body">
        <span class="game-console-tag">${game.consoleName}</span>
        <h4 class="game-title">${game.title}</h4>
        <span class="game-meta">${game.isFeatured ? "Referência" : `Local • ${formatBytes(game.size)}`}</span>
        <div class="game-actions">
          <button class="btn btn-primary play-btn">${game.isFeatured ? "Detalhes" : "Jogar"}</button>
          ${!game.isFeatured ? `<button class="btn btn-danger remove-btn" title="Remover">Remover</button>` : ""}
        </div>
      </div>
    `;

    card.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(game.id));
    card.querySelector(".play-btn").addEventListener("click", () => launchGame(game));
    const remBtn = card.querySelector(".remove-btn");
    if (remBtn) {
      remBtn.addEventListener("click", async () => {
        await dbDelete(game.id);
        libraryGames = libraryGames.filter(g => g.id !== game.id);
        favorites = favorites.filter(id => id !== game.id);
        recents = recents.filter(id => id !== game.id);
        localStorage.setItem("rz_favorites", JSON.stringify(favorites));
        localStorage.setItem("rz_recents", JSON.stringify(recents));
        renderLibrary();
        showToast("Jogo removido da biblioteca.");
      });
    }
    return card;
  }

  function renderFeatured() {
    featuredGamesGrid.innerHTML = "";
    const filtered = FEATURED_GAMES.filter(g =>
      !searchQuery || g.title.toLowerCase().includes(searchQuery) || g.consoleName.toLowerCase().includes(searchQuery)
    );
    if (!filtered.length) {
      featuredGamesGrid.innerHTML = `<div class="empty-state">Nenhum jogo encontrado para essa busca.</div>`;
      return;
    }
    filtered.forEach(g => featuredGamesGrid.appendChild(createGameCard(g)));
  }

  function renderLibraryFilters() {
    libraryFilters.innerHTML = "";
    const allChip = document.createElement("button");
    allChip.className = `chip ${libraryFilter === "all" ? "active" : ""}`;
    allChip.textContent = "Todos";
    allChip.onclick = () => { libraryFilter = "all"; renderLibrary(); };
    libraryFilters.appendChild(allChip);

    CONSOLES.forEach(c => {
      const chip = doc
