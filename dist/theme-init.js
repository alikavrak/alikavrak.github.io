(() => {
  try {
    if (localStorage.getItem("portfolio-theme") === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {
    // The default theme works when storage is unavailable.
  }
})();
