const STORAGE_KEY = "ma2_pro_save_v2";

let gameState = {
  turn: 1,
  era: "modern",
  lang: "ar",
  mode: "single", // single | coop
  activePlayer: "p1", // p1 | p2
  gold: {
    p1: 1200,
    p2: 1200
  },
  selectedId: null,
  countries: [],
  logs: []
};

function cloneEraCountries(eraKey) {
  const eraObj = ERAS_DATA[eraKey] || ERAS_DATA.modern;
  return JSON.parse(JSON.stringify(eraObj.countries));
}

function addLog(msgAr, msgEn) {
  const entry = {
    ar: msgAr,
    en: msgEn || msgAr,
    turn: gameState.turn
  };
  gameState.logs.unshift(entry);
  if (gameState.logs.length > 50) gameState.logs.pop();
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.countries) && parsed.countries.length > 0) {
        gameState = Object.assign({}, gameState, parsed);
        return;
      }
    } catch (e) {
      console.warn("Save corrupted, starting fresh.");
    }
  }
  initNewGame("modern", "single", false);
}

function initNewGame(eraKey = "modern", mode = "single", keepLog = false) {
  gameState.turn = 1;
  gameState.era = ERAS_DATA[eraKey] ? eraKey : "modern";
  gameState.mode = mode;
  gameState.activePlayer = "p1";
  gameState.gold = { p1: 1200, p2: 1200 };
  gameState.selectedId = null;
  gameState.countries = cloneEraCountries(gameState.era);

  if (!keepLog) {
    gameState.logs = [];
    addLog(
      `بدأت جولة جديدة في (${ERAS_DATA[gameState.era].titleAr}). الحفظ التلقائي مفعل.`,
      `New game started in (${ERAS_DATA[gameState.era].titleEn}). Auto-save active.`
    );
  }
  saveProgress();
  renderAll();
}

function getCountryName(c) {
  return gameState.lang === "ar" ? c.nameAr : c.nameEn;
}

function getRestrictionText(c) {
  return gameState.lang === "ar" ? c.restrictionAr : c.restrictionEn;
}

function getPlayerArmy(owner) {
  return gameState.countries
    .filter((c) => c.owner === owner)
    .reduce((sum, c) => sum + c.army, 0);
}

function getPlayerPop(owner) {
  return gameState.countries
    .filter((c) => c.owner === owner)
    .reduce((sum, c) => sum + c.pop, 0);
}

function renderTopBar() {
  const p = gameState.activePlayer;
  document.getElementById("turn-val").textContent = gameState.turn;
  document.getElementById("gold-val").textContent = gameState.gold[p];
  document.getElementById("army-val").textContent = getPlayerArmy(p);
  document.getElementById("pop-val").textContent = getPlayerPop(p);

  document.getElementById("era-select").value = gameState.era;
  document.getElementById("lang-select").value = gameState.lang;
  document.getElementById("mode-select").value = gameState.mode;

  const badge = document.getElementById("active-player-badge");
  if (gameState.mode === "coop") {
    badge.style.display = "inline-block";
    if (p === "p1") {
      badge.className = "badge";
      badge.textContent =
        gameState.lang === "ar" ? "دور: اللاعب الأول (أخضر) 🟢" : "Turn: Player 1 (Green) 🟢";
    } else {
      badge.className = "badge p2";
      badge.textContent =
        gameState.lang === "ar" ? "دور: اللاعب الثاني (أزرق) 🔵" : "Turn: Player 2 (Blue) 🔵";
    }
  } else {
    badge.style.display = "none";
  }

  document.getElementById("next-turn-btn").textContent =
    gameState.lang === "ar" ? "إنهاء الدور ⏭️" : "Next Turn ⏭️";
  document.getElementById("reset-btn").textContent =
    gameState.lang === "ar" ? "🔄 بداية جديدة" : "🔄 New Game";
  document.getElementById("map-title").textContent =
    gameState.lang === "ar"
      ? ERAS_DATA[gameState.era].titleAr
      : ERAS_DATA[gameState.era].titleEn;

  const searchInput = document.getElementById("search-country");
  if (searchInput) {
    searchInput.placeholder =
      gameState.lang === "ar" ? "🔍 ابحث عن اسم الدولة..." : "🔍 Search country name...";
  }
}

function renderMap() {
  const mapEl = document.getElementById("world-map");
  const searchVal = (document.getElementById("search-country")?.value || "").trim().toLowerCase();
  const filterVal = document.getElementById("filter-owner")?.value || "all";
  const p = gameState.activePlayer;

  mapEl.innerHTML = "";

  const filtered = gameState.countries.filter((c) => {
    const matchesName =
      c.nameAr.toLowerCase().includes(searchVal) || c.nameEn.toLowerCase().includes(searchVal);
    if (!matchesName) return false;
    if (filterVal === "mine") return c.owner === p;
    if (filterVal === "enemy") return c.owner !== p;
    return true;
  });

  const countEl = document.getElementById("countries-count");
  if (countEl) {
    countEl.textContent =
      gameState.lang === "ar" ? `${filtered.length} دولة` : `${filtered.length} countries`;
  }

  if (filtered.length === 0) {
    mapEl.innerHTML = `<div class="info-box">${
      gameState.lang === "ar" ? "لا توجد دول مطابقة للبحث." : "No matching countries found."
    }</div>`;
    return;
  }

  filtered.forEach((c) => {
    const card = document.createElement("div");
    let ownerClass = "owner-ai";
    let statusText = gameState.lang === "ar" ? "🔴 ذكاء اصطناعي" : "🔴 AI Nation";

    if (c.owner === "p1") {
      ownerClass = "owner-p1";
      statusText = gameState.lang === "ar" ? "🟢 اللاعب الأول" : "🟢 Player 1";
    } else if (c.owner === "p2") {
      ownerClass = "owner-p2";
      statusText = gameState.lang === "ar" ? "🔵 اللاعب الثاني" : "🔵 Player 2";
    }

    const selectedClass = gameState.selectedId === c.id ? "selected" : "";
    card.className = `country-card ${ownerClass} ${selectedClass}`;
    card.onclick = () => {
      gameState.selectedId = c.id;
      saveProgress();
      renderAll();
    };

    card.innerHTML = `
      <h4>${getCountryName(c)}</h4>
      <p>${statusText}</p>
      <p>👥 ${c.pop}M | ⚔️ ${c.army}</p>
      <p>🏛️ ${c.provinces.length} ${gameState.lang === "ar" ? "مقاطعات" : "provinces"}</p>
    `;

    mapEl.appendChild(card);
  });
}

function renderPanel() {
  const nameEl = document.getElementById("country-name");
  const infoEl = document.getElementById("country-info");
  const actionsEl = document.getElementById("actions-area");
  actionsEl.innerHTML = "";

  const c = gameState.countries.find((item) => item.id === gameState.selectedId);
  if (!c) {
    nameEl.textContent = gameState.lang === "ar" ? "اختر دولة من الخريطة" : "Select a Country";
    infoEl.textContent =
      gameState.lang === "ar"
        ? "اضغط على أي دولة لعرض عدد السكان، قوة الجيش، المقاطعات، القيود، وتوقع المعركة."
        : "Click any country to inspect population, army, provinces, rules, and battle forecast.";
    return;
  }

  const p = gameState.activePlayer;
  const myArmy = getPlayerArmy(p);
  const prediction =
    myArmy > c.army * 1.15
      ? gameState.lang === "ar"
        ? "توقع مرتفع للنجاح 🟢"
        : "High chance of success 🟢"
      : myArmy >= c.army * 0.85
      ? gameState.lang === "ar"
        ? "معركة متقاربة — احذر 🟡"
        : "Close battle — caution 🟡"
      : gameState.lang === "ar"
      ? "خطر خسارة مرتفع 🔴"
      : "High risk of defeat 🔴";

  nameEl.textContent = getCountryName(c);
  infoEl.innerHTML = `
    <div><strong>${gameState.lang === "ar" ? "الدخل للدور:" : "Income/Turn:"}</strong> ${c.income}$</div>
    <div><strong>${gameState.lang === "ar" ? "السكان:" : "Population:"}</strong> ${c.pop}M</div>
    <div><strong>${gameState.lang === "ar" ? "الجيش:" : "Army:"}</strong> ${c.army}</div>
    <div><strong>${gameState.lang === "ar" ? "المقاطعات:" : "Provinces:"}</strong> ${c.provinces.join("، ")}</div>
    <div style="margin-top:6px;"><strong>${gameState.lang === "ar" ? "قيد الدولة:" : "Rule:"}</strong> ${getRestrictionText(c)}</div>
    <div style="margin-top:6px;"><strong>${gameState.lang === "ar" ? "توقع المواجهة:" : "Forecast:"}</strong> ${prediction}</div>
  `;

  if (c.owner === p) {
    const recruitBtn = document.createElement("button");
    recruitBtn.className = "btn-green";
    recruitBtn.textContent =
      gameState.lang === "ar" ? "تجنيد +12 جيش (220$)" : "Recruit +12 Army ($220)";
    recruitBtn.onclick = () => recruitArmy(c.id);

    const splitBtn = document.createElement("button");
    splitBtn.className = "btn-blue";
    splitBtn.textContent =
      gameState.lang === "ar" ? "تقسيم وإضافة مقاطعة (320$)" : "Split & Add Province ($320)";
    splitBtn.onclick = () => splitCountry(c.id);

    const devBtn = document.createElement("button");
    devBtn.className = "btn-yellow";
    devBtn.textContent =
      gameState.lang === "ar" ? "تنمية السكان +3M (180$)" : "Grow Population +3M ($180)";
    devBtn.onclick = () => growPopulation(c.id);

    actionsEl.appendChild(recruitBtn);
    actionsEl.appendChild(splitBtn);
    actionsEl.appendChild(devBtn);
  } else {
    const attackBtn = document.createElement("button");
    attackBtn.className = "btn-red";
    attackBtn.textContent =
      gameState.lang === "ar" ? "شن هجوم واحتلال ⚔️" : "Launch Attack ⚔️";
    attackBtn.onclick = () => attackCountry(c.id);
    actionsEl.appendChild(attackBtn);
  }
}

function renderLogs() {
  const logEl = document.getElementById("news-log");
  logEl.innerHTML = gameState.logs
    .map(
      (item) =>
        `<div class="news-item">[${gameState.lang === "ar" ? "دور" : "T"}${item.turn}] ${
          gameState.lang === "ar" ? item.ar : item.en
        }</div>`
    )
    .join("");
}

function renderAll() {
  document.documentElement.lang = gameState.lang;
  document.documentElement.dir = gameState.lang === "ar" ? "rtl" : "ltr";
  renderTopBar();
  renderMap();
  renderPanel();
  renderLogs();
}

function recruitArmy(countryId) {
  const p = gameState.activePlayer;
  if (gameState.gold[p] < 220) {
    alert(gameState.lang === "ar" ? "الخزينة لا تكفي!" : "Not enough gold!");
    return;
  }
  const c = gameState.countries.find((item) => item.id === countryId);
  gameState.gold[p] -= 220;
  c.army += 12;
  addLog(
    `تم تجنيد 12 وحدة في ${c.nameAr}.`,
    `Recruited +12 army in ${c.nameEn}.`
  );
  saveProgress();
  renderAll();
}

function splitCountry(countryId) {
  const p = gameState.activePlayer;
  if (gameState.gold[p] < 320) {
    alert(gameState.lang === "ar" ? "الخزينة لا تكفي!" : "Not enough gold!");
    return;
  }
  const c = gameState.countries.find((item) => item.id === countryId);
  const newProvIndex = c.provinces.length + 1;
  gameState.gold[p] -= 320;
  c.provinces.push(`مقاطعة ${newProvIndex}`);
  c.income += 75;
  addLog(
    `تم تقسيم ${c.nameAr} وإضافة مقاطعة جديدة (الدخل +75$).`,
    `Split ${c.nameEn} and added a new province (+$75 income).`
  );
  saveProgress();
  renderAll();
}

function growPopulation(countryId) {
  const p = gameState.activePlayer;
  if (gameState.gold[p] < 180) {
    alert(gameState.lang === "ar" ? "الخزينة لا تكفي!" : "Not enough gold!");
    return;
  }
  const c = gameState.countries.find((item) => item.id === countryId);
  gameState.gold[p] -= 180;
  c.pop += 3;
  c.income += 35;
  addLog(
    `نمو السكان في ${c.nameAr} بمقدار 3 مليون.`,
    `Population in ${c.nameEn} grew by 3M.`
  );
  saveProgress();
  renderAll();
}

function attackCountry(targetId) {
  const p = gameState.activePlayer;
  const target = gameState.countries.find((item) => item.id === targetId);
  const myArmy = getPlayerArmy(p);

  if (myArmy <= target.army) {
    const warnMsg =
      gameState.lang === "ar"
        ? `التوقع يشير إلى أن جيشك (${myArmy}) أقل من دفاعات ${target.nameAr} (${target.army}). هل تريد الهجوم؟`
        : `Forecast warns your army (${myArmy}) is weaker than ${target.nameEn} (${target.army}). Attack anyway?`;
    if (!confirm(warnMsg)) return;
  }

  const roll = Math.random() * 0.25 + 0.88;
  if (myArmy * roll >= target.army) {
    target.owner = p;
    target.army = Math.max(8, Math.floor(target.army * 0.45));
    target.provinces.push("إقليم جديد");
    addLog(
      `انتصار! تم ضم ${target.nameAr} وتقسيم إقليم جديد فيها.`,
      `Victory! Captured ${target.nameEn} and added a new province.`
    );
  } else {
    const myCountries = gameState.countries.filter((item) => item.owner === p);
    if (myCountries.length > 0) {
      myCountries[0].army = Math.max(5, myCountries[0].army - 14);
    }
    target.army += 4;
    addLog(
      `فشل الهجوم على ${target.nameAr} وتراجعت القوات مع خسائر.`,
      `Attack on ${target.nameEn} failed with army losses.`
    );
  }

  saveProgress();
  renderAll();
}

function runAITurn() {
  gameState.countries.forEach((c) => {
    if (c.owner === "ai") {
      const gain = c.id === "germany" ? 3 : 6;
      c.army += gain;

      if (c.army > 95 && Math.random() < 0.25) {
        const targets = gameState.countries.filter((t) => t.owner !== "ai");
        if (targets.length > 0) {
          const picked = targets[Math.floor(Math.random() * targets.length)];
          if (c.army > picked.army + 25) {
            picked.owner = "ai";
            picked.army = Math.max(10, Math.floor(c.army * 0.35));
            c.army = Math.floor(c.army * 0.75);
            addLog(
              `تحرك ذكي: ${c.nameAr} توسعت نحو ${picked.nameAr}.`,
              `AI move: ${c.nameEn} expanded into ${picked.nameEn}.`
            );
          }
        }
      }
    }
  });
}

function collectIncomeFor(owner) {
  const totalIncome = gameState.countries
    .filter((c) => c.owner === owner)
    .reduce((sum, c) => sum + c.income, 0);
  gameState.gold[owner] += totalIncome;
  return totalIncome;
}

function handleNextTurn() {
  if (gameState.mode === "coop") {
    if (gameState.activePlayer === "p1") {
      const inc1 = collectIncomeFor("p1");
      gameState.activePlayer = "p2";
      addLog(
        `اللاعب الأول حصل على ${inc1}$ — الآن دور اللاعب الثاني.`,
        `Player 1 earned $${inc1} — Player 2's turn now.`
      );
      saveProgress();
      renderAll();
      return;
    } else {
      const inc2 = collectIncomeFor("p2");
      gameState.activePlayer = "p1";
      gameState.turn += 1;
      runAITurn();
      addLog(
        `اللاعب الثاني حصل على ${inc2}$ — بدأ الدور ${gameState.turn}.`,
        `Player 2 earned $${inc2} — Turn ${gameState.turn} started.`
      );
      saveProgress();
      renderAll();
      return;
    }
  }

  const inc = collectIncomeFor("p1");
  gameState.turn += 1;
  runAITurn();
  addLog(
    `تم تحصيل ${inc}$ وبدء الدور ${gameState.turn} مع حفظ تلقائي.`,
    `Collected $${inc} and started Turn ${gameState.turn} (auto-saved).`
  );
  saveProgress();
  renderAll();
}

document.getElementById("next-turn-btn").addEventListener("click", handleNextTurn);

document.getElementById("reset-btn").addEventListener("click", () => {
  initNewGame(gameState.era, gameState.mode, false);
});

document.getElementById("era-select").addEventListener("change", (e) => {
  initNewGame(e.target.value, gameState.mode, false);
});

document.getElementById("mode-select").addEventListener("change", (e) => {
  initNewGame(gameState.era, e.target.value, false);
});

document.getElementById("lang-select").addEventListener("change", (e) => {
  gameState.lang = e.target.value;
  saveProgress();
  renderAll();
});

document.getElementById("search-country")?.addEventListener("input", renderMap);
document.getElementById("filter-owner")?.addEventListener("change", renderMap);

loadProgress();
renderAll();
