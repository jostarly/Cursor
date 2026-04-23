(function () {
  window.firebaseReady = false;
  var c = window.FIREBASE_CONFIG || {};
  var hasConfig = !!(c.apiKey && c.projectId && c.appId);
  if (!hasConfig || typeof firebase === "undefined") {
    return;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(c);
    }
    window.firebaseReady = true;
  } catch (e) {
    console.error(e);
  }
})();
