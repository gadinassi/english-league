package com.gadinassi.englishleague;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/* Shows a notification that the site scheduled earlier through AndroidApp.notify(...), even when the app is closed. */
public class NotifyReceiver extends BroadcastReceiver {
    static final String CHANNEL = "el-main";

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = c.getSystemService(NotificationManager.class);
            if (nm.getNotificationChannel(CHANNEL) == null)
                nm.createNotificationChannel(new NotificationChannel(CHANNEL, "ליגת האנגלית", NotificationManager.IMPORTANCE_DEFAULT));
        }
    }

    @Override
    public void onReceive(Context c, Intent in) { show(c, in.getIntExtra("id", 1), in.getStringExtra("title"), in.getStringExtra("text")); }

    static void show(Context c, int id, String title, String text) {
        channel(c);
        Intent open = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, id, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CHANNEL) : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat).setColor(0xFF23824A)
         .setContentTitle(title).setContentText(text)
         .setStyle(new Notification.BigTextStyle().bigText(text))
         .setAutoCancel(true).setContentIntent(pi);
        try { c.getSystemService(NotificationManager.class).notify(id, b.build()); } catch (SecurityException e) { /* notifications are off */ }
    }
}
