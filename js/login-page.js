(function () {
  function showAlert(message, kind) {
    var el = document.getElementById("auth-alert");
    if (!el) return;
    el.className = "alert alert-" + (kind || "info");
    el.textContent = message;
    el.classList.remove("d-none");
  }

  function hideAlert() {
    var el = document.getElementById("auth-alert");
    if (!el) return;
    el.classList.add("d-none");
  }

  function setSignedIn(email) {
    document.getElementById("panel-signed-out").classList.add("d-none");
    document.getElementById("panel-signed-in").classList.remove("d-none");
    document.getElementById("user-email").textContent = email || "";
  }

  function setSignedOut() {
    document.getElementById("panel-signed-in").classList.add("d-none");
    document.getElementById("panel-signed-out").classList.remove("d-none");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.firebaseReady) {
      showAlert(
        "Add your Firebase web config in js/config.js, then reload.",
        "warning"
      );
      return;
    }

    var auth = firebase.auth();

    auth.onAuthStateChanged(function (user) {
      if (user && user.email) setSignedIn(user.email);
      else setSignedOut();
    });

    document.getElementById("form-sign-in").addEventListener("submit", function (e) {
      e.preventDefault();
      hideAlert();
      var email = document.getElementById("email").value.trim();
      var password = document.getElementById("password").value;
      auth
        .signInWithEmailAndPassword(email, password)
        .catch(function (err) {
          showAlert(err.message || "Sign-in failed", "danger");
        });
    });

    document.getElementById("form-sign-up").addEventListener("submit", function (e) {
      e.preventDefault();
      hideAlert();
      var email = document.getElementById("email-up").value.trim();
      var password = document.getElementById("password-up").value;
      auth
        .createUserWithEmailAndPassword(email, password)
        .catch(function (err) {
          showAlert(err.message || "Sign-up failed", "danger");
        });
    });

    document.getElementById("btn-sign-out").addEventListener("click", function () {
      auth.signOut().then(function () {
        hideAlert();
      });
    });
  });
})();
