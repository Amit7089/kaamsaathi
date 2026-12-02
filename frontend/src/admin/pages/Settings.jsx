
import { useEffect, useState } from "react";
import {
  Settings,
  User,
  Globe,
  Bell,
  ShieldCheck,
  Save,
  Lock,
  CheckCircle,
  Loader2,
} from "lucide-react";

const API = "https://kaamsaathi-17md.onrender.com/api";

const DEFAULT_SETTINGS = {
  websiteName: "KaamSaathi",
  tagline: "काम आपका, साथी हमारा!",
  supportEmail: "support@kaamsaathi.in",
  supportMobile: "",
  maintenance: false,
};

const DEFAULT_NOTIFICATIONS = {
  newBooking: true,
  newUser: true,
  newProvider: true,
  emailNotification: true,
};

const inputClass =
  "w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition";

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("general");

  const [general, setGeneral] = useState(DEFAULT_SETTINGS);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [notifications, setNotifications] = useState(
    DEFAULT_NOTIFICATIONS
  );

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("kaamsaathi_admin_token");

  const tabs = [
    { id: "general", label: "General Settings", icon: Globe },
    { id: "profile", label: "Admin Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: ShieldCheck },
  ];

  // API REQUEST HELPER
  const request = async (url, options = {}) => {
    if (!token) {
      throw new Error("Admin login required. Please login again.");
    }

    const response = await fetch(`${API}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message || `Request failed with status ${response.status}`
      );
    }

    return data;
  };

  // LOAD SETTINGS AND ADMIN PROFILE
  useEffect(() => {
    let active = true;

    const loadSettings = async () => {
      try {
        if (!token) {
          throw new Error("Admin login required. Please login again.");
        }

        const [settingsData, profileData] = await Promise.all([
          request("/admin/settings"),
          request("/admin/me"),
        ]);

        if (!active) return;

        const settings = settingsData.settings || {};
        const admin = profileData.admin || {};

        setGeneral({
          websiteName: settings.websiteName ?? DEFAULT_SETTINGS.websiteName,
          tagline: settings.tagline ?? DEFAULT_SETTINGS.tagline,
          supportEmail:
            settings.supportEmail ?? DEFAULT_SETTINGS.supportEmail,
          supportMobile: settings.supportMobile ?? "",
          maintenance: settings.maintenance ?? false,
        });

        setNotifications({
          ...DEFAULT_NOTIFICATIONS,
          ...(settings.notifications || {}),
        });

        setProfile({
          name: admin.name || "",
          email: admin.email || "",
          mobile: admin.mobile || "",
        });
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  // MESSAGE HANDLERS
  const showSuccess = (text) => {
    setMessage(text);
    setError("");
  };

  const showError = (text) => {
    setError(text);
    setMessage("");
  };

  // SAVE GENERAL SETTINGS
  const saveGeneral = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const data = await request("/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(general),
      });

      showSuccess(data.message || "Website settings saved successfully.");
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // UPDATE ADMIN PROFILE
  const saveProfile = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const data = await request("/admin/profile", {
        method: "PATCH",
        body: JSON.stringify(profile),
      });

      if (data.admin) {
        setProfile({
          name: data.admin.name || "",
          email: data.admin.email || "",
          mobile: data.admin.mobile || "",
        });
      }

      showSuccess(data.message || "Admin profile updated successfully.");
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // SAVE NOTIFICATION SETTINGS
  const saveNotifications = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const data = await request("/admin/settings", {
        method: "PATCH",
        body: JSON.stringify({ notifications }),
      });

      showSuccess(data.message || "Notification preferences saved.");
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // CHANGE ADMIN PASSWORD
  const changePassword = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      if (
        !password.currentPassword ||
        !password.newPassword ||
        !password.confirmPassword
      ) {
        throw new Error("Please fill all password fields.");
      }

      if (password.newPassword.length < 8) {
        throw new Error("New password must be at least 8 characters.");
      }

      if (password.newPassword !== password.confirmPassword) {
        throw new Error("New password and confirm password do not match.");
      }

      const data = await request("/admin/change-password", {
        method: "PATCH",
        body: JSON.stringify(password),
      });

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      showSuccess(
        data.message || "Password changed successfully. Please login again."
      );
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // TOGGLE COMPONENT
  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full relative transition ${
        checked ? "bg-green-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
          checked ? "left-7" : "left-1"
        }`}
      />
    </button>
  );

  // INPUT FIELD COMPONENT
  const Field = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder = "",
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-64 flex items-center justify-center gap-3 text-green-700">
        <Loader2 size={24} className="animate-spin" />
        <span className="font-semibold">Loading Settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-950 via-green-800 to-green-700 rounded-3xl p-6 md:p-8 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
            <Settings size={24} />
          </div>
          <span className="text-sm text-green-100">
            Admin Control Panel
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold">
          Settings & Configuration
        </h1>

        <p className="text-green-100 text-sm mt-2">
          Manage your KaamSaathi website and administrator account.
        </p>
      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex items-center gap-3">
          <CheckCircle size={20} />
          <span className="text-sm font-semibold">{message}</span>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <div className="bg-white border border-gray-100 rounded-2xl p-3 h-fit shadow-sm">
          <div className="p-3 mb-2">
            <h3 className="font-bold text-gray-800">Settings Menu</h3>
            <p className="text-xs text-gray-400 mt-1">
              Manage your preferences
            </p>
          </div>

          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMessage("");
                  setError("");
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold mb-1 transition ${
                  activeTab === tab.id
                    ? "bg-green-700 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* MAIN CONTENT */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-5 md:p-8 shadow-sm">

          {/* GENERAL SETTINGS */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  General Settings
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Website की Basic Information Manage करें।
                </p>
              </div>

              <Field
                label="Website Name"
                value={general.websiteName}
                onChange={(e) =>
                  setGeneral({ ...general, websiteName: e.target.value })
                }
              />

              <Field
                label="Website Tagline"
                value={general.tagline}
                onChange={(e) =>
                  setGeneral({ ...general, tagline: e.target.value })
                }
              />

              <Field
                label="Support Email"
                type="email"
                value={general.supportEmail}
                onChange={(e) =>
                  setGeneral({ ...general, supportEmail: e.target.value })
                }
              />

              <Field
                label="Support Mobile"
                value={general.supportMobile}
                onChange={(e) =>
                  setGeneral({ ...general, supportMobile: e.target.value })
                }
                placeholder="Enter support mobile number"
              />

              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-orange-50 border border-orange-100">
                <div>
                  <h3 className="font-bold text-gray-800">
                    Maintenance Mode
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Enable or disable the maintenance setting.
                  </p>
                </div>

                <Toggle
                  checked={general.maintenance}
                  onChange={(value) =>
                    setGeneral({ ...general, maintenance: value })
                  }
                />
              </div>

              <button
                type="button"
                onClick={saveGeneral}
                disabled={saving}
                className="bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}

          {/* ADMIN PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Admin Profile
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Admin Account Information Update करें।
                </p>
              </div>

              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-green-700 text-white text-2xl font-bold flex items-center justify-center">
                  {profile.name.charAt(0).toUpperCase() || "A"}
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    {profile.name || "Administrator"}
                  </h3>
                  <p className="text-sm text-gray-500">Super Admin</p>
                </div>
              </div>

              <Field
                label="Admin Name"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
              />

              <Field
                label="Admin Email"
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
              />

              <Field
                label="Mobile Number"
                value={profile.mobile}
                onChange={(e) =>
                  setProfile({ ...profile, mobile: e.target.value })
                }
              />

              <button
                type="button"
                onClick={saveProfile}
                disabled={saving}
                className="bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                {saving ? "Updating..." : "Update Profile"}
              </button>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Notification Preferences
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  अपनी Notification Preferences Manage करें।
                </p>
              </div>

              {[
                {
                  id: "newBooking",
                  title: "New Booking Alerts",
                  desc: "नई Booking आने पर Notification",
                },
                {
                  id: "newUser",
                  title: "New User Registration",
                  desc: "नया Customer Register होने पर Notification",
                },
                {
                  id: "newProvider",
                  title: "New Provider Registration",
                  desc: "नया Service Provider Register होने पर Notification",
                },
                {
                  id: "emailNotification",
                  title: "Email Notifications",
                  desc: "Email Notification Preference",
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center gap-4 border-b border-gray-100 pb-5"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.desc}
                    </p>
                  </div>

                  <Toggle
                    checked={notifications[item.id]}
                    onChange={(value) =>
                      setNotifications({
                        ...notifications,
                        [item.id]: value,
                      })
                    }
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={saveNotifications}
                disabled={saving}
                className="bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                {saving ? "Saving..." : "Save Preferences"}
              </button>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <form onSubmit={changePassword} className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Security Settings
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Admin Account Password Change करें।
                </p>
              </div>

              <Field
                label="Current Password"
                type="password"
                value={password.currentPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    currentPassword: e.target.value,
                  })
                }
              />

              <Field
                label="New Password (Minimum 8 Characters)"
                type="password"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPassword: e.target.value,
                  })
                }
              />

              <Field
                label="Confirm New Password"
                type="password"
                value={password.confirmPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    confirmPassword: e.target.value,
                  })
                }
              />

              <button
                type="submit"
                disabled={saving}
                className="bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Lock size={18} />
                )}
                {saving ? "Updating..." : "Change Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
