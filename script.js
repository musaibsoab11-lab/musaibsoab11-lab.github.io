(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem("ilmtegaash-theme");
  if (saved) root.dataset.theme = saved;
  const themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("ilmtegaash-theme", next);
    themeBtn.textContent = next === "dark" ? "☀ Light" : "◐ Dark";
  });
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
  });
  const form = document.querySelector("[data-search-form]");
  if (form) {
    const input = form.querySelector("input");
    const results = document.querySelector("[data-search-results]");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const q = input.value.trim().toLowerCase();
      if (!q) { results.textContent = "Enter a topic to search."; return; }
      const cards = [...document.querySelectorAll("[data-searchable]")];
      let shown = 0;
      cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(q);
        card.hidden = !match;
        if (match) shown++;
      });
      results.textContent = shown ? `${shown} matching topic${shown === 1 ? "" : "s"} found on this page.` : "No matching topics found in this collection yet.";
    });
  }
})();
