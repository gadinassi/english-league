// Site settings for "ליגת האנגלית". See SETUP.md.
window.APP_CONFIG = {
  // Firebase project (login with password + shared leagues).
  // Leave null to run in local mode: accounts and league live on this computer only.
  // Paste the object from Firebase console > Project settings > Your apps > Web app, e.g.
  // firebase: { apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", appId: "..." },
  firebase: null,

  // Google AdSense. The publisher id is the same one used across gadinassi.github.io.
  adsenseClient: "ca-pub-8028256336722063",
  // Optional: a display ad unit id (AdSense > Ads > By ad unit). When empty, only Auto ads run.
  adsenseSlot: "",

  // Internal: the fake e-mail domain used to turn a username into a Firebase login. Never change after launch.
  loginDomain: "students.gadinassi.github.io"
};
