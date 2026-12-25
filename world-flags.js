(function () {
  const STORAGE_KEY = "wf_selected_country_code";

  const WORLD_COUNTRIES = [
    { code: "AF", flag: "🇦🇫", name: "Afganistāna" },
    { code: "AL", flag: "🇦🇱", name: "Albānija" },
    { code: "DZ", flag: "🇩🇿", name: "Alžīrija" },
    { code: "AD", flag: "🇦🇩", name: "Andora" },
    { code: "AO", flag: "🇦🇴", name: "Angola" },
    { code: "AG", flag: "🇦🇬", name: "Antigva un Barbuda" },
    { code: "AR", flag: "🇦🇷", name: "Argentīna" },
    { code: "AM", flag: "🇦🇲", name: "Armēnija" },
    { code: "AU", flag: "🇦🇺", name: "Austrālija" },
    { code: "AT", flag: "🇦🇹", name: "Austrija" },
    { code: "AZ", flag: "🇦🇿", name: "Azerbaidžāna" },
    { code: "BS", flag: "🇧🇸", name: "Bahamu salas" },
    { code: "BH", flag: "🇧🇭", name: "Bahreina" },
    { code: "BD", flag: "🇧🇩", name: "Bangladeša" },
    { code: "BB", flag: "🇧🇧", name: "Barbadosa" },
    { code: "BY", flag: "🇧🇾", name: "Baltkrievija" },
    { code: "BE", flag: "🇧🇪", name: "Beļģija" },
    { code: "BZ", flag: "🇧🇿", name: "Beliza" },
    { code: "BJ", flag: "🇧🇯", name: "Benina" },
    { code: "BT", flag: "🇧🇹", name: "Butāna" },
    { code: "BO", flag: "🇧🇴", name: "Bolīvija" },
    { code: "BA", flag: "🇧🇦", name: "Bosnija un Hercegovina" },
    { code: "BW", flag: "🇧🇼", name: "Botsvāna" },
    { code: "BR", flag: "🇧🇷", name: "Brazīlija" },
    { code: "BN", flag: "🇧🇳", name: "Bruneja" },
    { code: "BG", flag: "🇧🇬", name: "Bulgārija" },
    { code: "BF", flag: "🇧🇫", name: "Burkinafaso" },
    { code: "BI", flag: "🇧🇮", name: "Burundi" },
    { code: "CV", flag: "🇨🇻", name: "Kaboverde" },
    { code: "KH", flag: "🇰🇭", name: "Kambodža" },
    { code: "CM", flag: "🇨🇲", name: "Kamerūna" },
    { code: "CA", flag: "🇨🇦", name: "Kanāda" },
    { code: "CF", flag: "🇨🇫", name: "Centrālāfrikas Republika" },
    { code: "TD", flag: "🇹🇩", name: "Čada" },
    { code: "CL", flag: "🇨🇱", name: "Čīle" },
    { code: "CN", flag: "🇨🇳", name: "Ķīna" },
    { code: "CO", flag: "🇨🇴", name: "Kolumbija" },
    { code: "KM", flag: "🇰🇲", name: "Komoru salas" },
    { code: "CG", flag: "🇨🇬", name: "Kongo Republika" },
    { code: "CD", flag: "🇨🇩", name: "Kongo Demokrātiskā Republika" },
    { code: "CR", flag: "🇨🇷", name: "Kostarika" },
    { code: "CI", flag: "🇨🇮", name: "Kotdivuāra" },
    { code: "HR", flag: "🇭🇷", name: "Horvātija" },
    { code: "CU", flag: "🇨🇺", name: "Kuba" },
    { code: "CY", flag: "🇨🇾", name: "Kipra" },
    { code: "CZ", flag: "🇨🇿", name: "Čehija" },
    { code: "DK", flag: "🇩🇰", name: "Dānija" },
    { code: "DJ", flag: "🇩🇯", name: "Džibutija" },
    { code: "DM", flag: "🇩🇲", name: "Dominika" },
    { code: "DO", flag: "🇩🇴", name: "Dominikānas Republika" },
    { code: "EC", flag: "🇪🇨", name: "Ekvadora" },
    { code: "EG", flag: "🇪🇬", name: "Ēģipte" },
    { code: "SV", flag: "🇸🇻", name: "Salvadora" },
    { code: "GQ", flag: "🇬🇶", name: "Ekvatoriālā Gvineja" },
    { code: "ER", flag: "🇪🇷", name: "Eritreja" },
    { code: "EE", flag: "🇪🇪", name: "Igaunija" },
    { code: "SZ", flag: "🇸🇿", name: "Esvatini" },
    { code: "ET", flag: "🇪🇹", name: "Etiopija" },
    { code: "FJ", flag: "🇫🇯", name: "Fidži" },
    { code: "FI", flag: "🇫🇮", name: "Somija" },
    { code: "FR", flag: "🇫🇷", name: "Francija" },
    { code: "GA", flag: "🇬🇦", name: "Gabona" },
    { code: "GM", flag: "🇬🇲", name: "Gambija" },
    { code: "GE", flag: "🇬🇪", name: "Gruzija" },
    { code: "DE", flag: "🇩🇪", name: "Vācija" },
    { code: "GH", flag: "🇬🇭", name: "Gana" },
    { code: "GR", flag: "🇬🇷", name: "Grieķija" },
    { code: "GD", flag: "🇬🇩", name: "Grenāda" },
    { code: "GT", flag: "🇬🇹", name: "Gvatemala" },
    { code: "GN", flag: "🇬🇳", name: "Gvineja" },
    { code: "GW", flag: "🇬🇼", name: "Gvineja-Bisava" },
    { code: "GY", flag: "🇬🇾", name: "Gajāna" },
    { code: "HT", flag: "🇭🇹", name: "Haiti" },
    { code: "HN", flag: "🇭🇳", name: "Hondurasa" },
    { code: "HU", flag: "🇭🇺", name: "Ungārija" },
    { code: "IS", flag: "🇮🇸", name: "Islande" },
    { code: "IN", flag: "🇮🇳", name: "Indija" },
    { code: "ID", flag: "🇮🇩", name: "Indonēzija" },
    { code: "IR", flag: "🇮🇷", name: "Irāna" },
    { code: "IQ", flag: "🇮🇶", name: "Irāka" },
    { code: "IE", flag: "🇮🇪", name: "Īrija" },
    { code: "IL", flag: "🇮🇱", name: "Izraēla" },
    { code: "IT", flag: "🇮🇹", name: "Itālija" },
    { code: "JM", flag: "🇯🇲", name: "Jamaika" },
    { code: "JP", flag: "🇯🇵", name: "Japāna" },
    { code: "JO", flag: "🇯🇴", name: "Jordānija" },
    { code: "KZ", flag: "🇰🇿", name: "Kazahstāna" },
    { code: "KE", flag: "🇰🇪", name: "Kenija" },
    { code: "KI", flag: "🇰🇮", name: "Kiribati" },
    { code: "KP", flag: "🇰🇵", name: "Ziemeļkoreja" },
    { code: "KR", flag: "🇰🇷", name: "Dienvidkoreja" },
    { code: "KW", flag: "🇰🇼", name: "Kuveita" },
    { code: "KG", flag: "🇰🇬", name: "Kirgizstāna" },
    { code: "LA", flag: "🇱🇦", name: "Laosa" },
    { code: "LV", flag: "🇱🇻", name: "Latvija" },
    { code: "LB", flag: "🇱🇧", name: "Libāna" },
    { code: "LS", flag: "🇱🇸", name: "Lesoto" },
    { code: "LR", flag: "🇱🇷", name: "Libērija" },
    { code: "LY", flag: "🇱🇾", name: "Lībija" },
    { code: "LI", flag: "🇱🇮", name: "Lihtenšteina" },
    { code: "LT", flag: "🇱🇹", name: "Lietuva" },
    { code: "LU", flag: "🇱🇺", name: "Luksemburga" },
    { code: "MG", flag: "🇲🇬", name: "Madagaskara" },
    { code: "MW", flag: "🇲🇼", name: "Malāvija" },
    { code: "MY", flag: "🇲🇾", name: "Malaizija" },
    { code: "MV", flag: "🇲🇻", name: "Maldīvija" },
    { code: "ML", flag: "🇲🇱", name: "Mali" },
    { code: "MT", flag: "🇲🇹", name: "Malta" },
    { code: "MH", flag: "🇲🇭", name: "Māršala salas" },
    { code: "MR", flag: "🇲🇷", name: "Mauritānija" },
    { code: "MU", flag: "🇲🇺", name: "Maurīcija" },
    { code: "MX", flag: "🇲🇽", name: "Meksika" },
    { code: "FM", flag: "🇫🇲", name: "Mikronēzija" },
    { code: "MD", flag: "🇲🇩", name: "Moldova" },
    { code: "MC", flag: "🇲🇨", name: "Monako" },
    { code: "MN", flag: "🇲🇳", name: "Mongolija" },
    { code: "ME", flag: "🇲🇪", name: "Melnkalne" },
    { code: "MA", flag: "🇲🇦", name: "Maroka" },
    { code: "MZ", flag: "🇲🇿", name: "Mozambika" },
    { code: "MM", flag: "🇲🇲", name: "Mjanma" },
    { code: "NA", flag: "🇳🇦", name: "Namībija" },
    { code: "NR", flag: "🇳🇷", name: "Nauru" },
    { code: "NP", flag: "🇳🇵", name: "Nepāla" },
    { code: "NL", flag: "🇳🇱", name: "Nīderlande" },
    { code: "NZ", flag: "🇳🇿", name: "Jaunzēlande" },
    { code: "NI", flag: "🇳🇮", name: "Nikaragva" },
    { code: "NE", flag: "🇳🇪", name: "Nigēra" },
    { code: "NG", flag: "🇳🇬", name: "Nigērija" },
    { code: "MK", flag: "🇲🇰", name: "Ziemeļmaķedonija" },
    { code: "NO", flag: "🇳🇴", name: "Norvēģija" },
    { code: "OM", flag: "🇴🇲", name: "Omāna" },
    { code: "PK", flag: "🇵🇰", name: "Pakistāna" },
    { code: "PW", flag: "🇵🇼", name: "Palau" },
    { code: "PA", flag: "🇵🇦", name: "Panama" },
    { code: "PG", flag: "🇵🇬", name: "Papua-Jaungvineja" },
    { code: "PY", flag: "🇵🇾", name: "Paragvaja" },
    { code: "PE", flag: "🇵🇪", name: "Peru" },
    { code: "PH", flag: "🇵🇭", name: "Filipīnas" },
    { code: "PL", flag: "🇵🇱", name: "Polija" },
    { code: "PT", flag: "🇵🇹", name: "Portugāle" },
    { code: "QA", flag: "🇶🇦", name: "Katara" },
    { code: "RO", flag: "🇷🇴", name: "Rumānija" },
    { code: "RU", flag: "🇷🇺", name: "Krievija" },
    { code: "RW", flag: "🇷🇼", name: "Ruanda" },
    { code: "KN", flag: "🇰🇳", name: "Sentkitsa un Nevisa" },
    { code: "LC", flag: "🇱🇨", name: "Sentlūsija" },
    { code: "VC", flag: "🇻🇨", name: "Sentvinsenta un Grenadīnas" },
    { code: "WS", flag: "🇼🇸", name: "Samoa" },
    { code: "SM", flag: "🇸🇲", name: "Sanmarīno" },
    { code: "ST", flag: "🇸🇹", name: "Santome un Prinsipi" },
    { code: "SA", flag: "🇸🇦", name: "Saūda Arābija" },
    { code: "SN", flag: "🇸🇳", name: "Senegāla" },
    { code: "RS", flag: "🇷🇸", name: "Serbija" },
    { code: "SC", flag: "🇸🇨", name: "Seišelu salas" },
    { code: "SL", flag: "🇸🇱", name: "Sjerraleone" },
    { code: "SG", flag: "🇸🇬", name: "Singapūra" },
    { code: "SK", flag: "🇸🇰", name: "Slovākija" },
    { code: "SI", flag: "🇸🇮", name: "Slovēnija" },
    { code: "SB", flag: "🇸🇧", name: "Zālamana salas" },
    { code: "SO", flag: "🇸🇴", name: "Somālija" },
    { code: "ZA", flag: "🇿🇦", name: "Dienvidāfrika" },
    { code: "SS", flag: "🇸🇸", name: "Dienvidsudāna" },
    { code: "ES", flag: "🇪🇸", name: "Spānija" },
    { code: "LK", flag: "🇱🇰", name: "Šrilanka" },
    { code: "SD", flag: "🇸🇩", name: "Sudāna" },
    { code: "SR", flag: "🇸🇷", name: "Surinama" },
    { code: "SE", flag: "🇸🇪", name: "Zviedrija" },
    { code: "CH", flag: "🇨🇭", name: "Šveice" },
    { code: "SY", flag: "🇸🇾", name: "Sīrija" },
    { code: "TW", flag: "🇹🇼", name: "Taivāna" },
    { code: "TJ", flag: "🇹🇯", name: "Tadžikistāna" },
    { code: "TZ", flag: "🇹🇿", name: "Tanzānija" },
    { code: "TH", flag: "🇹🇭", name: "Taizeme" },
    { code: "TL", flag: "🇹🇱", name: "Austrumtimora" },
    { code: "TG", flag: "🇹🇬", name: "Togo" },
    { code: "TO", flag: "🇹🇴", name: "Tonga" },
    { code: "TT", flag: "🇹🇹", name: "Trinidāda un Tobāgo" },
    { code: "TN", flag: "🇹🇳", name: "Tunisija" },
    { code: "TR", flag: "🇹🇷", name: "Turcija" },
    { code: "TM", flag: "🇹🇲", name: "Turkmenistāna" },
    { code: "TV", flag: "🇹🇻", name: "Tuvalu" },
    { code: "UG", flag: "🇺🇬", name: "Uganda" },
    { code: "UA", flag: "🇺🇦", name: "Ukraina" },
    { code: "AE", flag: "🇦🇪", name: "Apvienotie Arābu Emirāti" },
    { code: "GB", flag: "🇬🇧", name: "Apvienotā Karaliste" },
    { code: "US", flag: "🇺🇸", name: "ASV" },
    { code: "UY", flag: "🇺🇾", name: "Urugvaja" },
    { code: "UZ", flag: "🇺🇿", name: "Uzbekistāna" },
    { code: "VU", flag: "🇻🇺", name: "Vanuatu" },
    { code: "VA", flag: "🇻🇦", name: "Vatikāns" },
    { code: "VE", flag: "🇻🇪", name: "Venecuēla" },
    { code: "VN", flag: "🇻🇳", name: "Vjetnama" },
    { code: "YE", flag: "🇾🇪", name: "Jemena" },
    { code: "ZM", flag: "🇿🇲", name: "Zambija" },
    { code: "ZW", flag: "🇿🇼", name: "Zimbabve" }
  ];

  const BY_CODE = new Map(WORLD_COUNTRIES.map((c) => [c.code, c]));

  // Stils SVG karogiem un ritināmam karogu izvēlnes režģim
  const style = document.createElement("style");
  style.textContent = `
    .wf-flag-img {
      width: 24px;
      height: 16px;
      border-radius: 3px;
      object-fit: cover;
      vertical-align: middle;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.16);
      display: inline-block;
    }
    .wf-injected-grid {
      max-height: 55vh;
      overflow-y: auto;
      padding-right: 4px;
    }
    .wf-hidden-block {
      display: none !important;
    }
  `;
  document.head.appendChild(style);

  function flagSvgHtml(code, fallbackFlag = "") {
    const iso = String(code || "").trim().toLowerCase();
    if (!/^[a-z]{2}$/.test(iso)) {
      return `<span class="flag-emoji">${fallbackFlag || "🏳"}</span>`;
    }
    const fallback = String(fallbackFlag || iso.toUpperCase()).replace(/"/g, "&quot;");
    return `<img class="wf-flag-img" src="https://flagcdn.com/${iso}.svg" alt="${iso.toUpperCase()}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'flag-emoji',textContent:'${fallback}'}))">`;
  }

  function getSavedCountryCode() {
    try {
      const code = (localStorage.getItem(STORAGE_KEY) || "").trim().toUpperCase();
      return BY_CODE.has(code) ? code : "LV";
    } catch (_) {
      return "LV";
    }
  }

  function saveCountryCode(code) {
    const iso = String(code || "").trim().toUpperCase();
    if (!BY_CODE.has(iso)) return;
    try {
      localStorage.setItem(STORAGE_KEY, iso);
    } catch (_) {}
  }

  function syncCountriesArray() {
    if (Array.isArray(window.COUNTRIES)) {
      const existing = new Set(window.COUNTRIES.map((c) => String(c.code || "").toUpperCase()));
      WORLD_COUNTRIES.forEach((c) => {
        if (!existing.has(c.code)) {
          window.COUNTRIES.push(c);
          existing.add(c.code);
        }
      });
    } else {
      window.COUNTRIES = WORLD_COUNTRIES.slice();
    }
  }

  // Atjaunina profila karoga pogu augšējā joslā (blakus "Konts" / saules ikonai)
  function applyCountryToProfileAndTop10(code) {
    const country = BY_CODE.get(code);
    if (!country) return;

    // 1. Atrodam profila karoga pogu augšējā joslā
    const headerButtons = Array.from(document.querySelectorAll("header button, nav button, .topbar button, .profile-bar button, button"));
    const profileFlagBtn = headerButtons.find((btn) => {
      if (btn.classList.contains("wf-country-btn")) return false;
      const rect = btn.getBoundingClientRect();
      const text = (btn.innerText || btn.textContent || "").trim();
      const isTopBar = rect.top >= 0 && rect.top < 220 && rect.width >= 24 && rect.width <= 110 && rect.height >= 24 && rect.height <= 70;
      const looksLikeFlagBtn =
        btn.hasAttribute("data-wf-profile-flag") ||
        /flag/i.test(btn.id || "") ||
        /flag/i.test(btn.className || "") ||
        (isTopBar && (text === "" || /^[A-Z]{2}$/.test(text) || !!btn.querySelector("img, svg, .flag-emoji")));
      const isKonts = /konts/i.test(text);
      const isTheme = btn.title && /tēm|theme|dark|light/i.test(btn.title);
      return isTopBar && looksLikeFlagBtn && !isKonts && !isTheme;
    });

    if (profileFlagBtn) {
      const targetHtml = flagSvgHtml(country.code, country.flag);
      if (profileFlagBtn.getAttribute("data-wf-applied-code") !== country.code || profileFlagBtn.innerHTML !== targetHtml) {
        profileFlagBtn.setAttribute("data-wf-profile-flag", "1");
        profileFlagBtn.setAttribute("data-wf-applied-code", country.code);
        profileFlagBtn.title = country.name;
        profileFlagBtn.innerHTML = targetHtml;
      }
    }

    // 2. Atjaunina karogu pie lietotāja ("Viesis" / aktīvā spēlētāja) rindām Top 10 tabulā
    const profileNameEl = document.querySelector("[class*='profile'], [id*='profile']");
    const activePlayerName = (profileNameEl?.textContent || "")
      .replace(/Profils:/i, "")
      .split("\n")[0]
      .trim() || "Viesis";

    document.querySelectorAll("table tr").forEach((tr) => {
      const rowText = (tr.textContent || "").trim();
      if (!rowText.includes(activePlayerName) && !rowText.includes("Viesis")) return;

      const playerCell = (tr.cells && tr.cells[1]) || tr;
      const imgs = Array.from(playerCell.querySelectorAll("img"));
      const expectedSrc = `https://flagcdn.com/${country.code.toLowerCase()}.svg`;

      // Vienmēr noņemam visus liekos karogu dublikātus (gan img, gan emoji)
      playerCell.querySelectorAll(".flag-emoji").forEach((el) => el.remove());
      if (imgs.length > 0) {
        const firstImg = imgs[0];
        imgs.slice(1).forEach((extraImg) => extraImg.remove());
        if (firstImg.getAttribute("src") !== expectedSrc) {
          firstImg.src = expectedSrc;
          firstImg.alt = country.code;
          firstImg.classList.add("wf-flag-img");
        }
        return;
      }

      if (tr.cells && tr.cells[1]) {
        tr.cells[1].insertAdjacentHTML("afterbegin", `${flagSvgHtml(country.code, country.flag)} `);
      }
    });
  }

  function renderAllFlagsIntoPicker(searchText = "") {
    const input =
      document.getElementById("flagSearchInput") ||
      document.querySelector('input[placeholder*="Meklēt valsti"]');
    if (!input) return;

    const modal =
      input.closest(".modal, .modal-content, .dialog, [role='dialog'], [id*='Flag'], [id*='flag']") ||
      input.parentElement?.parentElement?.parentElement ||
      document;

    let grid = modal.querySelector(".wf-injected-grid, #flagGrid, .flag-grid, .flags-grid");
    if (!grid) {
      const scope = modal === document ? document : modal;
      const buttons = Array.from(scope.querySelectorAll("button")).filter((b) =>
        /Latvija|Lietuva|Igaunija|Zviedrija|Norvēģija/.test(b.textContent || "")
      );
      if (buttons.length >= 2) {
        grid = buttons[0].parentElement;
      }
    }
    if (!grid) return;

    grid.classList.add("wf-injected-grid");

    const q = String(searchText || "").trim().toLowerCase();
    if (grid.getAttribute("data-wf-query") === q && grid.querySelectorAll(".wf-country-btn").length > 0) {
      return;
    }
    grid.setAttribute("data-wf-query", q);

    const sampleBtn = grid.querySelector("button");
    const btnClass = sampleBtn ? sampleBtn.className.replace(/\bwf-country-btn\b/g, "").trim() : "flag-btn";

    const filtered = WORLD_COUNTRIES.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );

    grid.innerHTML = filtered
      .map(
        (c) =>
          `<button type="button" class="${btnClass} wf-country-btn" data-code="${c.code}" data-name="${c.name}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
            ${flagSvgHtml(c.code, c.flag)}
            <span style="font-size:12px;line-height:1.2;text-align:center;">${c.name}</span>
          </button>`
      )
      .join("");

    grid.querySelectorAll(".wf-country-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-code");
        const country = BY_CODE.get(code);
        if (!country) return;

        saveCountryCode(code);

        document.querySelectorAll("select").forEach((sel) => {
          const opt = Array.from(sel.options).find((o) => o.value === code);
          if (opt) {
            sel.value = code;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });

        applyCountryToProfileAndTop10(code);

        const closeBtn = modal.querySelector('.close, .btn-close, [aria-label="Close"], button');
        if (closeBtn && (closeBtn.textContent || "").trim() === "×") {
          closeBtn.click();
        } else {
          if (modal !== document) modal.classList.remove("open", "show");
          const parentModal = input.closest(".modal, [role='dialog']");
          if (parentModal) parentModal.classList.remove("open", "show");
        }
      });
    });
  }

  function bindSearch() {
    const input =
      document.getElementById("flagSearchInput") ||
      document.querySelector('input[placeholder*="Meklēt valsti"]');
    if (!input || input.getAttribute("data-wf-bound") === "1") return;
    input.setAttribute("data-wf-bound", "1");

    input.addEventListener("input", (e) => {
      renderAllFlagsIntoPicker(e.target.value);
    });
  }

  function upgradeExistingFlagButtons() {
    document.querySelectorAll("button").forEach((btn) => {
      if (btn.classList.contains("wf-country-btn") || btn.hasAttribute("data-wf-profile-flag")) return;
      const raw = (btn.innerText || btn.textContent || "").replace(/\s+/g, " ").trim();
      const match = raw.match(/^([A-Z]{2})$/);
      if (!match) return;
      const country = BY_CODE.get(match[1]);
      if (!country) return;
      btn.classList.add("wf-country-btn");
      btn.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
        ${flagSvgHtml(country.code, country.flag)}
        <span style="font-size:12px;line-height:1.2;text-align:center;">${country.name}</span>
      </div>`;
    });
  }

  // Paslēpj virsējo galveno Top 10 tabulu/sarakstu un atstāj tikai "4 KATEGORIJU TOP 10" tabulas
  function hideExtraCategoryTop10() {
    const allEls = Array.from(document.querySelectorAll("div, section, article, h2, h3, h4, span"));
    const catHeader = allEls.find((el) => {
      if (el.closest(".modal-backdrop") || el.querySelector(".wf-country-btn")) return false;
      const text = (el.textContent || "").replace(/\s+/g, " ").trim().toUpperCase();
      return text.includes("4 KATEGORIJU TOP 10") && text.length < 180;
    });

    if (!catHeader) return;

    const catSection =
      catHeader.closest("section, article") ||
      catHeader.parentElement?.closest("div[class]") ||
      catHeader.parentElement;
    const modal =
      catHeader.closest(".modal, .modal-content, .dialog, [role='dialog']") || document.body;

    // 1. Paslēpjam jebkuru <table> vai sarakstu, kas atrodas PIRMS "4 KATEGORIJU TOP 10" bloka
    if (catSection && modal) {
      modal.querySelectorAll("table, .leaderboard-table, .top10-list, .results-list").forEach((tbl) => {
        if (catSection.contains(tbl)) return;
        const pos = catSection.compareDocumentPosition(tbl);
        if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
          const wrapper =
            tbl.closest(".table-responsive, .table-wrap, [class*='table'], .leaderboard, .top10-wrap") || tbl;
          wrapper.classList.add("wf-hidden-block");
          wrapper.style.display = "none";
        }
      });

      // 2. Paslēpjam arī virsējo cilņu rindu un konteinerus tieši virs 4 kategoriju bloka
      let prev = catSection.previousElementSibling;
      while (prev) {
        if (
          prev.querySelector("table, tr, li") ||
          /spēlētājs|laiks|kļūdas|mazajiem|iesācējiem|pētniekiem|vidējais|meistars|eksperts/i.test(
            prev.textContent || ""
          )
        ) {
          prev.classList.add("wf-hidden-block");
          prev.style.display = "none";
        }
        prev = prev.previousElementSibling;
      }
    }

    // 3. Katrā no 4 kategoriju tabulām/sarakstiem atstājam ne vairāk kā 10 labākos spēlētājus
    if (catSection) {
      catSection.querySelectorAll("table").forEach((tbl) => {
        const rows = Array.from(tbl.querySelectorAll("tbody tr"));
        rows.slice(10).forEach((tr) => tr.classList.add("wf-hidden-block"));
      });
      catSection.querySelectorAll("ol, ul").forEach((list) => {
        const items = Array.from(list.children);
        items.slice(10).forEach((li) => li.classList.add("wf-hidden-block"));
      });
    }
  }

  // Nodrošina, ka katrā no 4 kategoriju tabulām ir redzami līdz 10 spēlētājiem (arī ja tās tiek atveidotas dinamiski)
  function ensureCategoryTop10Limit() {
    document.querySelectorAll("table").forEach((tbl) => {
      const wrapText = (tbl.closest("div, section") || tbl).textContent || "";
      if (/atslēgas|dienas uzvaras|pieredze|sērijas/i.test(wrapText)) {
        const rows = Array.from(tbl.querySelectorAll("tbody tr"));
        rows.slice(10).forEach((tr) => tr.classList.add("wf-hidden-block"));
      }
    });
  }

  function init() {
    try {
      syncCountriesArray();
      if (typeof populateAllCountrySelects === "function") {
        populateAllCountrySelects();
      }

      let isApplying = false;
      let scheduled = false;

      const runPasses = () => {
        if (isApplying) return;
        isApplying = true;
        try {
          if (observer) observer.disconnect();
          bindSearch();
          const input =
            document.getElementById("flagSearchInput") ||
            document.querySelector('input[placeholder*="Meklēt valsti"]');
          renderAllFlagsIntoPicker(input ? input.value : "");
          upgradeExistingFlagButtons();
          applyCountryToProfileAndTop10(getSavedCountryCode());
          hideExtraCategoryTop10();
          ensureCategoryTop10Limit();
        } finally {
          isApplying = false;
          if (observer && document.body) {
            observer.observe(document.body, { childList: true, subtree: true });
          }
        }
      };

      const schedulePasses = () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          runPasses();
        });
      };

      const observer = new MutationObserver((mutations) => {
        const onlyOurChanges = mutations.every((m) => {
          const target = m.target instanceof Element ? m.target : m.target?.parentElement;
          return !target || target.closest(".wf-injected-grid") || target.hasAttribute("data-wf-profile-flag");
        });
        if (!onlyOurChanges) {
          schedulePasses();
        }
      });

      runPasses();
    } catch (err) {
      console.error("world-flags init error:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
