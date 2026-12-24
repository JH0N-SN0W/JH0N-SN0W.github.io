/* Altaimobi Morning Brief page-view beacon (PV stats). Added 2026-12-25.
   Sends one hit per page load to the Altaimobi PV Worker; keep this file and the
   <script src="...js/pv.js" defer></script> tag in every page <head>. */
(function () {
  try {
    var h = location.hostname;
    if (h !== "ai.altaimobile.com") return;
    if (navigator.webdriver) return;
    var u = "https://altai1207a.altaimobile.com/pv-hit?site=ai.altaimobile.com&p=" + encodeURIComponent(location.pathname);
    if (navigator.sendBeacon) { navigator.sendBeacon(u); return; }
    if (window.fetch) { fetch(u, { method: "POST", mode: "no-cors", keepalive: true, credentials: "omit" })["catch"](function () {}); return; }
    (new Image()).src = u;
  } catch (e) {}
})();
