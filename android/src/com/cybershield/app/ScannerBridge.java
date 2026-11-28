package com.cybershield.app;

import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;

import java.io.OutputStream;

/**
 * The bridge the web UI talks to. Every method here is called from CyberShield's
 * own bundled assets only; the WebView never loads remote pages.
 */
public class ScannerBridge {

    private final Context ctx;

    public ScannerBridge(Context ctx) {
        this.ctx = ctx;
    }

    @JavascriptInterface
    public boolean isNative() {
        return true;
    }

    @JavascriptInterface
    public String version() {
        return "1.0";
    }

    /** Full scan; returns the JSON consumed by app.js. */
    @JavascriptInterface
    public String scan() {
        try {
            return Scanner.scanJson(ctx);
        } catch (Exception e) {
            return "{\"apps\":[],\"device\":null}";
        }
    }

    @JavascriptInterface
    public void uninstall(String pkg) {
        if (pkg == null || pkg.isEmpty()) return;
        try {
            Intent i = new Intent(Intent.ACTION_DELETE, Uri.parse("package:" + pkg));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception ignored) {
        }
    }

    @JavascriptInterface
    public void appInfo(String pkg) {
        if (pkg == null || pkg.isEmpty()) return;
        try {
            Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.parse("package:" + pkg));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception ignored) {
        }
    }

    /**
     * Saves a downloaded file (awareness card PNG, safety plan) into the phone's
     * Downloads folder. WebView has no download UI of its own, and blob: URLs
     * cannot be handed to an external downloader, so the bytes come through here.
     * Returns false on Android 9 and below; the web layer then falls back.
     */
    @JavascriptInterface
    public boolean saveFile(String base64Data, String fileName, String mime) {
        if (Build.VERSION.SDK_INT < 29 || base64Data == null || fileName == null) return false;
        Uri uri = null;
        try {
            byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
            ContentValues values = new ContentValues();
            values.put(MediaStore.MediaColumns.DISPLAY_NAME, fileName);
            values.put(MediaStore.MediaColumns.MIME_TYPE, mime == null ? "application/octet-stream" : mime);
            values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
            values.put(MediaStore.MediaColumns.IS_PENDING, 1);

            uri = ctx.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
            if (uri == null) return false;

            OutputStream out = ctx.getContentResolver().openOutputStream(uri);
            if (out == null) return false;
            out.write(bytes);
            out.close();

            values.clear();
            values.put(MediaStore.MediaColumns.IS_PENDING, 0);
            ctx.getContentResolver().update(uri, values, null, null);
            return true;
        } catch (Exception e) {
            if (uri != null) {
                try { ctx.getContentResolver().delete(uri, null, null); } catch (Exception ignored) { }
            }
            return false;
        }
    }

    @JavascriptInterface
    public void openSettings(String which) {
        String action = "android.settings.SETTINGS";
        if ("accessibility".equals(which)) {
            action = "android.settings.ACCESSIBILITY_SETTINGS";
        } else if ("admin".equals(which)) {
            action = "android.settings.DEVICE_ADMIN_SETTINGS";
        } else if ("notifications".equals(which)) {
            action = "android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS";
        } else if ("apps".equals(which)) {
            action = "android.settings.APPLICATION_SETTINGS";
        }

        try {
            Intent i = new Intent(action);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception e) {
            try {
                Intent fallback = new Intent(Settings.ACTION_SETTINGS);
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(fallback);
            } catch (Exception ignored) {
            }
        }
    }
}
