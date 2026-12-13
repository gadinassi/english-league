// Site settings for "ליגת האנגלית". See SETUP.md.
window.APP_CONFIG = {
  // Firebase project (login with password + shared leagues).
  // Leave null to run in local mode: accounts and league live on this computer only.
  // Paste the object from Firebase console > Project settings > Your apps > Web app, e.g.
  // firebase: { apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", appId: "..." },
  firebase: {
    apiKey: "AIzaSyATxAEzGmNXDduuFPZA3WwH8S57bPkj4cY",
    authDomain: "urinassi.firebaseapp.com",
    projectId: "urinassi",
    storageBucket: "urinassi.firebasestorage.app",
    messagingSenderId: "71285932293",
    appId: "1:71285932293:web:9bbc708ae07fd9a8dcb76c"
  },

  // Google AdSense. The publisher id is the same one used across gadinassi.github.io.
  adsenseClient: "ca-pub-8028256336722063",
  // Optional: a display ad unit id (AdSense > Ads > By ad unit). When empty, only Auto ads run.
  adsenseSlot: "6458705245",

  // Optional: a Google Apps Script web-app URL (see notify-signup.gs). Every new account sends it a message, and the script e-mails the owner.
  signupNotifyUrl: "https://script.google.com/macros/s/AKfycbzyPJPPsET_1Vk9AibpUJE8lh6cysls1Rp-zdX3WGWtPo4tQQawMoyS7wURVADun8Qh/exec",

  // Internal: the fake e-mail domain used to turn a username into a Firebase login. Never change after launch.
  loginDomain: "students.gadinassi.github.io"
};
