(() => {
  document.querySelectorAll("[data-result-filter]").forEach((filter) => {
    filter.addEventListener("change", () => {
      const table = document.getElementById(filter.dataset.resultFilter);
      if (!table) return;

      table.querySelectorAll("tbody tr[data-year]").forEach((row) => {
        row.classList.toggle(
          "result-row-hidden",
          filter.value !== "all" && row.dataset.year !== filter.value
        );
      });
    });
  });
})();
