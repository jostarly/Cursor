(function () {
  function setNavAuthSlot(html) {
    var slot = document.getElementById("nav-auth-slot");
    if (!slot) return;
    slot.className = "d-flex align-items-center gap-2 text-white-50 small";
    slot.innerHTML = html;
  }

  function initNavAuth() {
    if (!window.firebaseReady) {
      setNavAuthSlot(
        '<span class="text-warning">Set <code class="text-reset">js/config.js</code></span>'
      );
      return;
    }
    firebase.auth().onAuthStateChanged(function (user) {
      if (user && user.email) {
        var safe = user.email.replace(/"/g, "&quot;");
        setNavAuthSlot(
          '<span class="text-white-50 text-truncate" style="max-width:12rem" title="' +
            safe +
            '">' +
            user.email +
            "</span>" +
            '<a class="btn btn-sm btn-outline-light" href="login.html">Account</a>'
        );
      } else {
        setNavAuthSlot(
          '<a class="btn btn-sm btn-outline-light" href="login.html">Sign in</a>'
        );
      }
    });
  }

  window.AuthNav = {
    init: initNavAuth,
  };
})();
