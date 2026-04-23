/**
 * Optional: use firebase.firestore() after enabling Firestore in the console
 * and writing Security Rules. Example path: users/{uid}/daily/{YYYY-MM-DD}
 */
window.DailyFirestore = {
  db: function () {
    if (!window.firebaseReady) return null;
    return firebase.firestore();
  },
};
