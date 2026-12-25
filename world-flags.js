(function () {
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
    }
    .wf-injected-grid {
      max-height: 55vh;
      overflow-y: auto;
      padding-right: 4px;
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
        const country = WORLD_COUNTRIES.find((c) => c.code === code);
        if (!country) return;

        document.querySelectorAll("select").forEach((sel) => {
          const opt = Array.from(sel.options).find((o) => o.value === code);
          if (opt) {
            sel.value = code;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });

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
    const byCode = new Map(WORLD_COUNTRIES.map((c) => [c.code, c]));
    document.querySelectorAll("button").forEach((btn) => {
      if (btn.classList.contains("wf-country-btn")) return;
      const raw = (btn.innerText || btn.textContent || "").replace(/\s+/g, " ").trim();
      const match = raw.match(/\b([A-Z]{2})\b/);
      if (!match) return;
      const country = byCode.get(match[1]);
      if (!country) return;
      btn.classList.add("wf-country-btn");
      btn.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
        ${flagSvgHtml(country.code, country.flag)}
        <span style="font-size:12px;line-height:1.2;text-align:center;">${country.name}</span>
      </div>`;
    });
  }

  // Paslēpj tikai sarakstu/tabulu tieši virs "4 KATEGORIJU TOP 10", atstājot pašas 4 tabulas redzamas
  function hideExtraCategoryTop10() {
    const headings = Array.from(document.querySelectorAll("div, section, article, h2, h3, h4"));
    const header = headings.find((el) => {
      const t = (el.textContent || "").trim();
      return t.includes("4 KATEGORIJU TOP 10") && t.length < 120;
    });
    if (!header) return;

    const block = header.closest("div, section, article") || header;
    let prev = block.previousElementSibling;
    while (prev) {
      const isListOrTable =
        prev.tagName === "UL" ||
        prev.tagName === "OL" ||
        prev.tagName === "TABLE" ||
        !!prev.querySelector("table, ul, ol");
      if (isListOrTable && !prev.querySelector(".wf-country-btn")) {
        prev.style.display = "none";
        break;
      }
      prev = prev.previousElementSibling;
    }

    block.style.display = "";
  }

  function init() {
    try {
      syncCountriesArray();
      if (typeof populateAllCountrySelects === "function") {
        populateAllCountrySelects();
      }
      bindSearch();
      renderAllFlagsIntoPicker();
      upgradeExistingFlagButtons();
      hideExtraCategoryTop10();

      const observer = new MutationObserver(() => {
        if (typeof populateAllCountrySelects === "function") {
          populateAllCountrySelects();
        }
        bindSearch();
        const input =
          document.getElementById("flagSearchInput") ||
          document.querySelector('input[placeholder*="Meklēt valsti"]');
        renderAllFlagsIntoPicker(input ? input.value : "");
        upgradeExistingFlagButtons();
        hideExtraCategoryTop10();
      });
      observer.observe(document.body, { childList: true, subtree: true });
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
