package com.gadinassi.englishleague;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* After a restart: keep the background gift check going if the student is signed in. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        if (c.getSharedPreferences(GiftJob.PREFS, Context.MODE_PRIVATE).getString("rt", null) != null) GiftJob.schedule(c);
    }
}
