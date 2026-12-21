(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.body.classList.add("page-transition-ready");

  window.phuocTransitionTo = function (url, replace) {
    document.body.classList.add("page-leaving");
    window.setTimeout(function () {
      if (replace) window.location.replace(url);
      else window.location.assign(url);
    }, 220);
  };

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.protocol !== "http:" && url.protocol !== "https:") return;

    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search &&
      url.hash
    ) return;

    if (url.hash === "" && url.pathname === window.location.pathname) return;

    event.preventDefault();
    window.phuocTransitionTo(url.href);
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) document.body.classList.remove("page-leaving");
  });
})();
