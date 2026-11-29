(() => {
  const tables = document.querySelectorAll("[data-table-explorer]");
  for (const root of tables) {
    const table = root.querySelector("table");
    const input = root.querySelector("[data-table-filter]");
    const status = root.querySelector(".explorer-status");
    if (!table || !input || !status) continue;
    const rows = [...table.querySelectorAll("tbody tr")];
    const kind = root.dataset.tableExplorer;
    rows.forEach((row,index) => {
      const first = row.cells[0]?.textContent.trim().toLowerCase();
      if ((kind === "evidence" || kind === "claims") && first) row.id = first;
      row.dataset.searchText = row.textContent.toLocaleLowerCase();
      row.dataset.originalIndex = String(index);
    });
    const update = () => {
      const term = input.value.trim().toLocaleLowerCase();
      let shown = 0;
      rows.forEach(row => {
        const visible = !term || row.dataset.searchText.includes(term);
        row.hidden = !visible;
        if (visible) shown++;
      });
      status.textContent = shown + " of " + rows.length + " records shown.";
    };
    input.addEventListener("input", update);
    update();
  }

  if (window.location.hash) {\n    const targetId = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();\n    const target = document.getElementById(targetId);\n    if (target) requestAnimationFrame(() => target.scrollIntoView());\n  }\n\n  const relationships = document.querySelector("[data-relationship-explorer]");
  if (relationships) {
    const input = relationships.querySelector("[data-relationship-filter]");
    const status = relationships.querySelector("[data-relationship-status]");
    const cards = [...relationships.querySelectorAll(".relationship-card")];
    const update = () => {
      const term = input.value.trim().toLocaleLowerCase();
      let shown = 0;
      cards.forEach(card => {
        const visible = !term || card.textContent.toLocaleLowerCase().includes(term);
        card.hidden = !visible;
        if (visible) shown++;
      });
      status.textContent = shown + " of " + cards.length + " claim relationships shown. Links indicate cited relevance, not proof.";
    };
    input.addEventListener("input",update);
    update();
  }
})();