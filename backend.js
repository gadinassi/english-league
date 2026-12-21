"use strict";
/* Accounts, saving and leagues.
   Cloud mode  = Firebase Auth (username + password) + Firestore, when APP_CONFIG.firebase is set.
   Local mode  = everything stays in this browser; passwords are stored as PBKDF2 hashes. */
const Backend = (() => {
  const C = window.APP_CONFIG || {};
  const LS_ACC = 'el-accounts-v1', LS_RECENT = 'el-recent-v1';
  const FB_VER = '10.12.2';
  let mode = 'local', fb = null, uid = null, profile = null;
  const timers = {}, inflight = {};
  const listeners = [];

  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch (e) { return false } };
  const norm = u => String(u || '').trim().replace(/\s+/g, ' ');
  const keyOf = u => norm(u).toLowerCase();
  const fail = (code, msg) => { const e = new Error(msg); e.code = code; return e };
  const clone = o => JSON.parse(JSON.stringify(o));
  const notify = msg => listeners.forEach(f => { try { f(msg) } catch (e) { } });

  async function pbkdf2(pw, salt) {
    const enc = new TextEncoder();
    const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 120000, hash: 'SHA-256' }, k, 256);
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function emailOf(u) {
    const bytes = new TextEncoder().encode(keyOf(u));
    return 'u' + [...bytes].map(b => b.toString(16).padStart(2, '0')).join('') + '@' + (C.loginDomain || 'students.example.com');
  }
  function remember(name) {
    const r = lsGet(LS_RECENT, []).filter(n => keyOf(n) !== keyOf(name));
    r.unshift(norm(name)); lsSet(LS_RECENT, r.slice(0, 10));
  }
  function forget(name) { lsSet(LS_RECENT, lsGet(LS_RECENT, []).filter(n => keyOf(n) !== keyOf(name))) }
  function authMessage(e) {
    const c = (e && e.code) || '';
    if (c.includes('email-already-in-use')) return 'שם המשתמש הזה כבר תפוס. בחרו שם אחר.';
    if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') || c.includes('invalid-email')) return 'שם המשתמש או הסיסמה לא נכונים.';
    if (c.includes('weak-password')) return 'הסיסמה צריכה לפחות 6 תווים.';
    if (c.includes('too-many-requests')) return 'יותר מדי ניסיונות. חכו כמה דקות ונסו שוב.';
    if (c.includes('network')) return 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.';
    if (c.includes('operation-not-allowed')) return 'סוג הכניסה הזה עוד לא הופעל בשרת. נסו כניסה עם שם משתמש וסיסמה.';
    if (c.includes('popup-closed') || c.includes('cancelled-popup')) return 'חלון הכניסה של Google נסגר.';
    if (c.includes('popup-blocked')) return 'הדפדפן חסם את חלון הכניסה של Google. אפשרו חלונות קופצים לאתר ונסו שוב.';
    if (c.includes('unauthorized-domain')) return 'הכתובת הזאת לא מורשית לכניסה עם Google.';
    if (c.includes('account-exists-with-different-credential')) return 'כבר יש חשבון אחר עם הפרטים האלה.';
    if (c.includes('permission-denied')) return 'אין הרשאה. בדקו את כללי האבטחה של Firestore (ראו SETUP.md).';
    return (e && e.message) || 'משהו השתבש. נסו שוב.';
  }

  /* ---------- init ---------- */
  async function init() {
    if (!C.firebase) { mode = 'local'; return { mode, profile: null } }
    try {
      const base = 'https://www.gstatic.com/firebasejs/' + FB_VER + '/';
      const [app, auth, fs] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
      const a = app.initializeApp(C.firebase);
      fb = { auth: auth.getAuth(a), A: auth, db: fs.getFirestore(a), F: fs };
      await auth.setPersistence(fb.auth, auth.browserSessionPersistence);
      mode = 'cloud';
      trackVisit();
      // Questions the admin uploaded from Excel. Public, read once per visit, merged in the background.
      fs.getDoc(fs.doc(fb.db, 'content', 'custom')).then(s => {
        if (s.exists() && window.CustomContent) { const rep = CustomContent.apply((s.data() || {}).data || {}); console.info('custom content', rep.added) }
      }).catch(e => console.warn('custom content not loaded', e && e.code));
      const user = await new Promise(res => { const off = auth.onAuthStateChanged(fb.auth, u => { off(); res(u) }) });
      if (user) {
        uid = user.uid;
        const snap = await fs.getDoc(fs.doc(fb.db, 'students', uid));
        profile = snap.exists() ? snap.data() : null;
        if (!profile) { await auth.signOut(fb.auth); uid = null }
      }
      return { mode, profile };
    } catch (e) {
      console.error('Firebase init failed', e);
      mode = 'local';
      return { mode, profile: null, error: 'החיבור לשרת נכשל, האתר עובד במצב מקומי.' };
    }
  }

  /* ---------- accounts ---------- */
  function validate(username, password) {
    const u = norm(username);
    if (u.length < 2) throw fail('input', 'שם המשתמש צריך לפחות 2 תווים.');
    if (u.length > 12) throw fail('input', 'שם המשתמש יכול להכיל עד 12 תווים.');
    if (!/^[\p{L}\p{N} _.-]+$/u.test(u)) throw fail('input', 'בשם המשתמש אפשר להשתמש באותיות, מספרים, רווח, נקודה, מקף וקו תחתון.');
    if (String(password).length < 6) throw fail('input', 'הסיסמה צריכה לפחות 6 תווים.');
    return u;
  }
  async function signUp(username, password, makeProfile) {
    const u = validate(username, password);
    if (mode === 'cloud') {
      let cred;
      try { cred = await fb.A.createUserWithEmailAndPassword(fb.auth, emailOf(u), password) } catch (e) { throw fail('auth', authMessage(e)) }
      uid = cred.user.uid;
      profile = makeProfile(u, uid);
      try { await fb.F.setDoc(fb.F.doc(fb.db, 'students', uid), clone(profile)) } catch (e) { throw fail('save', authMessage(e)) }
      track('s');
      try { const url = (window.APP_CONFIG || {}).signupNotifyUrl; if (url) fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ name: u, team: String(profile.team || '').slice(0, 30), grade: profile.grade || '' }) }).catch(() => {}) } catch (e) {}
    } else {
      const acc = lsGet(LS_ACC, {});
      if (acc[keyOf(u)]) throw fail('auth', 'שם המשתמש הזה כבר קיים במחשב הזה.');
      const salt = crypto.getRandomValues(new Uint32Array(4)).join('-');
      uid = 'local-' + keyOf(u);
      profile = makeProfile(u, uid);
      acc[keyOf(u)] = { salt, hash: await pbkdf2(password, salt), profile: clone(profile) };
      if (!lsSet(LS_ACC, acc)) throw fail('save', 'הדפדפן לא מאפשר לשמור נתונים (אולי זה חלון גלישה בסתר).');
    }
    remember(u);
    return profile;
  }
  async function signIn(username, password) {
    const u = norm(username);
    if (!u || !password) throw fail('input', 'כתבו שם משתמש וסיסמה.');
    if (mode === 'cloud') {
      let cred;
      try { cred = await fb.A.signInWithEmailAndPassword(fb.auth, emailOf(u), password) } catch (e) { throw fail('auth', authMessage(e)) }
      uid = cred.user.uid;
      const snap = await fb.F.getDoc(fb.F.doc(fb.db, 'students', uid));
      if (!snap.exists()) { await fb.A.signOut(fb.auth); throw fail('auth', 'החשבון נמצא אבל אין לו נתונים. צרו משתמש חדש.') }
      profile = snap.data();
      track('l');
    } else {
      const acc = lsGet(LS_ACC, {})[keyOf(u)];
      if (!acc || await pbkdf2(password, acc.salt) !== acc.hash) throw fail('auth', 'שם המשתמש או הסיסמה לא נכונים.');
      uid = 'local-' + keyOf(u); profile = acc.profile;
    }
    remember(u);
    return profile;
  }
  /* ---------- Google sign-in (cloud only; Google does not allow its sign-in window inside an app's WebView) ---------- */
  async function googleStart() {
    if (mode !== 'cloud') throw fail('input', 'כניסה עם Google עובדת רק כשהאתר מחובר לשרת.');
    const prov = new fb.A.GoogleAuthProvider(); prov.setCustomParameters({ prompt: 'select_account' });
    let cred;
    try { cred = await fb.A.signInWithPopup(fb.auth, prov) }
    catch (e) { const c = String((e && e.code) || ''); throw fail(c.includes('popup-closed') || c.includes('cancelled-popup') ? 'cancel' : 'auth', authMessage(e)) }
    uid = cred.user.uid;
    const snap = await fb.F.getDoc(fb.F.doc(fb.db, 'students', uid));
    if (snap.exists()) { profile = snap.data(); track('l'); return { profile } }
    // first visit: the student still picks a username, grade and team (only the first name is suggested, never the e-mail)
    const first = String(cred.user.displayName || '').split(' ')[0].replace(/[^\p{L}\p{N} _.-]/gu, '').slice(0, 12);
    return { needProfile: true, name: first };
  }
  async function googleFinish(username, makeProfile) {
    if (mode !== 'cloud' || !fb.auth.currentUser) throw fail('auth', 'החיבור עם Google פג. סגרו את החלון והתחברו שוב.');
    const u = validate(username, '------');
    uid = fb.auth.currentUser.uid;
    const p = makeProfile(u, uid); p.google = true;
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'students', uid), clone(p)) } catch (e) { throw fail('save', authMessage(e)) }
    profile = p; track('s');
    return profile;
  }
  async function googleCancel() { if (mode === 'cloud' && fb && !profile) { try { await fb.A.signOut(fb.auth) } catch (e) { } uid = null } }
  // A Google account can add a password, so the same account also opens in the Android app with username + password
  async function addPassword(pw) {
    checkNew(pw);
    if (mode !== 'cloud' || !profile || !fb.auth.currentUser) throw fail('auth', 'צריך להיות מחוברים.');
    try { await fb.A.linkWithCredential(fb.auth.currentUser, fb.A.EmailAuthProvider.credential(emailOf(profile.name), pw)) }
    catch (e) {
      const c = String((e && e.code) || '');
      if (c.includes('email-already-in-use') || c.includes('credential-already-in-use')) throw fail('auth', `שם המשתמש ${profile.name} כבר תפוס אצל משתמש שנכנס עם סיסמה, אז אי אפשר להוסיף לו סיסמה.`);
      if (c.includes('provider-already-linked')) throw fail('auth', 'לחשבון הזה כבר יש סיסמה.');
      if (c.includes('requires-recent-login')) throw fail('auth', 'צריך להתחבר שוב עם Google ואז להוסיף סיסמה.');
      throw fail('auth', authMessage(e));
    }
    profile.pw = true; saveProfile(profile); remember(profile.name);
    return createRecovery(pw);
  }
  // For the Android app's background check (gifts/offers while the app is closed): what it needs to read this student's own gifts
  function pushCreds() {
    if (mode !== 'cloud' || !fb || !uid || !fb.auth.currentUser) return null;
    return { key: C.firebase.apiKey, project: C.firebase.projectId, uid, rt: fb.auth.currentUser.refreshToken };
  }
  async function signOut() {
    await leaveLobby();
    await flushAll();
    await goOffline();
    if (mode === 'cloud' && fb) { try { await fb.A.signOut(fb.auth) } catch (e) { } }
    uid = null; profile = null;
  }
  /* ---------- password change and recovery code ----------
     These accounts have no real e-mail, so "reset by e-mail" is impossible. Instead the student keeps a
     12-character recovery code, shown once. Cloud: the password is sealed with AES-GCM under a key derived
     from the code (PBKDF2-SHA256, 200,000 rounds) and stored at recovery/{id}; without the code it cannot
     be opened. Local: a PBKDF2 hash of the code is kept with the account. */
  const RC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const enc8 = s => new TextEncoder().encode(s);
  const b64 = u8 => btoa(String.fromCharCode(...u8));
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const recId = u => emailOf(u).split('@')[0];
  function newRecoveryCode() { const s = [...crypto.getRandomValues(new Uint32Array(12))].map(n => RC[n % 32]).join(''); return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8) }
  async function codeKey(code, salt) {
    const k = await crypto.subtle.importKey('raw', enc8(normCode(code)), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function seal(code, pw) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await codeKey(code, salt), enc8(pw)));
    return { salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }
  async function unseal(code, r) {
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(r.iv) }, await codeKey(code, unb64(r.salt)), unb64(r.ct));
    return new TextDecoder().decode(pt);
  }
  const newSalt = () => crypto.getRandomValues(new Uint32Array(4)).join('-');
  async function cloudSealTo(name, ownerUid, code, pw) {
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'recovery', recId(name)), { uid: ownerUid, v: 1, updated: Date.now(), ...(await seal(code, pw)) }) }
    catch (e) { throw fail('save', 'קוד השחזור לא נשמר: ' + authMessage(e)) }
  }
  async function storeRecovery(code, password) {
    if (!profile) throw fail('auth', 'צריך להיות מחוברים.');
    if (mode === 'cloud') return cloudSealTo(profile.name, uid, code, password);
    const acc = lsGet(LS_ACC, {}), a = acc[keyOf(profile.name)]; if (!a) return;
    a.rsalt = newSalt(); a.rhash = await pbkdf2(normCode(code), a.rsalt);
    if (!lsSet(LS_ACC, acc)) throw fail('save', 'הדפדפן לא מאפשר לשמור נתונים.');
  }
  async function createRecovery(password) { const code = newRecoveryCode(); await storeRecovery(code, password); return code }
  async function checkPassword(password) {
    if (!profile) throw fail('auth', 'צריך להיות מחוברים.');
    if (!password) throw fail('input', 'כתבו את הסיסמה הנוכחית.');
    if (mode === 'cloud') {
      try { await fb.A.reauthenticateWithCredential(fb.auth.currentUser, fb.A.EmailAuthProvider.credential(emailOf(profile.name), password)) }
      catch (e) { throw fail('auth', String(e.code || '').includes('too-many') ? authMessage(e) : 'הסיסמה הנוכחית לא נכונה.') }
    } else {
      const a = lsGet(LS_ACC, {})[keyOf(profile.name)];
      if (!a || await pbkdf2(password, a.salt) !== a.hash) throw fail('auth', 'הסיסמה הנוכחית לא נכונה.');
    }
  }
  function checkNew(pw) { if (String(pw || '').length < 6) throw fail('input', 'הסיסמה החדשה צריכה לפחות 6 תווים.') }
  async function changePassword(current, newPw) {
    checkNew(newPw); await checkPassword(current);
    if (mode === 'cloud') { try { await fb.A.updatePassword(fb.auth.currentUser, newPw) } catch (e) { throw fail('auth', authMessage(e)) } }
    else { const acc = lsGet(LS_ACC, {}), a = acc[keyOf(profile.name)]; a.salt = newSalt(); a.hash = await pbkdf2(newPw, a.salt); lsSet(LS_ACC, acc) }
    return createRecovery(newPw);            // the old code sealed the old password, so issue a new one
  }
  async function renewRecovery(current) { await checkPassword(current); return createRecovery(current) }
  async function recoverPassword(username, code, newPw) {
    const u = norm(username);
    if (!u) throw fail('input', 'כתבו שם משתמש.');
    if (normCode(code).length !== 12) throw fail('input', 'קוד השחזור הוא 12 אותיות ומספרים, למשל ABCD-EFGH-JK23.');
    checkNew(newPw);
    if (mode === 'cloud') {
      let r; try { r = await fb.F.getDoc(fb.F.doc(fb.db, 'recovery', recId(u))) } catch (e) { throw fail('save', authMessage(e)) }
      if (!r.exists()) throw fail('auth', 'לשם המשתמש הזה אין קוד שחזור.');
      let oldPw; try { oldPw = await unseal(code, r.data()) } catch (e) { throw fail('auth', 'קוד השחזור לא נכון.') }
      try { await fb.A.signInWithEmailAndPassword(fb.auth, emailOf(u), oldPw) }
      catch (e) { throw fail('auth', String(e.code || '').includes('too-many') ? authMessage(e) : 'הקוד נכון, אבל הסיסמה כבר שונתה מאז שהוא נוצר. נסו את הסיסמה האחרונה שבחרתם.') }
      try { await fb.A.updatePassword(fb.auth.currentUser, newPw) } catch (e) { throw fail('auth', authMessage(e)) }
      await cloudSealTo(u, fb.auth.currentUser.uid, code, newPw).catch(() => { });   // the same code keeps working
      return signIn(u, newPw);
    }
    const acc = lsGet(LS_ACC, {}), a = acc[keyOf(u)];
    if (!a || !a.rhash || await pbkdf2(normCode(code), a.rsalt) !== a.rhash) throw fail('auth', 'שם המשתמש או קוד השחזור לא נכונים.');
    a.salt = newSalt(); a.hash = await pbkdf2(newPw, a.salt); lsSet(LS_ACC, acc);
    return signIn(u, newPw);
  }

  async function deleteAccount() {
    const p = profile; if (!p) return;
    if (mode === 'cloud') {
      if (!p.google || p.pw) { try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'recovery', recId(p.name))) } catch (e) { } }
      for (const code of (p.leagues || [])) { try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid)) } catch (e) { } }
      try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'students', uid)) } catch (e) { }
      try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'presence', uid)) } catch (e) { }
      try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'scores', uid)) } catch (e) { }
      try { await fb.A.deleteUser(fb.auth.currentUser) } catch (e) {
        throw fail('auth', 'הנתונים נמחקו, אבל מחיקת שם המשתמש דורשת כניסה מחדש. התחברו שוב ומחקו שוב.');
      }
    } else {
      const acc = lsGet(LS_ACC, {}); delete acc[keyOf(p.name)]; lsSet(LS_ACC, acc);
    }
    forget(p.name); uid = null; profile = null;
  }

  /* ---------- saving ---------- */
  function saveProfile(p) {
    p.updated = Date.now();
    clearTimeout(timers.p); timers.p = setTimeout(() => flushProfile(), 800);
    clearTimeout(timers.c); timers.c = setTimeout(() => publishCards(), 2500);
  }
  async function flushProfile() {
    clearTimeout(timers.p); timers.p = null;
    const p = profile; if (!p) return;
    if (typeof window.fixProfile === 'function') try { window.fixProfile(p) } catch (e) { }
    if (mode === 'local') {
      const acc = lsGet(LS_ACC, {}); const k = keyOf(p.name);
      if (acc[k]) { acc[k].profile = clone(p); if (!lsSet(LS_ACC, acc)) notify('השמירה בדפדפן נכשלה.') }
      return;
    }
    if (inflight.p) { inflight.again = true; return }
    inflight.p = true;
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'students', uid), clone(p)) }
    catch (e) { notify('השמירה נכשלה: ' + authMessage(e)); setTimeout(flushProfile, 3000) }
    inflight.p = false;
    if (inflight.again) { inflight.again = false; flushProfile() }
  }
  async function flushAll() { if (timers.p) await flushProfile(); if (timers.c) await publishCards() }

  /* ---------- leagues ---------- */
  function card(p, code) {
    const ls = (p.lstats && p.lstats[code]) || { lp: 0, w: 0, d: 0, l: 0 };
    return { uid, name: p.name, team: p.team, color: p.color, kit: p.kit || 'base', grade: p.grade, av: p.av || '',
      ratings: window.teamRatings ? window.teamRatings(p) : null, stad: window.stadSummary ? window.stadSummary(p) : null,
      xp: p.earned || 0, correct: p.correct || 0, wk: p.wk || null, wkp: p.wkp || null, dly: p.daily || null,
      streak: p.streak || 0, lp: ls.lp, w: ls.w, d: ls.d, l: ls.l, updated: Date.now(),
      lastSeen: Date.now(), act: presence.act };
  }

  /* ---------- presence: "who is online" ---------- */
  // Each signed-in student stamps lastSeen + current activity on their row in every league they belong to,
  // once a minute while the tab is visible. A row seen in the last 2.5 minutes counts as online.
  const presence = { act: 'menu', timer: null, last: 0 };
  async function ping(act, force) {
    const changed = !!act && act !== presence.act;
    if (act) presence.act = act;
    if (mode !== 'cloud' || !profile || !uid) return;
    const now = Date.now();
    if (!force && !changed && now - presence.last < 20000) return;
    presence.last = now;
    for (const code of (profile.leagues || [])) {
      fb.F.updateDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid), { lastSeen: now, act: presence.act }).catch(() => { });
    }
    fb.F.setDoc(fb.F.doc(fb.db, 'presence', uid), { t: now }).catch(() => { });
  }
  function startPresence() {
    stopPresence();
    ping('menu', true);
    presence.timer = setInterval(() => { if (document.visibilityState === 'visible') ping(null, true) }, 60000);
  }
  function stopPresence() { clearInterval(presence.timer); presence.timer = null }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && presence.timer) ping(null, true) });
  async function goOffline() {
    stopPresence();
    if (mode !== 'cloud' || !profile || !uid) return;
    fb.F.setDoc(fb.F.doc(fb.db, 'presence', uid), { t: 0 }).catch(() => { });
    await Promise.all((profile.leagues || []).map(code =>
      fb.F.updateDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid), { lastSeen: 0, act: 'off' }).catch(() => { })));
  }
  // Live league table: calls back with the members every time any row changes.
  function watchLeague(code, cb, onErr) {
    if (mode !== 'cloud' || code === 'LOCAL') return () => { };
    return fb.F.onSnapshot(fb.F.collection(fb.db, 'leagues', code, 'members'),
      snap => cb(snap.docs.map(d => d.data())), e => { if (onErr) onErr(e) });
  }
  async function publishCards() {
    clearTimeout(timers.c); timers.c = null;
    const p = profile; if (!p || mode !== 'cloud') return;
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'scores', uid), scoreCard(p)) } catch (e) { }
    for (const code of (p.leagues || [])) {
      try { await fb.F.setDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid), card(p, code)) } catch (e) { }
    }
  }
  const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const newCode = () => Array.from(crypto.getRandomValues(new Uint32Array(6)), n => CODE_CHARS[n % CODE_CHARS.length]).join('');
  async function createLeague(name, isPublic) {
    if (mode !== 'cloud') throw fail('local', 'ליגות בין מחשבים יעבדו אחרי חיבור האתר לשרת (Firebase).');
    const n = norm(name).slice(0, 30); if (n.length < 2) throw fail('input', 'כתבו שם לליגה.');
    let code = newCode();
    for (let i = 0; i < 5; i++) { const s = await fb.F.getDoc(fb.F.doc(fb.db, 'leagues', code)); if (!s.exists()) break; code = newCode() }
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'leagues', code), { name: n, owner: uid, ownerName: profile.name, created: Date.now(), public: !!isPublic }) }
    catch (e) { throw fail('save', authMessage(e)) }
    await joinLeague(code);
    return code;
  }
  async function joinLeague(raw) {
    if (mode !== 'cloud') throw fail('local', 'הצטרפות לליגה עם קוד תעבוד אחרי חיבור האתר לשרת (Firebase).');
    const code = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) throw fail('input', 'קוד ליגה הוא 6 תווים, לדוגמה K7PQ2M.');
    let s;
    try { s = await fb.F.getDoc(fb.F.doc(fb.db, 'leagues', code)) } catch (e) { throw fail('net', authMessage(e)) }
    if (!s.exists()) throw fail('input', 'לא מצאנו ליגה עם הקוד הזה. בדקו שהקוד נכון.');
    const p = profile;
    p.leagues = p.leagues || []; if (!p.leagues.includes(code)) p.leagues.push(code);
    p.lstats = p.lstats || {}; if (!p.lstats[code]) p.lstats[code] = { lp: 0, w: 0, d: 0, l: 0 };
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid), card(p, code)) } catch (e) { throw fail('save', authMessage(e)) }
    saveProfile(p);
    return code;
  }
  async function leaveLeague(code) {
    const p = profile;
    p.leagues = (p.leagues || []).filter(c => c !== code);
    if (mode === 'cloud') { try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'leagues', code, 'members', uid)) } catch (e) { } }
    saveProfile(p);
  }
  async function getLeague(code) {
    if (code === 'LOCAL') {
      const acc = lsGet(LS_ACC, {});
      const members = Object.values(acc).map(a => a.profile).filter(Boolean)
        .map(pr => (profile && keyOf(pr.name) === keyOf(profile.name)) ? profile : pr).map(pr => {
        const ls = (pr.lstats && pr.lstats.LOCAL) || { lp: 0, w: 0, d: 0, l: 0 };
        const isMe = profile && keyOf(pr.name) === keyOf(profile.name);
        return { uid: pr.uid || ('local-' + keyOf(pr.name)), name: pr.name, team: pr.team, color: pr.color, kit: pr.kit, grade: pr.grade,
          lastSeen: isMe ? Date.now() : 0, act: isMe ? presence.act : 'off',
          ratings: window.teamRatings ? window.teamRatings(pr) : null, stad: window.stadSummary ? window.stadSummary(pr) : null, xp: pr.earned || 0, correct: pr.correct || 0, wk: pr.wk || null, wkp: pr.wkp || null, dly: pr.daily || null, streak: pr.streak || 0, lp: ls.lp, w: ls.w, d: ls.d, l: ls.l };
      });
      return { code, info: { name: 'ליגת המחשב הזה', owner: null }, members };
    }
    if (mode !== 'cloud') throw fail('local', 'הליגה הזו זמינה רק במצב מחובר.');
    const info = await fb.F.getDoc(fb.F.doc(fb.db, 'leagues', code));
    if (!info.exists()) return { code, info: null, members: [] };
    const ms = await fb.F.getDocs(fb.F.collection(fb.db, 'leagues', code, 'members'));
    return { code, info: info.data(), members: ms.docs.map(d => d.data()) };
  }
  async function listOpenLeagues() {
    if (mode !== 'cloud') return [];
    const F = fb.F;
    const snap = await F.getDocs(F.query(F.collection(fb.db, 'leagues'), F.where('public', '==', true), F.limit(60)));
    const list = snap.docs.map(d => ({ code: d.id, ...d.data() }));
    await Promise.all(list.map(async l => {
      try { const c = await F.getCountFromServer(F.collection(fb.db, 'leagues', l.code, 'members')); l.count = c.data().count } catch (e) { l.count = null }
    }));
    return list.sort((a, b) => (b.count || 0) - (a.count || 0) || (b.created || 0) - (a.created || 0));
  }
  async function setLeaguePublic(code, isPublic) {
    if (mode !== 'cloud') return;
    try { await fb.F.updateDoc(fb.F.doc(fb.db, 'leagues', code), { public: !!isPublic }) } catch (e) { throw fail('save', authMessage(e)) }
  }
  async function removeMember(code, memberUid) {
    if (mode !== 'cloud') return;
    try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'leagues', code, 'members', memberUid)) } catch (e) { throw fail('save', authMessage(e)) }
  }

  /* ---------- penalty duels between two online students ---------- */
  // duels/{id}: a = inviter, b = invited; ra / rb = each side's shots (true = goal).
  // status: invite -> live -> done (or declined / cancelled). Each side writes only its own shots.
  async function createDuel(o) {
    if (mode !== 'cloud' || !profile) throw fail('mode', 'דו קרב עם חבר מרחוק דורש חיבור לשרת.');
    const p = profile, now = Date.now();
    const data = { a: uid, an: p.name, at: p.team || '', ac: p.color || '#3a3f4a', ag: p.grade, aa: p.av || '',
      b: o.b, bn: o.bn || '', bt: o.bt || '', bc: o.bc || '#3a3f4a', bg: o.bg || p.grade, ba: o.ba || '',
      status: 'invite', ra: [], rb: [], created: now, updated: now };
    if (o.k === 'race' && typeof o.rq === 'string' && o.rq.length < 30000) { data.k = 'race'; data.rq = o.rq }
    try { const ref = await fb.F.addDoc(fb.F.collection(fb.db, 'duels'), data); track('d'); return ref.id } catch (e) { throw fail('save', authMessage(e)) }
  }
  async function updateDuel(id, data) {
    if (mode !== 'cloud') return;
    try { await fb.F.updateDoc(fb.F.doc(fb.db, 'duels', id), { ...data, updated: Date.now() }) } catch (e) { throw fail('save', authMessage(e)) }
  }
  function watchDuel(id, cb) {
    if (mode !== 'cloud') return () => { };
    return fb.F.onSnapshot(fb.F.doc(fb.db, 'duels', id), s => cb(s.exists() ? { id: s.id, ...s.data() } : null), e => console.error('duel watch', e));
  }
  function watchInvites(cb, onErr) {
    if (mode !== 'cloud' || !uid) return () => { };
    const F = fb.F;
    return F.onSnapshot(F.query(F.collection(fb.db, 'duels'), F.where('b', '==', uid), F.where('status', '==', 'invite')),
      s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => { console.error('invite watch', e); if (onErr) onErr(e) });
  }

  /* ---------- leaderboard: daily, weekly, all time ---------- */
  // scores/{uid} holds the public card plus one field per period: d<YYYYMMDD> (today) and w<YYYYMMDD of Sunday> (this week).
  // The whole document is rewritten on each save, so old periods drop away, and a period field exists only with points > 0.
  // Firestore indexes every field on its own, so "order by d20261205" needs no custom index.
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  // pday / pweek = yesterday and last week, kept on the card one extra period so prizes can be worked out after it ends.
  function periodKeys(now) {
    const d = now ? new Date(now) : new Date(); const s = new Date(d); s.setDate(d.getDate() - d.getDay());
    const y = new Date(d); y.setDate(d.getDate() - 1); const ps = new Date(s); ps.setDate(s.getDate() - 7);
    return { day: 'd' + ymd(d), week: 'w' + ymd(s), pday: 'd' + ymd(y), pweek: 'w' + ymd(ps) };
  }
  // Points spent in the shop: every point ever earned goes through addCoins, and a new player starts with 60.
  const spentOf = p => Math.max(0, (p.earned || 0) + 60 - (p.coins || 0));
  function scoreCard(p) {
    const k = periodKeys(), o = { uid, n: p.name, tm: p.team || '', c: p.color || '#3a3f4a', g: p.grade, av: p.av || '', all: p.earned || 0, sp: spentOf(p), t: Date.now() };
    const r = p.rank, live = [k.day, k.pday, k.week, k.pweek];
    if (r) [[r.day, r.dp], [r.pday, r.pdp], [r.week, r.wp], [r.pweek, r.pwp]].forEach(([key, v]) => { if (v > 0 && live.includes(key)) o[key] = v });
    return o;
  }
  // My place in a period that already ended: everyone with more points, plus one.
  async function rankOf(field) {
    const pts = profile ? (scoreCard(profile)[field] || 0) : 0;
    if (pts <= 0) return { rank: 0, pts: 0 };
    if (mode === 'local') {
      const more = Object.values(lsGet(LS_ACC, {})).map(a => a.profile).filter(pr => pr && keyOf(pr.name) !== keyOf(profile.name)).filter(pr => (scoreCard(pr)[field] || 0) > pts).length;
      return { rank: more + 1, pts };
    }
    if (!fb) return { rank: 0, pts };
    const F = fb.F, col = F.collection(fb.db, 'scores');
    try { await F.setDoc(F.doc(fb.db, 'scores', uid), scoreCard(profile)) } catch (e) { }
    const c = await F.getCountFromServer(F.query(col, F.where(field, '>', pts)));
    return { rank: c.data().count + 1, pts };
  }
  const rowOf = (s, field) => ({ uid: s.uid, name: s.n, team: s.tm, color: s.c, grade: s.g, av: s.av, pts: s[field] || 0 });
  async function leaderboard(period, n) {
    const k = periodKeys(), field = period === 'day' ? k.day : period === 'week' ? k.week : period === 'team' ? 'sp' : 'all';
    if (mode === 'local') {
      const rows = Object.values(lsGet(LS_ACC, {})).map(a => a.profile).filter(Boolean).map(p => rowOf(Object.assign(scoreCard(p), { uid: 'local-' + keyOf(p.name) }), field)).filter(r => r.pts > 0);
      rows.sort((a, b) => b.pts - a.pts);
      const me = profile ? rows.findIndex(r => r.name === profile.name) : -1;
      return { rows: rows.slice(0, n), myRank: me >= 0 ? me + 1 : 0, myPts: me >= 0 ? rows[me].pts : 0, field };
    }
    if (!fb) return { rows: [], myRank: 0, myPts: 0, field };
    const F = fb.F, col = F.collection(fb.db, 'scores');
    if (profile && uid) { try { await F.setDoc(F.doc(fb.db, 'scores', uid), scoreCard(profile)) } catch (e) { } }
    const snap = await F.getDocs(F.query(col, F.orderBy(field, 'desc'), F.limit(n)));
    const rows = snap.docs.map(d => rowOf(d.data(), field)).filter(r => r.pts > 0);
    const myPts = profile ? (scoreCard(profile)[field] || 0) : 0;
    let myRank = 0;
    const idx = rows.findIndex(r => r.uid === uid);
    if (idx >= 0) myRank = idx + 1;
    else if (myPts > 0) { try { myRank = (await F.getCountFromServer(F.query(col, F.where(field, '>', myPts)))).data().count + 1 } catch (e) { } }
    return { rows, myRank, myPts, field };
  }

  /* ---------- usage counters for the admin page ----------
     stats/d<YYYYMMDD> holds anonymous daily totals only: v = page visits, u = different browsers that day,
     s = sign-ups, l = logins, q = learning rounds finished, m = matches, d = duels started. No names, no ids.
     Each write adds exactly 1 to one counter (the Firestore rules allow nothing else). Only the admin reads them. */
  function track(f) {
    if (mode !== 'cloud' || !fb) return;
    const F = fb.F;
    F.setDoc(F.doc(fb.db, 'stats', 'd' + ymd(new Date())), { [f]: F.increment(1) }, { merge: true }).catch(e => console.warn('stats', f, e && e.code));
  }
  function trackVisit() {
    track('v');
    const today = ymd(new Date());
    if (lsGet('el-seen-day', '') !== today) { lsSet('el-seen-day', today); track('u') }
  }

  /* ---------- site counter: how many students, how many online ---------- */
  // presence/{uid} = { t: last seen } and nothing else, so it can be counted without exposing anyone.
  async function siteStats(onlineMs) {
    if (mode === 'local') {
      return { total: Object.keys(lsGet(LS_ACC, {})).length, online: profile ? 1 : 0 };
    }
    if (!fb) return null;
    const F = fb.F, col = F.collection(fb.db, 'presence');
    const [all, on] = await Promise.all([F.getCountFromServer(col), F.getCountFromServer(F.query(col, F.where('t', '>', Date.now() - onlineMs)))]);
    return { total: all.data().count, online: on.data().count };
  }

  /* ---------- duel lobby: students who asked to be found by anyone ---------- */
  // lobby/{uid} exists only while that student has "looking for an opponent" switched on (heartbeat every 30 s).
  const lobby = { on: false, timer: null };
  function lobbyCard() { const p = profile; return { uid, name: p.name, team: p.team || '', color: p.color || '#3a3f4a', grade: p.grade, av: p.av || '', lastSeen: Date.now() } }
  async function enterLobby() {
    if (mode !== 'cloud' || !profile) throw fail('mode', 'חיפוש יריב דורש חיבור לשרת.');
    try { await fb.F.setDoc(fb.F.doc(fb.db, 'lobby', uid), lobbyCard()) } catch (e) { throw fail('save', authMessage(e)) }
    lobby.on = true; clearInterval(lobby.timer);
    lobby.timer = setInterval(() => { if (lobby.on) fb.F.setDoc(fb.F.doc(fb.db, 'lobby', uid), lobbyCard()).catch(() => { }) }, 30000);
  }
  async function leaveLobby() {
    clearInterval(lobby.timer); lobby.timer = null;
    if (!lobby.on || mode !== 'cloud' || !uid) { lobby.on = false; return }
    lobby.on = false;
    try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'lobby', uid)) } catch (e) { }
  }
  function watchLobby(cb) {
    if (mode !== 'cloud' || !uid) return () => { };
    const F = fb.F;
    return F.onSnapshot(F.query(F.collection(fb.db, 'lobby'), F.where('lastSeen', '>', Date.now() - 600000)),
      s => cb(s.docs.map(d => d.data())), e => console.error('lobby watch', e));
  }
  // Online classmates across all of my leagues (one read per league).
  async function onlineFriends(maxAgeMs) {
    if (mode !== 'cloud' || !profile) return [];
    const seen = new Map(), now = Date.now();
    await Promise.all((profile.leagues || []).map(async code => {
      try {
        const ms = await fb.F.getDocs(fb.F.collection(fb.db, 'leagues', code, 'members'));
        ms.docs.forEach(d => { const m = d.data(); if (m.uid !== uid && m.act !== 'off' && m.lastSeen > 0 && now - m.lastSeen < maxAgeMs) seen.set(m.uid, m) });
      } catch (e) { }
    }));
    return [...seen.values()];
  }

  /* ---------- gifts between students ----------
     gifts/<sender uid>_<day number>_<0..4>: the rules check that id against the server clock, so a sender can make at most
     5 gifts a day. Only the recipient can read a gift, and only to mark it claimed (once, inside a transaction). */
  const LS_GIFTS = 'el-gifts-v1';
  const giftMe = () => mode === 'cloud' ? uid : 'local-' + keyOf(profile.name);
  async function sendGift(to, g) {
    if (!profile) throw fail('auth', 'צריך להתחבר קודם.');
    if (!to || to === giftMe()) throw fail('input', 'אי אפשר לשלוח מתנה לעצמכם.');
    const data = { from: giftMe(), fn: String(profile.name).slice(0, 20), ft: String(profile.team || '').slice(0, 30), to, kind: g.kind, amt: g.amt, msg: g.msg, claimed: false, t: Date.now() };
    if (mode === 'local') {
      const L = lsGet(LS_GIFTS, []), day = Math.floor(Date.now() / 864e5);
      if (L.filter(x => x.from === data.from && Math.floor(x.t / 864e5) === day).length >= 5) throw fail('limit', 'אפשר לשלוח עד 5 מתנות ביום. נסו שוב מחר.');
      L.push(data); lsSet(LS_GIFTS, L.slice(-200)); return true;
    }
    const F = fb.F, day = Math.floor(Date.now() / 864e5);
    // Count this browser's sends per day, so a refusal by the server is not mistaken for the daily limit.
    const SK = 'el-gifts-sent-' + uid, sent = lsGet(SK, { d: 0, n: 0 }); if (sent.d !== day) { sent.d = day; sent.n = 0 }
    if (sent.n >= 5) throw fail('limit', 'אפשר לשלוח עד 5 מתנות ביום. נסו שוב מחר.');
    for (const d of [day, day + 1, day - 1]) for (let n = 0; n < 5; n++) {
      try { await F.setDoc(F.doc(fb.db, 'gifts', uid + '_' + d + '_' + n), data); sent.n++; lsSet(SK, sent); return true }
      catch (e) { if (e.code !== 'permission-denied') throw fail('save', authMessage(e)) }
    }
    // Every slot refused. If this browser sent fewer than 5 today, the server rules refused the gift (e.g. rules not published).
    if (sent.n < 5) { console.warn('gift: every gifts/ slot was refused by the security rules (published rules may be missing the gifts block)'); throw fail('rules', 'השרת לא אישר את שליחת המתנה. הנקודות לא ירדו. נסו שוב מאוחר יותר.') }
    throw fail('limit', 'אפשר לשלוח עד 5 מתנות ביום. נסו שוב מחר.');
  }
  // Live: calls cb(n) whenever the number of unclaimed gifts for me changes, so the popup shows at once.
  function watchGifts(cb) {
    if (!profile) return () => { };
    if (mode === 'local') {
      const me = giftMe(), h = e => { if (e.key === LS_GIFTS) cb(lsGet(LS_GIFTS, []).filter(g => g.to === me && !g.claimed).length) };
      addEventListener('storage', h); return () => removeEventListener('storage', h);
    }
    if (!fb || !uid) return () => { };
    const F = fb.F;
    return F.onSnapshot(F.query(F.collection(fb.db, 'gifts'), F.where('to', '==', uid), F.where('claimed', '==', false), F.limit(20)),
      s => cb(s.size), e => console.warn('gift watch', e && e.code));
  }
  // Words the site owner approved for this student's own weekly practice (userWords/<uid>, written by the owner only).
  async function myWords() {
    if (mode !== 'cloud' || !fb || !uid) return null;
    try { const snap = await fb.F.getDoc(fb.F.doc(fb.db, 'userWords', uid)); return snap.exists() ? snap.data() : null } catch (e) { return null }
  }

  // Tasks (text + double points, every day until a date) the site owner gave this student (userTasks/<uid>, written by the owner only).
  async function myTasks() {
    if (mode !== 'cloud' || !fb || !uid) return null;
    try { const snap = await fb.F.getDoc(fb.F.doc(fb.db, 'userTasks', uid)); return snap.exists() ? snap.data() : null } catch (e) { return null }
  }

  // Words a teacher (the league owner) assigned to the class: leagues/<code>.assign = {words:[{e,h}], t, until}
  async function leagueAssign() {
    if (mode !== 'cloud' || !fb || !uid || !profile) return [];
    const out = [];
    for (const code of (profile.leagues || []).slice(0, 10)) {
      try {
        const s = await fb.F.getDoc(fb.F.doc(fb.db, 'leagues', code)), a = s.exists() && s.data().assign;
        if (a && Array.isArray(a.words) && a.until > Date.now())
          a.words.slice(0, 60).forEach(w => { if (w && w.e && w.h) out.push({ e: String(w.e).slice(0, 40), h: String(w.h).slice(0, 60), t: a.t || 0, until: a.until }) });
      } catch (e) { }
    }
    return out;
  }

  async function claimGifts() {
    if (!profile) return [];
    const me = giftMe();
    if (mode === 'local') {
      const L = lsGet(LS_GIFTS, []), mine = L.filter(g => g.to === me && !g.claimed);
      if (mine.length) { mine.forEach(g => g.claimed = true); lsSet(LS_GIFTS, L) }
      return mine;
    }
    if (!fb || !uid) return [];
    const F = fb.F, got = [];
    const snap = await F.getDocs(F.query(F.collection(fb.db, 'gifts'), F.where('to', '==', uid), F.where('claimed', '==', false), F.limit(20)));
    for (const d of snap.docs) {
      try {
        const ok = await F.runTransaction(fb.db, async tx => { const s = await tx.get(d.ref); if (!s.exists() || s.data().claimed) return false; tx.update(d.ref, { claimed: true }); return true });
        if (ok) got.push(d.data());
      } catch (e) { console.warn('gift claim', e && e.code) }
    }
    return got;
  }

  /* ---------- player transfers between friends (offers/{id}) ----------
     The seller's bench player travels inside the offer. The buyer accepts (and pays) or declines; the seller's
     browser then settles: points in, or the player back on the bench, and marks the offer done. */
  const LS_OFFERS = 'el-offers-v1', offerSubs = new Set(), offersChanged = () => setTimeout(() => offerSubs.forEach(f => f()), 0);
  async function sendOffer(to, tn, pl, price) {
    if (!profile) throw fail('auth', 'צריך להתחבר קודם.');
    const me = giftMe();
    if (!to || to === me) throw fail('input', 'אי אפשר להציע שחקן לעצמכם.');
    price = Math.max(0, Math.min(2000, Math.round(+price || 0)));
    const data = { from: me, fn: String(profile.name).slice(0, 20), ft: String(profile.team || '').slice(0, 30), to, tn: String(tn || '').slice(0, 20),
      pl: { pos: pl.pos, num: pl.num | 0, name: String(pl.name).slice(0, 14), st: pl.st, cost: pl.cost | 0 }, price, status: 'open', done: false, t: Date.now() };
    if (mode === 'local') { const L = lsGet(LS_OFFERS, []); data.id = 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); L.push(data); lsSet(LS_OFFERS, L.slice(-100)); offersChanged(); return data.id }
    try { const ref = await fb.F.addDoc(fb.F.collection(fb.db, 'offers'), data); return ref.id }
    catch (e) { throw fail(e.code === 'permission-denied' ? 'rules' : 'save', e.code === 'permission-denied' ? 'השרת עוד לא מאפשר העברות שחקנים. השחקן נשאר אצלכם.' : authMessage(e)) }
  }
  // cb({incoming:[open offers to me], outgoing:[my offers not settled yet]})
  function watchOffers(cb) {
    if (!profile) return () => { };
    const me = giftMe();
    if (mode === 'local') {
      const fire = () => { const L = lsGet(LS_OFFERS, []); cb({ incoming: L.filter(o => o.to === me && o.status === 'open'), outgoing: L.filter(o => o.from === me && !o.done) }) };
      const h = e => { if (e.key === LS_OFFERS) fire() }; addEventListener('storage', h); offerSubs.add(fire); setTimeout(fire, 0);
      return () => { removeEventListener('storage', h); offerSubs.delete(fire) };
    }
    if (!fb || !uid) return () => { };
    const F = fb.F, st = { incoming: [], outgoing: [] }, send = () => cb({ incoming: st.incoming.slice(), outgoing: st.outgoing.slice() });
    const a = F.onSnapshot(F.query(F.collection(fb.db, 'offers'), F.where('to', '==', uid), F.where('status', '==', 'open'), F.limit(20)),
      s => { st.incoming = s.docs.map(d => ({ id: d.id, ...d.data() })); send() }, e => console.warn('offers in', e && e.code));
    const b = F.onSnapshot(F.query(F.collection(fb.db, 'offers'), F.where('from', '==', uid), F.where('done', '==', false), F.limit(20)),
      s => { st.outgoing = s.docs.map(d => ({ id: d.id, ...d.data() })); send() }, e => console.warn('offers out', e && e.code));
    return () => { a(); b() };
  }
  // The buyer answers. Returns false when the offer is no longer open (cancelled meanwhile).
  async function answerOffer(id, accept) {
    const status = accept ? 'accepted' : 'declined';
    if (mode === 'local') { const L = lsGet(LS_OFFERS, []), o = L.find(x => x.id === id); if (!o || o.status !== 'open') return false; o.status = status; lsSet(LS_OFFERS, L); offersChanged(); return true }
    const ref = fb.F.doc(fb.db, 'offers', id);
    return fb.F.runTransaction(fb.db, async tx => { const s = await tx.get(ref); if (!s.exists() || s.data().status !== 'open') return false; tx.update(ref, { status }); return true });
  }
  // The seller: cancel an open offer (true = cancelled, false = the buyer already answered), or mark an answered one done.
  async function closeOffer(id, cancel) {
    if (mode === 'local') { const L = lsGet(LS_OFFERS, []), o = L.find(x => x.id === id); if (!o || o.done) return false; if (cancel) { if (o.status !== 'open') return false; o.status = 'cancelled' } o.done = true; lsSet(LS_OFFERS, L); offersChanged(); return true }
    const ref = fb.F.doc(fb.db, 'offers', id);
    return fb.F.runTransaction(fb.db, async tx => { const s = await tx.get(ref); if (!s.exists()) return false; const d = s.data(); if (d.done) return false;
      if (cancel) { if (d.status !== 'open') return false; tx.update(ref, { status: 'cancelled', done: true }) } else { if (d.status === 'open') return false; tx.update(ref, { done: true }) }
      return true });
  }

  window.addEventListener('pagehide', () => { flushAll(); if (lobby.on && mode === 'cloud' && uid) fb.F.deleteDoc(fb.F.doc(fb.db, 'lobby', uid)).catch(() => { }) });
  return {
    init, signUp, signIn, signOut, pushCreds, googleStart, googleFinish, googleCancel, addPassword, deleteAccount, saveProfile, flushAll,
    createLeague, joinLeague, leaveLeague, getLeague, removeMember, listOpenLeagues, setLeaguePublic,
    myWords, myTasks, leagueAssign, ping, startPresence, stopPresence, watchLeague, createDuel, updateDuel, watchDuel, watchInvites, enterLobby, leaveLobby, watchLobby, onlineFriends, siteStats, leaderboard, periodKeys, rankOf, track, sendGift, claimGifts, watchGifts, sendOffer, watchOffers, answerOffer, closeOffer,
    createRecovery, changePassword, renewRecovery, recoverPassword,
    get inLobby() { return lobby.on },
    recent: () => lsGet(LS_RECENT, []),
    onMessage: f => listeners.push(f),
    get mode() { return mode }, get uid() { return uid }, get profile() { return profile }
  };
})();
