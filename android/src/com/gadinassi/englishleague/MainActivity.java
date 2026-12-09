package com.gadinassi.englishleague;

import android.app.Activity;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import org.json.JSONArray;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.ArrayList;
import java.util.Locale;

/* "ליגת האנגלית" for Android: the website in a fullscreen WebView.
   - Links to other sites (WhatsApp, mail, ...) open outside the app.
   - Android WebView has no speechSynthesis, so a small polyfill hands speech to Android's own TextToSpeech.
   - navigator.share goes to the Android share sheet.
   - The user agent carries "EnglishLeagueApp/1", which the site uses to hide ads and the "get the app" bar. */
public class MainActivity extends Activity {
    static final String HOST = "gadinassi.github.io";
    static final String HOME = "https://gadinassi.github.io/english-league/";
    WebView web;
    TextToSpeech tts;
    boolean ttsReady = false;

    static final String POLYFILL =
        "(function(){if(window.__elPoly)return;window.__elPoly=1;" +
        "if(!('speechSynthesis' in window)&&window.AndroidApp){" +
        " window.SpeechSynthesisUtterance=function(t){this.text=String(t||'');this.lang='en-US';this.rate=1;this.pitch=1;this.volume=1;this.voice=null};" +
        " window.speechSynthesis={speaking:false,pending:false,paused:false," +
        "  speak:function(u){AndroidApp.speak(u.text,u.lang||'en-US',+u.rate||1,+u.pitch||1)}," +
        "  cancel:function(){AndroidApp.stop()},pause:function(){},resume:function(){},getVoices:function(){return []}};" +
        " try{if(typeof render==='function'&&typeof UI!=='undefined'&&UI.view==='hub')render()}catch(e){}}" +
        "if(!navigator.share&&window.AndroidApp){navigator.share=function(d){d=d||{};AndroidApp.share([d.text,d.url].filter(Boolean).join('\\n'));return Promise.resolve()}}" +
        "})();";

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) { tts.setLanguage(Locale.US); ttsReady = true; }
        });

        web = new WebView(this);
        web.setBackgroundColor(0xFF23824A);
        // Android 15 draws apps edge to edge: keep the page clear of the status bar and the navigation bar
        android.widget.FrameLayout root = new android.widget.FrameLayout(this);
        root.setBackgroundColor(0xFF23824A);
        root.addView(web);
        root.setOnApplyWindowInsetsListener((v, ins) -> {
            v.setPadding(ins.getSystemWindowInsetLeft(), ins.getSystemWindowInsetTop(), ins.getSystemWindowInsetRight(), ins.getSystemWindowInsetBottom());
            return ins.consumeSystemWindowInsets();
        });
        setContentView(root);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setUserAgentString(s.getUserAgentString() + " EnglishLeagueApp/1");
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                String scheme = u.getScheme() == null ? "" : u.getScheme();
                if ((scheme.equals("https") || scheme.equals("http")) && HOST.equals(u.getHost())
                        && u.getPath() != null && u.getPath().startsWith("/english-league")
                        && !u.getPath().endsWith(".apk")) return false;
                openOutside(u);
                return true;
            }
            @Override
            public void onPageStarted(WebView v, String url, Bitmap fav) { v.evaluateJavascript(POLYFILL, null); }
            @Override
            public void onPageFinished(WebView v, String url) { v.evaluateJavascript(POLYFILL, null); }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) v.loadDataWithBaseURL(HOME, OFFLINE, "text/html", "utf-8", null);
            }
        });
        if (state != null) web.restoreState(state);
        else web.loadUrl(HOME);
    }

    static final String OFFLINE = "<!doctype html><html lang='he' dir='rtl'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
        "<body style='margin:0;font-family:sans-serif;background:#23824a;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center'>" +
        "<div><div style='font-size:64px'>⚽</div><h2>אין חיבור לאינטרנט</h2><p>ליגת האנגלית צריכה אינטרנט כדי לשמור את ההתקדמות.</p>" +
        "<button onclick=\"location.href='" + HOME + "'\" style='font-size:18px;padding:10px 26px;border:0;border-radius:12px;background:#f0a823;color:#10241a;font-weight:700'>לנסות שוב</button></div></body></html>";

    void openOutside(Uri u) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* nothing can open it */ }
    }

    class Bridge {
        @JavascriptInterface
        public void speak(String text, String lang, float rate, float pitch) {
            if (!ttsReady || text == null) return;
            Locale loc = lang != null && lang.toLowerCase().startsWith("en-gb") ? Locale.UK : Locale.US;
            tts.setLanguage(loc);
            tts.setSpeechRate(Math.max(.3f, Math.min(2f, rate)));
            tts.setPitch(Math.max(.5f, Math.min(2f, pitch)));
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "el");
        }
        // Schedule a notification at atMillis (wall clock). The same id replaces an earlier one.
        @JavascriptInterface
        public void notify(int id, String title, String text, double atMillis) {
            askPermission();
            Intent i = new Intent(MainActivity.this, NotifyReceiver.class).putExtra("id", id).putExtra("title", title).putExtra("text", text);
            PendingIntent pi = PendingIntent.getBroadcast(MainActivity.this, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            AlarmManager am = (AlarmManager) getSystemService(ALARM_SERVICE);
            long at = Math.max(System.currentTimeMillis() + 1000, (long) atMillis);
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        }
        @JavascriptInterface
        public void cancel(int id) {
            Intent i = new Intent(MainActivity.this, NotifyReceiver.class);
            PendingIntent pi = PendingIntent.getBroadcast(MainActivity.this, id, i, PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
            if (pi != null) ((AlarmManager) getSystemService(ALARM_SERVICE)).cancel(pi);
        }
        @JavascriptInterface
        public boolean canNotify() { return true; }
        // The installed versionCode, so the site can offer an update when a newer APK is published (app/version.json)
        @JavascriptInterface
        public int appVersion() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 0; }
        }
        // Speaking practice: listen once and answer through window.__elHeard(alternatives, error)
        @JavascriptInterface
        public void listen(String lang) { runOnUiThread(() -> startListen(lang == null ? "en-US" : lang)); }
        // Background gift/offer check while the app is closed (cleared with an empty uid)
        @JavascriptInterface
        public void setPush(String key, String project, String uid, String rt) {
            android.content.SharedPreferences sp = getSharedPreferences(GiftJob.PREFS, MODE_PRIVATE);
            if (uid == null || uid.isEmpty() || rt == null || rt.isEmpty()) { sp.edit().clear().apply(); GiftJob.cancel(MainActivity.this); return; }
            if (!uid.equals(sp.getString("uid", ""))) sp.edit().clear().apply();
            sp.edit().putString("key", key).putString("project", project).putString("uid", uid).putString("rt", rt).apply();
            askPermission();
            GiftJob.schedule(MainActivity.this);
        }
        @JavascriptInterface
        public void stop() { if (ttsReady) tts.stop(); }
        @JavascriptInterface
        public void share(String text) {
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType("text/plain");
            i.putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
            runOnUiThread(() -> startActivity(Intent.createChooser(i, "שיתוף")));
        }
    }

    SpeechRecognizer rec;
    String pendingLang = null;
    void heard(JSONArray alts, int err) {
        String js = "window.__elHeard&&window.__elHeard(" + (alts == null ? "null" : alts.toString()) + "," + (err == 0 ? "null" : String.valueOf(err)) + ")";
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }
    void startListen(String lang) {
        if (ttsReady) tts.stop();
        if (Build.VERSION.SDK_INT >= 23 && checkSelfPermission("android.permission.RECORD_AUDIO") != PackageManager.PERMISSION_GRANTED) {
            pendingLang = lang; requestPermissions(new String[]{"android.permission.RECORD_AUDIO"}, 8); return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { heard(null, 2); return; }
        if (rec != null) rec.destroy();
        rec = SpeechRecognizer.createSpeechRecognizer(this);
        rec.setRecognitionListener(new RecognitionListener() {
            public void onResults(Bundle b) {
                ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                JSONArray a = new JSONArray(); if (r != null) for (String s : r) a.put(s);
                heard(a, a.length() == 0 ? 1 : 0);
            }
            public void onError(int e) { heard(null, e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? 9 : 1); }
            public void onReadyForSpeech(Bundle b) {} public void onBeginningOfSpeech() {} public void onRmsChanged(float v) {}
            public void onBufferReceived(byte[] b) {} public void onEndOfSpeech() {} public void onPartialResults(Bundle b) {} public void onEvent(int t, Bundle b) {}
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang).putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        rec.startListening(i);
    }
    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        if (code == 8) {
            String l = pendingLang; pendingLang = null;
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED && l != null) startListen(l); else heard(null, 9);
        }
    }

    boolean asked = false;
    void askPermission() {
        if (asked || Build.VERSION.SDK_INT < 33) return;
        asked = true;
        runOnUiThread(() -> {
            if (checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7);
        });
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); if (web != null) web.saveState(out); }
    @Override
    protected void onPause() { super.onPause(); if (web != null) web.onPause(); if (ttsReady) tts.stop(); }
    @Override
    protected void onResume() { super.onResume(); if (web != null) web.onResume(); }
    @Override
    protected void onDestroy() { if (rec != null) rec.destroy(); if (tts != null) tts.shutdown(); if (web != null) web.destroy(); super.onDestroy(); }
}
