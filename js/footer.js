(function () {
  var year = new Date().getFullYear();
  var html =
    '<footer class="border-top border-secondary mt-auto py-4 bg-dark text-white-50">' +
    '<div class="container small d-flex flex-column flex-md-row justify-content-between gap-2">' +
    "<div>Daily Game — skeleton UI</div>" +
    "<div>© " +
    year +
    "</div>" +
    "</div>" +
    "</footer>";

  var root = document.getElementById("site-footer");
  if (root) root.innerHTML = html;
})();
