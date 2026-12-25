// ... existing code ...
    const grid = buttons[0].parentElement;
    // ... existing code ...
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

  /**
   * Automātiski aizstāj tukšos karogu kvadrātiņus un 2 burtu kodus (EC, EG, IE, IL, IS u.c.)
   * ar īstiem SVG karogiem un pilniem valstu nosaukumiem latviešu valodā.
   */
  function upgradeExistingFlagButtons() {
    const sourceList =
      (typeof WORLD_COUNTRIES !== "undefined" && Array.isArray(WORLD_COUNTRIES) && WORLD_COUNTRIES) ||
      (Array.isArray(window.COUNTRIES) && window.COUNTRIES) ||
      [];
    if (!sourceList.length) return;

    const byCode = new Map(sourceList.map((c) => [String(c.code || "").toUpperCase(), c]));
    document.querySelectorAll("button").forEach((btn) => {
      if (btn.classList.contains("wf-country-btn")) return;
      const raw = (btn.innerText || btn.textContent || "").replace(/\s+/g, " ").trim();
      const match = raw.match(/\b([A-Z]{2})\b/);
      if (!match) return;
      const country = byCode.get(match[1]);
      if (!country) return;
      btn.classList.add("wf-country-btn");
      btn.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
        ${typeof flagSvgHtml === "function" ? flagSvgHtml(country.code, country.flag) : (country.flag || "")}
        <span style="font-size:12px;line-height:1.2;text-align:center;">${country.name}</span>
      </div>`;
    });
  }

  function init() {
    syncCountriesArray();
    if (typeof populateAllCountrySelects === "function") {
      populateAllCountrySelects();
    }
    bindSearch();
    renderAllFlagsIntoPicker();
    upgradeExistingFlagButtons();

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
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
