// GitHub Pages не отдаёт index.html на любой адрес: вместо неизвестного пути
// он показывает 404.html (его собирает scripts/build-static.ts). Тот переносит
// посетителя на index.html?p=<путь>, а этот скрипт возвращает путь в адресную
// строку до запуска приложения. Без параметра p ничего не делает.
(function () {
  try {
    var params = new URLSearchParams(window.location.search);
    var route = params.get("p");
    if (!route) return;
    var base = window.location.pathname.replace(/index\.html$/, "");
    params.delete("p");
    var query = params.toString();
    window.history.replaceState(
      null,
      "",
      base + route.replace(/^\/+/, "") + (query ? "?" + query : "") + window.location.hash
    );
  } catch (error) {
    /* остаёмся на index.html — приложение откроется с главной */
  }
})();
