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
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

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
    protected void onDestroy() { if (tts != null) tts.shutdown(); if (web != null) web.destroy(); super.onDestroy(); }
}
