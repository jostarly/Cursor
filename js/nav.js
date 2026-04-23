(function () {
  var path = (window.location.pathname || "").split("/").pop() || "index.html";
  if (path === "" || path === "/") path = "index.html";

  var links = [
    { href: "index.html", label: "Home", match: ["index.html", ""] },
    { href: "play.html", label: "Today", match: ["play.html"] },
    { href: "stats.html", label: "Stats", match: ["stats.html"] },
    { href: "how-to-play.html", label: "How to play", match: ["how-to-play.html"] },
    { href: "login.html", label: "Account", match: ["login.html"] },
  ];

  function isActive(link) {
    return link.match.some(function (m) {
      return m === path || (m === "" && path === "index.html");
    });
  }

  var items = links
    .map(function (link) {
      var active = isActive(link) ? " active" : "";
      return (
        '<li class="nav-item">' +
        '<a class="nav-link' +
        active +
        '" href="' +
        link.href +
        '">' +
        link.label +
        "</a>" +
        "</li>"
      );
    })
    .join("");

  var html =
    '<nav class="navbar navbar-expand-md navbar-dark bg-dark border-bottom border-secondary">' +
    '<div class="container">' +
    '<a class="navbar-brand fw-semibold" href="index.html">Daily Game</a>' +
    '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">' +
    '<span class="navbar-toggler-icon"></span>' +
    "</button>" +
    '<div class="collapse navbar-collapse" id="mainNav">' +
    '<ul class="navbar-nav me-auto mb-2 mb-md-0">' +
    items +
    "</ul>" +
    '<div class="d-flex align-items-center gap-2 text-white-50 small" id="nav-auth-slot">' +
    '<span class="d-none d-md-inline">…</span>' +
    "</div>" +
    "</div>" +
    "</div>" +
    "</nav>";

  var root = document.getElementById("site-nav");
  if (root) root.innerHTML = html;
})();
