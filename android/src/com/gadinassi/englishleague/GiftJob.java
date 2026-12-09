package com.gadinassi.englishleague;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.util.HashSet;
import java.util.Set;

/* Every ~15 minutes, while the app is closed: asks Firestore (REST, with the student's own sign-in) whether a new gift
   or a transfer offer is waiting, and shows a notification for each new one. No server of our own is needed.
   The site hands over what this needs through AndroidApp.setPush(...) and clears it on logout. */
public class GiftJob extends JobService {
    static final int JOB = 41;
    static final String PREFS = "push";

    static void schedule(Context c) {
        JobScheduler js = c.getSystemService(JobScheduler.class);
        if (js == null) return;
        for (JobInfo j : js.getAllPendingJobs()) if (j.getId() == JOB) return;
        js.schedule(new JobInfo.Builder(JOB, new ComponentName(c, GiftJob.class))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(15 * 60 * 1000L).setPersisted(true).build());
    }
    static void cancel(Context c) { JobScheduler js = c.getSystemService(JobScheduler.class); if (js != null) js.cancel(JOB); }

    @Override
    public boolean onStartJob(JobParameters params) {
        new Thread(() -> {
            try { check(getApplicationContext()); } catch (Exception e) { /* try again next time */ }
            jobFinished(params, false);
        }).start();
        return true;
    }
    @Override
    public boolean onStopJob(JobParameters params) { return true; }

    static void check(Context c) throws Exception {
        SharedPreferences sp = c.getSharedPreferences(PREFS, MODE_PRIVATE);
        String key = sp.getString("key", null), project = sp.getString("project", null), uid = sp.getString("uid", null), rt = sp.getString("rt", null);
        if (key == null || project == null || uid == null || rt == null) return;
        // a fresh ID token from the saved refresh token
        JSONObject tok = new JSONObject(http("https://securetoken.googleapis.com/v1/token?key=" + URLEncoder.encode(key, "UTF-8"),
            "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(rt, "UTF-8"), "application/x-www-form-urlencoded", null));
        String id = tok.getString("id_token");
        if (tok.has("refresh_token")) sp.edit().putString("rt", tok.getString("refresh_token")).apply();
        String url = "https://firestore.googleapis.com/v1/projects/" + project + "/databases/(default)/documents:runQuery";
        Set<String> seen = new HashSet<>(sp.getStringSet("seen", new HashSet<>()));
        boolean first = !sp.getBoolean("primed", false);
        Set<String> now = new HashSet<>();
        int nGift = 0, nOffer = 0; String gFrom = "", oFrom = "", oName = "";
        JSONArray gifts = new JSONArray(http(url, query("gifts", uid, "claimed", new JSONObject().put("booleanValue", false)), "application/json", id));
        for (int i = 0; i < gifts.length(); i++) {
            JSONObject d = gifts.getJSONObject(i).optJSONObject("document"); if (d == null) continue;
            String name = d.getString("name"); now.add(name);
            if (!seen.contains(name)) { nGift++; gFrom = str(d, "fn"); }
        }
        JSONArray offers = new JSONArray(http(url, query("offers", uid, "status", new JSONObject().put("stringValue", "open")), "application/json", id));
        for (int i = 0; i < offers.length(); i++) {
            JSONObject d = offers.getJSONObject(i).optJSONObject("document"); if (d == null) continue;
            String name = d.getString("name"); now.add(name);
            if (!seen.contains(name)) {
                nOffer++; oFrom = str(d, "fn");
                JSONObject pl = d.getJSONObject("fields").optJSONObject("pl");
                JSONObject mv = pl == null ? null : pl.optJSONObject("mapValue");
                JSONObject fs = mv == null ? null : mv.optJSONObject("fields");
                JSONObject n = fs == null ? null : fs.optJSONObject("name");
                if (n != null) oName = n.optString("stringValue", "");
            }
        }
        // the first run after sign-in only learns what is already there: the app shows those itself
        if (!first) {
            if (nGift > 0) NotifyReceiver.show(c, 11, "🎁 קיבלתם מתנה!", nGift == 1 ? gFrom + " שלח לכם מתנה. היכנסו לפתוח אותה." : "מחכות לכם " + nGift + " מתנות חדשות.");
            if (nOffer > 0) NotifyReceiver.show(c, 12, "🤝 הצעה חדשה", nOffer == 1 ? oFrom + " מציע לכם את " + oName + "." : "מחכות לכם " + nOffer + " הצעות חדשות.");
        }
        sp.edit().putStringSet("seen", now).putBoolean("primed", true).apply();
    }

    static String str(JSONObject d, String f) throws Exception {
        JSONObject v = d.getJSONObject("fields").optJSONObject(f);
        return v == null ? "" : v.optString("stringValue", "");
    }
    static String query(String coll, String uid, String field, JSONObject value) throws Exception {
        JSONArray filters = new JSONArray()
            .put(new JSONObject().put("fieldFilter", new JSONObject().put("field", new JSONObject().put("fieldPath", "to")).put("op", "EQUAL").put("value", new JSONObject().put("stringValue", uid))))
            .put(new JSONObject().put("fieldFilter", new JSONObject().put("field", new JSONObject().put("fieldPath", field)).put("op", "EQUAL").put("value", value)));
        JSONObject sq = new JSONObject().put("from", new JSONArray().put(new JSONObject().put("collectionId", coll)))
            .put("where", new JSONObject().put("compositeFilter", new JSONObject().put("op", "AND").put("filters", filters))).put("limit", 20);
        return new JSONObject().put("structuredQuery", sq).toString();
    }
    static String http(String url, String body, String type, String bearer) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(15000); h.setReadTimeout(15000); h.setRequestMethod("POST"); h.setDoOutput(true);
        h.setRequestProperty("Content-Type", type);
        if (bearer != null) h.setRequestProperty("Authorization", "Bearer " + bearer);
        try (OutputStream o = h.getOutputStream()) { o.write(body.getBytes("UTF-8")); }
        int code = h.getResponseCode();
        InputStream in = code < 400 ? h.getInputStream() : h.getErrorStream();
        ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
        while (in != null && (n = in.read(buf)) > 0) b.write(buf, 0, n);
        if (code >= 400) throw new Exception("HTTP " + code);
        return b.toString("UTF-8");
    }
}
