// Выставляем тему до первой отрисовки, чтобы не было вспышки светлой темы.
(function () {
  try {
    var saved = localStorage.getItem("viperlab.theme");
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "light" || saved === "dark" ? saved : dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
})();
