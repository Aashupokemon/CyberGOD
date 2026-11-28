package com.cybershield.app;

import android.accessibilityservice.AccessibilityServiceInfo;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.InstallSourceInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.os.Build;
import android.view.accessibility.AccessibilityManager;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Collects the signals the web UI scores:
 *  - apps with no launcher icon, or a launcher icon that has been disabled
 *  - apps installed from outside a known store
 *  - apps holding SMS / contacts / overlay / install-packages permissions
 *  - apps enabled as accessibility services, device admins or notification listeners
 *  - debuggable builds
 *
 * It is a visibility and permission audit, not a virus scanner: it never reads
 * other apps' code or data, and nothing leaves the device.
 */
public final class Scanner {

    private Scanner() {
    }

    private static final String[] WATCH_PERMISSIONS = {
            "android.permission.READ_SMS",
            "android.permission.RECEIVE_SMS",
            "android.permission.SEND_SMS",
            "android.permission.READ_CONTACTS",
            "android.permission.SYSTEM_ALERT_WINDOW",
            "android.permission.REQUEST_INSTALL_PACKAGES"
    };

    public static String scanJson(Context ctx) {
        PackageManager pm = ctx.getPackageManager();

        // ---- launcher visibility (including disabled components) ----
        Set<String> launcherAny = new HashSet<>();
        Set<String> launcherEnabled = new HashSet<>();

        Intent launcher = new Intent(Intent.ACTION_MAIN);
        launcher.addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> resolved = pm.queryIntentActivities(
                launcher, PackageManager.MATCH_DISABLED_COMPONENTS);

        if (resolved != null) {
            for (ResolveInfo ri : resolved) {
                if (ri.activityInfo == null || ri.activityInfo.applicationInfo == null) continue;
                String pkg = ri.activityInfo.applicationInfo.packageName;
                launcherAny.add(pkg);

                int setting;
                try {
                    setting = pm.getComponentEnabledSetting(
                            new ComponentName(pkg, ri.activityInfo.name));
                } catch (Exception e) {
                    setting = PackageManager.COMPONENT_ENABLED_STATE_DEFAULT;
                }
                boolean on = setting == PackageManager.COMPONENT_ENABLED_STATE_ENABLED
                        || (setting == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT
                        && ri.activityInfo.enabled);
                if (on) launcherEnabled.add(pkg);
            }
        }

        // ---- accessibility services ----
        Set<String> accessibility = new HashSet<>();
        AccessibilityManager am =
                (AccessibilityManager) ctx.getSystemService(Context.ACCESSIBILITY_SERVICE);
        if (am != null) {
            List<AccessibilityServiceInfo> enabled =
                    am.getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK);
            if (enabled != null) {
                for (AccessibilityServiceInfo info : enabled) {
                    if (info.getResolveInfo() != null && info.getResolveInfo().serviceInfo != null) {
                        accessibility.add(info.getResolveInfo().serviceInfo.packageName);
                    }
                }
            }
        }

        // ---- device admins ----
        Set<String> admins = new HashSet<>();
        DevicePolicyManager dpm =
                (DevicePolicyManager) ctx.getSystemService(Context.DEVICE_POLICY_SERVICE);
        if (dpm != null) {
            List<ComponentName> active = dpm.getActiveAdmins();
            if (active != null) {
                for (ComponentName cn : active) admins.add(cn.getPackageName());
            }
        }

        // ---- notification listeners ----
        // Settings.Secure holds a colon-separated list of flattened ComponentNames.
        Set<String> listeners = new HashSet<>();
        try {
            String flat = android.provider.Settings.Secure.getString(
                    ctx.getContentResolver(), "enabled_notification_listeners");
            if (flat != null && !flat.isEmpty()) {
                for (String entry : flat.split(":")) {
                    if (entry.isEmpty()) continue;
                    ComponentName cn = ComponentName.unflattenFromString(entry);
                    if (cn != null) listeners.add(cn.getPackageName());
                }
            }
        } catch (Exception ignored) {
        }

        // ---- installed apps ----
        List<ApplicationInfo> installed;
        if (Build.VERSION.SDK_INT >= 33) {
            installed = pm.getInstalledApplications(PackageManager.ApplicationInfoFlags.of(0));
        } else {
            installed = pm.getInstalledApplications(0);
        }
        int total = installed != null ? installed.size() : 0;

        StringBuilder sb = new StringBuilder(32768);
        sb.append("{\"device\":{\"model\":").append(quote(Build.MANUFACTURER + " " + Build.MODEL))
                .append(",\"release\":").append(quote(Build.VERSION.RELEASE))
                .append(",\"apps\":").append(total)
                .append("},\"apps\":[");

        boolean first = true;
        if (installed != null) {
            for (ApplicationInfo ai : installed) {
                boolean system = (ai.flags & ApplicationInfo.FLAG_SYSTEM) != 0
                        || (ai.flags & ApplicationInfo.FLAG_UPDATED_SYSTEM_APP) != 0;
                String pkg = ai.packageName;
                if (pkg.equals(ctx.getPackageName())) continue;

                boolean isAccessibility = accessibility.contains(pkg);
                boolean isAdmin = admins.contains(pkg);
                boolean isListener = listeners.contains(pkg);

                // System apps are noise unless they hold special access.
                if (system && !isAccessibility && !isAdmin && !isListener) continue;

                boolean debuggable = (ai.flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
                boolean hasLauncher = launcherAny.contains(pkg);
                boolean launcherOn = launcherEnabled.contains(pkg);

                List<String> perms = new ArrayList<>();
                if (!system) {
                    try {
                        String[] requested = pm.getPackageInfo(pkg, PackageManager.GET_PERMISSIONS)
                                .requestedPermissions;
                        if (requested != null) {
                            for (String req : requested) {
                                for (String watch : WATCH_PERMISSIONS) {
                                    if (watch.equals(req)) {
                                        perms.add(req);
                                        break;
                                    }
                                }
                            }
                        }
                    } catch (Exception ignored) {
                        // package vanished mid-scan, or permission read refused
                    }
                }

                String installer = null;
                try {
                    if (Build.VERSION.SDK_INT >= 30) {
                        InstallSourceInfo info = pm.getInstallSourceInfo(pkg);
                        installer = info != null ? info.getInstallingPackageName() : null;
                    } else {
                        installer = pm.getInstallerPackageName(pkg);
                    }
                } catch (Exception ignored) {
                }

                if (!first) sb.append(',');
                first = false;

                sb.append("{\"label\":").append(quote(String.valueOf(pm.getApplicationLabel(ai))))
                        .append(",\"pkg\":").append(quote(pkg))
                        .append(",\"system\":").append(system)
                        .append(",\"noLauncher\":").append(!hasLauncher)
                        .append(",\"hiddenLauncher\":").append(hasLauncher && !launcherOn)
                        .append(",\"sideloaded\":").append(isSideloaded(installer))
                        .append(",\"debuggable\":").append(debuggable)
                        .append(",\"accessibility\":").append(isAccessibility)
                        .append(",\"admin\":").append(isAdmin)
                        .append(",\"notifListener\":").append(isListener)
                        .append(",\"perms\":[");

                for (int i = 0; i < perms.size(); i++) {
                    if (i > 0) sb.append(',');
                    sb.append(quote(perms.get(i)));
                }
                sb.append("]}");
            }
        }

        sb.append("]}");
        return sb.toString();
    }

    private static boolean isSideloaded(String installer) {
        if (installer == null || installer.trim().isEmpty()) return true;
        return !(installer.equals("com.android.vending")
                || installer.equals("com.google.android.feedback")
                || installer.startsWith("com.sec.android.app.samsungapps")
                || installer.equals("com.amazon.venezia")
                || installer.equals("com.huawei.appmarket")
                || installer.equals("com.xiaomi.mipicks")
                || installer.equals("com.oppo.market")
                || installer.equals("com.heytap.market"));
    }

    private static String quote(String value) {
        if (value == null) return "null";
        StringBuilder out = new StringBuilder(value.length() + 2);
        out.append('"');
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            switch (c) {
                case '"': out.append("\\\""); break;
                case '\\': out.append("\\\\"); break;
                case '\n': out.append("\\n"); break;
                case '\r': out.append("\\r"); break;
                case '\t': out.append("\\t"); break;
                default:
                    if (c < 0x20) out.append(String.format("\\u%04x", (int) c));
                    else out.append(c);
            }
        }
        out.append('"');
        return out.toString();
    }
}
