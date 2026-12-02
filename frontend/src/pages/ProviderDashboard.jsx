
import { useEffect, useState, useCallback } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  IndianRupee,
  User,
  LogOut,
  Menu,
  X,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Briefcase,
  TrendingUp,
  RefreshCw,
  Bell,
  BellRing,
  CheckCheck,
  Check,
  Trash2,
  Save,
  Edit3,
  AlertCircle,
  BadgeCheck,
} from "lucide-react";

import { logoutUser } from "../utils/auth";

const API = "https://kaamsaathi-17md.onrender.com/api";

// Customer mobile number helper
const getCustomerContact = (mobile) => {
  const digits = String(mobile || "").replace(/\D/g, "");

  if (digits.length === 10) {
    return {
      phone: digits,
      whatsapp: `91${digits}`,
    };
  }

  if (digits.length === 12 && digits.startsWith("91")) {
    return {
      phone: `+${digits}`,
      whatsapp: digits,
    };
  }

  return null;
};

const ProviderDashboard = () => {
  let savedUser = null;

  try {
    savedUser = JSON.parse(
      localStorage.getItem("kaamsaathi_user") || "null"
    );
  } catch {
    savedUser = null;
  }

  const token = localStorage.getItem("kaamsaathi_token");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Booking states
  const [bookings, setBookings] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [updatingBooking, setUpdatingBooking] = useState("");

  const [bookingFilter, setBookingFilter] = useState("all");

  // Notification states
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");

  // Provider profile
  const [provider, setProvider] = useState({
    name: savedUser?.name || "Service Provider",
    mobile: savedUser?.mobile || "",
    village: savedUser?.village || "",
    service: savedUser?.service || "",
    experience: savedUser?.experience ?? 0,
    price: savedUser?.startingPrice ?? 0,
    description: savedUser?.description || "",
    isVerified: savedUser?.isVerified ?? false,
    verificationStatus: savedUser?.verificationStatus || "pending",
  });

  const [profileForm, setProfileForm] = useState({
    name: savedUser?.name || "",
    mobile: savedUser?.mobile || "",
    village: savedUser?.village || "",
    service: savedUser?.service || "",
    experience: savedUser?.experience ?? 0,
    startingPrice: savedUser?.startingPrice ?? 0,
    description: savedUser?.description || "",
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [verificationLoading, setVerificationLoading] = useState(false);

  // Save latest user in local storage
  const saveUserLocally = (user) => {
    try {
      const currentUser = JSON.parse(
        localStorage.getItem("kaamsaathi_user") || "{}"
      );

      localStorage.setItem(
        "kaamsaathi_user",
        JSON.stringify({
          ...currentUser,
          ...user,
        })
      );
    } catch (error) {
      console.error("Local User Update Error:", error);
    }
  };

  // Apply latest provider data
  const applyProviderData = (user, updateForm = false) => {
    if (!user) return;

    const updatedProvider = {
      name: user.name || "",
      mobile: user.mobile || "",
      village: user.village || "",
      service: user.service || "",
      experience: user.experience ?? 0,
      price: user.startingPrice ?? 0,
      description: user.description || "",
      isVerified: user.isVerified ?? false,
      verificationStatus: user.verificationStatus || "pending",
    };

    setProvider(updatedProvider);

    if (updateForm) {
      setProfileForm({
        name: updatedProvider.name,
        mobile: updatedProvider.mobile,
        village: updatedProvider.village,
        service: updatedProvider.service,
        experience: updatedProvider.experience,
        startingPrice: updatedProvider.price,
        description: updatedProvider.description,
      });
    }

    saveUserLocally(user);
  };

  // Fetch latest provider profile
  const fetchCurrentProvider = useCallback(async (showLoader = false) => {
    try {
      if (!token) return;

      if (showLoader) {
        setVerificationLoading(true);
      }

      const response = await fetch(`${API}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Latest Profile लोड नहीं हो पाई।"
        );
      }

      if (data.user?.role !== "provider") {
        throw new Error("Provider Account नहीं मिला।");
      }

      applyProviderData(data.user, false);
    } catch (error) {
      console.error("Latest Provider Profile Error:", error);
    } finally {
      setVerificationLoading(false);
    }
  }, [token]);

  // Fetch provider bookings
  const fetchBookings = async () => {
    try {
      if (!token) return;

      setBookingLoading(true);
      setBookingError("");

      const response = await fetch(`${API}/bookings/provider`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "बुकिंग लोड नहीं हो पाई।"
        );
      }

      setBookings(data.bookings || []);
    } catch (error) {
      console.error("Provider Bookings Error:", error);
      setBookingError(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  // Fetch notifications
  const fetchNotifications = async (showLoader = false) => {
    try {
      if (!token) return;

      if (showLoader) {
        setNotificationLoading(true);
      }

      setNotificationError("");

      const response = await fetch(`${API}/notifications`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "सूचनाएँ लोड नहीं हो सकीं।"
        );
      }

      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (error) {
      console.error("Notifications Error:", error);
      setNotificationError(error.message);
    } finally {
      setNotificationLoading(false);
    }
  };

  // Hindi notification text
  const getHindiNotification = (notification) => {
    const messages = {
      new_booking: {
        title: "नई बुकिंग मिली है",
        message:
          "आपको एक नई सर्विस बुकिंग मिली है। कृपया बुकिंग की जानकारी देखकर अनुरोध स्वीकार या अस्वीकार करें।",
      },
      booking_accepted: {
        title: "बुकिंग स्वीकार हुई",
        message:
          "आपकी सर्विस बुकिंग प्रोवाइडर द्वारा स्वीकार कर ली गई है।",
      },
      booking_rejected: {
        title: "बुकिंग अस्वीकार हुई",
        message:
          "आपकी सर्विस बुकिंग प्रोवाइडर द्वारा अस्वीकार कर दी गई है।",
      },
      booking_completed: {
        title: "काम पूरा हो गया",
        message: "आपकी बुक की गई सर्विस पूरी हो गई है।",
      },
      booking_cancelled: {
        title: "बुकिंग रद्द हुई",
        message: "ग्राहक ने अपनी बुकिंग रद्द कर दी है।",
      },
      general: {
        title: "नई सूचना",
        message: notification.message || "आपके लिए एक नई सूचना है।",
      },
    };

    return messages[notification.type] || messages.general;
  };

  // Mark one notification as read
  const markAsRead = async (notificationId) => {
    try {
      const response = await fetch(
        `${API}/notifications/${notificationId}/read`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "सूचना अपडेट नहीं हुई।");
      }

      const notification = notifications.find(
        (item) => item._id === notificationId
      );

      setNotifications((prev) =>
        prev.map((item) =>
          item._id === notificationId
            ? { ...item, isRead: true }
            : item
        )
      );

      if (notification && !notification.isRead) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      const response = await fetch(
        `${API}/notifications/read-all`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "सूचनाएँ अपडेट नहीं हुईं।");
      }

      setNotifications((prev) =>
        prev.map((item) => ({ ...item, isRead: true }))
      );

      setUnreadCount(0);
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete notification
  const deleteNotification = async (notificationId) => {
    try {
      const notification = notifications.find(
        (item) => item._id === notificationId
      );

      const response = await fetch(
        `${API}/notifications/${notificationId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "सूचना डिलीट नहीं हुई।");
      }

      setNotifications((prev) =>
        prev.filter((item) => item._id !== notificationId)
      );

      if (notification && !notification.isRead) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Notification click
  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await markAsRead(notification._id);
    }

    setNotificationOpen(false);
    setActiveTab("bookings");
  };

  // Initial load + auto refresh
  useEffect(() => {
    fetchCurrentProvider();
    fetchBookings();
    fetchNotifications(true);

    const interval = setInterval(() => {
      fetchNotifications();
      fetchCurrentProvider();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchCurrentProvider]);

  // Update booking status
  const updateBooking = async (bookingId, status) => {
    try {
      setUpdatingBooking(bookingId);

      const response = await fetch(
        `${API}/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "बुकिंग का स्टेटस अपडेट नहीं हुआ।"
        );
      }

      await Promise.all([
        fetchBookings(),
        fetchNotifications(),
      ]);

      const statusMessages = {
        accepted: "बुकिंग सफलतापूर्वक स्वीकार कर ली गई!",
        rejected: "बुकिंग अस्वीकार कर दी गई।",
        completed: "काम पूरा होने की जानकारी अपडेट हो गई!",
      };

      alert(statusMessages[status] || "बुकिंग अपडेट हो गई!");
    } catch (error) {
      console.error("Update Booking Error:", error);
      alert(error.message);
    } finally {
      setUpdatingBooking("");
    }
  };

  // Profile input change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setProfileError("");
    setProfileSuccess("");
  };

  // Reset profile form
  const resetProfileForm = () => {
    setProfileForm({
      name: provider.name || "",
      mobile: provider.mobile || "",
      village: provider.village || "",
      service: provider.service || "",
      experience: provider.experience ?? 0,
      startingPrice: provider.price ?? 0,
      description: provider.description || "",
    });

    setProfileError("");
    setProfileSuccess("");
  };

  // Update provider profile
  const updateProviderProfile = async (e) => {
    e.preventDefault();

    try {
      setProfileLoading(true);
      setProfileError("");
      setProfileSuccess("");

      if (!token) {
        throw new Error(
          "आपका Login Session समाप्त हो गया है। दोबारा Login करें।"
        );
      }

      const response = await fetch(
        `${API}/auth/provider-profile`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: profileForm.name.trim(),
            mobile: profileForm.mobile.trim(),
            village: profileForm.village.trim(),
            service: profileForm.service.trim(),
            experience: Number(profileForm.experience),
            startingPrice: Number(profileForm.startingPrice),
            description: profileForm.description.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Profile अपडेट नहीं हो पाई।"
        );
      }

      applyProviderData(data.user, true);

      setProfileSuccess(
        data.message || "Profile सफलतापूर्वक अपडेट हो गई।"
      );
    } catch (error) {
      console.error("Update Provider Profile Error:", error);
      setProfileError(error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  // Booking statistics
  const pending = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const accepted = bookings.filter(
    (booking) => booking.status === "accepted"
  ).length;

  const completed = bookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  const rejected = bookings.filter(
    (booking) => booking.status === "rejected"
  ).length;

  const cancelled = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  const totalEarnings = bookings
    .filter((booking) => booking.status === "completed")
    .reduce(
      (total, booking) => total + Number(booking.price || 0),
      0
    );

  const bookingFilters = [
    { id: "all", label: "सभी बुकिंग" },
    { id: "pending", label: "Pending" },
    { id: "accepted", label: "Accepted" },
    { id: "completed", label: "Completed" },
    { id: "rejected", label: "Rejected" },
    { id: "cancelled", label: "Cancelled" },
  ];

  const getBookingCount = (status) => {
    if (status === "all") return bookings.length;

    return bookings.filter(
      (booking) => booking.status === status
    ).length;
  };

  const filteredBookings =
    bookingFilter === "all"
      ? bookings
      : bookings.filter(
          (booking) => booking.status === bookingFilter
        );

  const statusStyle = {
    pending: "bg-orange-100 text-orange-700",
    accepted: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  const statusLabel = {
    pending: "लंबित",
    accepted: "स्वीकार की गई",
    completed: "पूरी हुई",
    rejected: "अस्वीकार",
    cancelled: "रद्द",
  };

  const verificationLabel = {
    pending: "Verification लंबित है",
    verified: "सत्यापित प्रोवाइडर",
    rejected: "Verification अस्वीकार हुई",
  };

  const verificationStyle = {
    pending: "bg-orange-50 text-orange-700 border-orange-200",
    verified: "bg-green-50 text-green-700 border-green-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "bookings",
      label: "बुकिंग हिस्ट्री",
      icon: CalendarDays,
    },
    {
      id: "earnings",
      label: "मेरी कमाई",
      icon: IndianRupee,
    },
    {
      id: "services",
      label: "मेरी सर्विस",
      icon: Briefcase,
    },
    {
      id: "profile",
      label: "मेरी प्रोफाइल",
      icon: User,
    },
  ];

  // Date format
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatNotificationDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("hi-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Verification badge
  const renderVerificationBadge = () => (
    <div
      className={`inline-flex items-center gap-2 border px-4 py-2 rounded-xl text-sm font-bold ${
        verificationStyle[provider.verificationStatus] ||
        verificationStyle.pending
      }`}
    >
      {provider.isVerified &&
      provider.verificationStatus === "verified" ? (
        <BadgeCheck size={18} />
      ) : (
        <Clock size={17} />
      )}

      {provider.isVerified &&
      provider.verificationStatus === "verified"
        ? "सत्यापित प्रोवाइडर"
        : verificationLabel[provider.verificationStatus] ||
          "Verification लंबित है"}
    </div>
  );

  // Notification panel
  const renderNotificationPanel = () => (
    <div className="absolute right-0 top-14 w-[min(360px,calc(100vw-32px))] bg-white border border-gray-100 rounded-2xl shadow-2xl z-[60] overflow-hidden">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h3 className="font-bold text-gray-800">सूचनाएँ</h3>
          <p className="text-xs text-gray-400 mt-1">
            {unreadCount} नई सूचनाएँ
          </p>
        </div>

        <button
          onClick={() => fetchNotifications(true)}
          disabled={notificationLoading}
          className="p-2 rounded-lg hover:bg-gray-100"
          title="सूचनाएँ Refresh करें"
        >
          <RefreshCw
            size={17}
            className={notificationLoading ? "animate-spin" : ""}
          />
        </button>
      </div>

      {unreadCount > 0 && (
        <div className="px-4 py-3 border-b">
          <button
            onClick={markAllAsRead}
            className="text-sm text-[#1B8F55] font-semibold flex items-center gap-2"
          >
            <CheckCheck size={16} />
            सभी को पढ़ा हुआ मानें
          </button>
        </div>
      )}

      <div className="max-h-[420px] overflow-y-auto">
        {notificationLoading && notifications.length === 0 ? (
          <div className="p-8 text-center">
            <RefreshCw className="animate-spin mx-auto text-[#1B8F55]" />
            <p className="text-sm text-gray-500 mt-3">
              सूचनाएँ लोड हो रही हैं...
            </p>
          </div>
        ) : notificationError && notifications.length === 0 ? (
          <div className="p-5 text-center">
            <p className="text-sm text-red-500">
              {notificationError}
            </p>

            <button
              onClick={() => fetchNotifications(true)}
              className="text-sm font-semibold text-[#1B8F55] mt-3"
            >
              दोबारा कोशिश करें
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell size={35} className="mx-auto text-gray-300" />
            <p className="font-semibold text-gray-600 mt-3">
              अभी कोई सूचना नहीं है
            </p>
            <p className="text-xs text-gray-400 mt-1">
              नई बुकिंग आने पर यहाँ सूचना दिखाई देगी।
            </p>
          </div>
        ) : (
          notifications.map((notification) => {
            const hindi = getHindiNotification(notification);

            return (
              <div
                key={notification._id}
                className={`p-4 border-b hover:bg-gray-50 transition ${
                  !notification.isRead
                    ? "bg-green-50/70"
                    : "bg-white"
                }`}
              >
                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      handleNotificationClick(notification)
                    }
                    className="flex-1 min-w-0 text-left"
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                          notification.isRead
                            ? "bg-gray-300"
                            : "bg-[#1B8F55]"
                        }`}
                      />

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-800">
                          {hindi.title}
                        </p>

                        <p className="text-xs text-gray-600 mt-1 leading-5">
                          {hindi.message}
                        </p>

                        <p className="text-[11px] text-gray-400 mt-2">
                          {formatNotificationDate(
                            notification.createdAt
                          )}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-col gap-2 shrink-0">
                    {!notification.isRead && (
                      <button
                        onClick={() =>
                          markAsRead(notification._id)
                        }
                        title="पढ़ा हुआ मानें"
                        className="p-2 text-green-700 hover:bg-green-100 rounded-lg"
                      >
                        <Check size={15} />
                      </button>
                    )}

                    <button
                      onClick={() =>
                        deleteNotification(notification._id)
                      }
                      title="सूचना डिलीट करें"
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="p-3 bg-gray-50 text-center">
        <p className="text-[11px] text-gray-400">
          काम आपका, साथी हमारा!
        </p>
      </div>
    </div>
  );

  // Booking cards
  const renderBookings = (items) => {
    if (bookingLoading) {
      return (
        <div className="bg-white rounded-2xl p-10 text-center">
          <RefreshCw
            size={30}
            className="mx-auto animate-spin text-[#1B8F55]"
          />
          <p className="text-gray-500 mt-3">
            बुकिंग लोड हो रही हैं...
          </p>
        </div>
      );
    }

    if (bookingError) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <p className="text-red-600 font-semibold">
            {bookingError}
          </p>

          <button
            onClick={fetchBookings}
            className="mt-4 bg-[#1B8F55] text-white px-5 py-2 rounded-xl"
          >
            दोबारा कोशिश करें
          </button>
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="bg-white rounded-2xl p-10 text-center">
          <CalendarDays
            size={45}
            className="mx-auto text-gray-300 mb-3"
          />

          <h3 className="font-bold text-gray-700">
            कोई बुकिंग नहीं मिली
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Customer की नई Booking आने पर यहाँ दिखाई देगी।
          </p>

          <button
            onClick={fetchBookings}
            className="mt-5 flex items-center gap-2 mx-auto bg-green-50 text-[#1B8F55] px-5 py-3 rounded-xl font-semibold"
          >
            <RefreshCw size={17} />
            Refresh करें
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {items.map((booking) => {
          const contact = getCustomerContact(
            booking.customer?.mobile
          );

          const customerName =
            booking.customer?.name || "Customer";

          const whatsappMessage = encodeURIComponent(
            `नमस्ते ${customerName} जी, मैं KaamSaathi पर आपकी ${booking.service} बुकिंग के संबंध में संपर्क कर रहा हूँ। आपकी Booking ID: ${booking._id} है।`
          );

          return (
            <div
              key={booking._id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-400">
                    Booking ID: {booking._id}
                  </p>

                  <h3 className="font-bold text-lg text-gray-800 mt-1">
                    {booking.service}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    ग्राहक: {customerName}
                  </p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-xs font-bold w-fit ${
                    statusStyle[booking.status] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {statusLabel[booking.status] || booking.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-[#1B8F55]" />
                  {formatDate(booking.bookingDate)}
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-[#1B8F55]" />
                  {booking.bookingTime}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#1B8F55]" />
                  {booking.village}
                </div>

                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-[#1B8F55]" />
                  {booking.customer?.mobile ||
                    "मोबाइल उपलब्ध नहीं"}
                </div>
              </div>

              {/* Customer Contact Section */}
              <div className="mt-5 p-4 bg-green-50 border border-green-100 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Phone size={18} className="text-[#1B8F55]" />

                  <h4 className="font-bold text-gray-800">
                    ग्राहक से संपर्क करें
                  </h4>
                </div>

                {contact ? (
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${contact.phone}`}
                      className="flex items-center justify-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] text-white px-5 py-3 rounded-xl text-sm font-bold transition"
                    >
                      <Phone size={17} />
                      Call Customer
                    </a>

                    <a
                      href={`https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white px-5 py-3 rounded-xl text-sm font-bold transition"
                    >
                      <MessageCircle size={18} />
                      WhatsApp Customer
                    </a>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">
                    ग्राहक का सही मोबाइल नंबर उपलब्ध नहीं है।
                  </p>
                )}
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mt-5">
                <p className="text-xs font-bold text-gray-400 mb-2">
                  ग्राहक की समस्या
                </p>

                <p className="text-sm text-gray-700 leading-6">
                  {booking.problemDescription}
                </p>
              </div>

              <div className="border-t border-gray-100 mt-4 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="font-extrabold text-xl text-[#1B8F55]">
                  ₹{booking.price}
                </p>

                {booking.status === "pending" && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      disabled={updatingBooking === booking._id}
                      onClick={() =>
                        updateBooking(booking._id, "accepted")
                      }
                      className="flex items-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-50 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      <CheckCircle size={17} />
                      स्वीकार करें
                    </button>

                    <button
                      disabled={updatingBooking === booking._id}
                      onClick={() =>
                        updateBooking(booking._id, "rejected")
                      }
                      className="flex items-center gap-2 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 px-4 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      <XCircle size={17} />
                      अस्वीकार करें
                    </button>
                  </div>
                )}

                {booking.status === "accepted" && (
                  <button
                    disabled={updatingBooking === booking._id}
                    onClick={() =>
                      updateBooking(booking._id, "completed")
                    }
                    className="bg-blue-50 hover:bg-blue-100 disabled:opacity-50 text-blue-700 px-4 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    काम पूरा हुआ
                  </button>
                )}
              </div>

              {updatingBooking === booking._id && (
                <p className="text-xs text-gray-400 mt-3">
                  स्टेटस अपडेट हो रहा है...
                </p>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white border-r border-gray-100 p-5 flex flex-col transform transition-transform duration-300 ${
          mobileMenu
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1B8F55]">
              KaamSaathi
            </h1>
            <p className="text-xs text-gray-400">
              Provider Panel
            </p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="lg:hidden text-gray-500"
          >
            <X />
          </button>
        </div>

        <p className="text-xs font-bold text-gray-400 uppercase mb-3">
          Provider Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenu(false);

                  if (item.id === "profile") {
                    resetProfileForm();
                    fetchCurrentProvider();
                  }

                  if (item.id === "bookings") {
                    fetchBookings();
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition ${
                  activeTab === item.id
                    ? "bg-[#1B8F55] text-white"
                    : "text-gray-600 hover:bg-green-50 hover:text-[#1B8F55]"
                }`}
              >
                <Icon size={19} />
                {item.label}

                {item.id === "bookings" && pending > 0 && (
                  <span
                    className={`ml-auto text-xs px-2 py-1 rounded-full ${
                      activeTab === item.id
                        ? "bg-white text-[#1B8F55]"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {pending}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-green-100 text-[#1B8F55] flex items-center justify-center font-bold">
              {provider.name.charAt(0)}
            </div>

            <div className="min-w-0">
              <p className="font-bold text-sm truncate">
                {provider.name}
              </p>

              <p className="text-xs text-gray-400">
                Service Provider
              </p>
            </div>
          </div>

          <button
            onClick={logoutUser}
            className="w-full flex items-center gap-3 text-red-500 hover:bg-red-50 px-4 py-3 rounded-xl text-sm font-semibold transition"
          >
            <LogOut size={18} />
            Logout करें
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 px-5 md:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="lg:hidden text-gray-600"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="font-bold text-gray-800">
                Provider Dashboard
              </h2>

              <p className="text-xs text-gray-400">
                अपना काम और कमाई मैनेज करें
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              {renderVerificationBadge()}
            </div>

            {/* Notification bell */}
            <div className="relative z-50">
              <button
                onClick={() => {
                  const nextState = !notificationOpen;
                  setNotificationOpen(nextState);

                  if (nextState) {
                    fetchNotifications(true);
                  }
                }}
                className="relative w-11 h-11 rounded-full bg-green-50 hover:bg-green-100 text-[#1B8F55] flex items-center justify-center transition"
                title="सूचनाएँ"
              >
                {unreadCount > 0 ? (
                  <BellRing size={21} />
                ) : (
                  <Bell size={21} />
                )}

                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {notificationOpen && renderNotificationPanel()}
            </div>

            <button
              onClick={() => {
                setActiveTab("profile");
                resetProfileForm();
                fetchCurrentProvider();
              }}
              className="w-10 h-10 rounded-full bg-[#1B8F55] text-white font-bold"
            >
              {provider.name.charAt(0)}
            </button>
          </div>
        </header>

        {/* Notification outside click */}
        {notificationOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setNotificationOpen(false)}
          />
        )}

        <div className="p-5 md:p-8 max-w-7xl mx-auto">
          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <>
              <div className="bg-gradient-to-r from-[#11633B] to-[#1B8F55] rounded-3xl p-6 md:p-8 text-white mb-8">
                <div className="flex flex-col md:flex-row justify-between gap-5 items-start md:items-center">
                  <div>
                    <p className="text-green-100 text-sm mb-2">
                      नमस्ते, स्वागत है 👋
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold">
                      {provider.name}
                    </h1>

                    <p className="text-green-100 mt-2 text-sm">
                      आज अपने काम और बुकिंग की जानकारी देखें।
                    </p>
                  </div>

                  <div className="bg-white/15 rounded-2xl p-4">
                    <p className="text-green-100 text-xs">
                      आपकी Verification स्थिति
                    </p>

                    <p className="font-bold mt-1">
                      {verificationLabel[provider.verificationStatus] ||
                        "Verification लंबित है"}
                    </p>

                    <p className="text-xs text-green-100 mt-2">
                      {provider.isVerified &&
                      provider.verificationStatus === "verified"
                        ? "आपकी सर्विस सत्यापित है और ग्राहकों को दिखाई दे सकती है।"
                        : "Verification पूरी होने तक आपकी सर्विस Public Listing में नहीं दिखाई देगी।"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verification alert */}
              {!(
                provider.isVerified &&
                provider.verificationStatus === "verified"
              ) && (
                <div
                  className={`border rounded-2xl p-4 mb-7 flex gap-3 ${
                    provider.verificationStatus === "rejected"
                      ? "bg-red-50 border-red-200"
                      : "bg-orange-50 border-orange-200"
                  }`}
                >
                  <AlertCircle
                    className={
                      provider.verificationStatus === "rejected"
                        ? "text-red-600"
                        : "text-orange-600"
                    }
                    size={22}
                  />

                  <div>
                    <p
                      className={`font-bold ${
                        provider.verificationStatus === "rejected"
                          ? "text-red-800"
                          : "text-orange-800"
                      }`}
                    >
                      {provider.verificationStatus === "rejected"
                        ? "आपकी Verification अस्वीकार हुई है"
                        : "आपकी प्रोफाइल Verification में है"}
                    </p>

                    <p
                      className={`text-sm mt-1 ${
                        provider.verificationStatus === "rejected"
                          ? "text-red-700"
                          : "text-orange-700"
                      }`}
                    >
                      {provider.verificationStatus === "rejected"
                        ? "कृपया Admin से संपर्क करके जानकारी प्राप्त करें।"
                        : "Admin द्वारा आपकी जानकारी Verify होने के बाद आपकी सर्विस ग्राहकों को दिखाई देगी।"}
                    </p>
                  </div>
                </div>
              )}

              {/* Dashboard stats */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                {[
                  {
                    label: "कुल बुकिंग",
                    value: bookings.length,
                    icon: Briefcase,
                    color: "bg-blue-50 text-blue-600",
                  },
                  {
                    label: "नई रिक्वेस्ट",
                    value: pending,
                    icon: Clock,
                    color: "bg-orange-50 text-orange-600",
                  },
                  {
                    label: "स्वीकार की गई",
                    value: accepted,
                    icon: CheckCircle,
                    color: "bg-indigo-50 text-indigo-600",
                  },
                  {
                    label: "कुल कमाई",
                    value: `₹${totalEarnings}`,
                    icon: IndianRupee,
                    color: "bg-green-50 text-green-600",
                  },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}
                      >
                        <Icon size={21} />
                      </div>

                      <h3 className="text-2xl font-extrabold text-gray-800 mt-4">
                        {stat.value}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Recent bookings */}
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-gray-800">
                  हाल की बुकिंग रिक्वेस्ट
                </h2>

                <button
                  onClick={() => {
                    setActiveTab("bookings");
                    setBookingFilter("all");
                  }}
                  className="text-[#1B8F55] text-sm font-bold"
                >
                  सभी देखें →
                </button>
              </div>

              {renderBookings(bookings.slice(0, 3))}
            </>
          )}

          {/* Booking history + filters */}
          {activeTab === "bookings" && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    Booking History
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    अपनी सभी बुकिंग और उनका Status देखें।
                  </p>
                </div>

                <button
                  onClick={fetchBookings}
                  disabled={bookingLoading}
                  className="flex items-center gap-2 bg-white border px-4 py-3 rounded-xl text-sm font-semibold"
                >
                  <RefreshCw
                    size={17}
                    className={bookingLoading ? "animate-spin" : ""}
                  />
                  Refresh करें
                </button>
              </div>

              {/* Booking summary cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mb-7">
                {bookingFilters.map((filter) => {
                  const count = getBookingCount(filter.id);
                  const active = bookingFilter === filter.id;

                  return (
                    <button
                      key={filter.id}
                      onClick={() => setBookingFilter(filter.id)}
                      className={`rounded-2xl p-4 border text-left transition ${
                        active
                          ? "bg-[#1B8F55] text-white border-[#1B8F55] shadow-md"
                          : "bg-white text-gray-700 border-gray-100 hover:border-green-300"
                      }`}
                    >
                      <p
                        className={`text-xs font-semibold ${
                          active ? "text-green-100" : "text-gray-500"
                        }`}
                      >
                        {filter.label}
                      </p>

                      <p className="text-2xl font-extrabold mt-2">
                        {count}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* History heading */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    {bookingFilter === "all"
                      ? "सभी बुकिंग"
                      : `${
                          bookingFilters.find(
                            (item) => item.id === bookingFilter
                          )?.label || ""
                        } बुकिंग`}
                  </h2>

                  <p className="text-xs text-gray-400 mt-1">
                    कुल {filteredBookings.length} बुकिंग मिलीं
                  </p>
                </div>

                {bookingFilter !== "all" && (
                  <button
                    onClick={() => setBookingFilter("all")}
                    className="text-sm font-semibold text-[#1B8F55] hover:underline"
                  >
                    सभी बुकिंग देखें
                  </button>
                )}
              </div>

              {renderBookings(filteredBookings)}
            </>
          )}

          {/* Earnings */}
          {activeTab === "earnings" && (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-gray-800">
                  मेरी कमाई
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                  आपकी पूरी हुई बुकिंग से हुई कमाई।
                </p>
              </div>

              <div className="bg-gradient-to-r from-[#11633B] to-[#1B8F55] rounded-3xl p-8 text-white mb-6">
                <p className="text-green-100">कुल कमाई</p>

                <h2 className="text-4xl font-extrabold mt-2">
                  ₹{totalEarnings}
                </h2>

                <div className="flex items-center gap-2 text-sm text-green-100 mt-4">
                  <TrendingUp size={17} />
                  {completed} पूरी हुई बुकिंग
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-4">
                  कमाई का विवरण
                </h3>

                {completed === 0 ? (
                  <p className="text-sm text-gray-500">
                    अभी कोई पूरी हुई Booking नहीं है।
                  </p>
                ) : (
                  bookings
                    .filter(
                      (booking) => booking.status === "completed"
                    )
                    .map((booking) => (
                      <div
                        key={booking._id}
                        className="flex justify-between gap-3 py-3 border-b last:border-0 border-gray-100"
                      >
                        <div>
                          <p className="font-semibold text-gray-800">
                            {booking.service}
                          </p>

                          <p className="text-xs text-gray-400">
                            {booking.customer?.name || "Customer"} •{" "}
                            {formatDate(booking.bookingDate)}
                          </p>
                        </div>

                        <p className="font-bold text-[#1B8F55]">
                          ₹{booking.price}
                        </p>
                      </div>
                    ))
                )}
              </div>
            </>
          )}

          {/* Services */}
          {activeTab === "services" && (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-gray-800">
                  मेरी सर्विस
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                  अपनी दी जाने वाली सेवाएँ देखें और अपडेट करें।
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <h3 className="font-bold text-gray-800">
                    आपकी मुख्य सर्विस
                  </h3>

                  <button
                    onClick={() => {
                      resetProfileForm();
                      setActiveTab("profile");
                    }}
                    className="flex items-center justify-center gap-2 bg-green-50 text-[#1B8F55] px-4 py-2.5 rounded-xl text-sm font-bold"
                  >
                    <Edit3 size={16} />
                    सर्विस एडिट करें
                  </button>
                </div>

                <div className="flex items-center gap-3 bg-green-50 rounded-xl p-4">
                  <CheckCircle
                    className="text-[#1B8F55]"
                    size={22}
                  />

                  <span className="font-semibold text-gray-700">
                    {provider.service || "सर्विस उपलब्ध नहीं"}
                  </span>
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-500">
                      शुरुआती कीमत
                    </p>
                    <p className="text-2xl font-extrabold text-[#1B8F55] mt-1">
                      ₹{provider.price}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-500">अनुभव</p>
                    <p className="text-2xl font-extrabold text-gray-800 mt-1">
                      {provider.experience} साल
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-gray-500 mb-2">
                    सर्विस का विवरण
                  </p>

                  <p className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 leading-6">
                    {provider.description || "विवरण उपलब्ध नहीं है।"}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Profile */}
          {activeTab === "profile" && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    मेरी प्रोफाइल
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    अपनी व्यक्तिगत जानकारी और सर्विस अपडेट करें।
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {renderVerificationBadge()}

                  <button
                    onClick={() => fetchCurrentProvider(true)}
                    disabled={verificationLoading}
                    title="Verification Refresh करें"
                    className="p-3 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50"
                  >
                    <RefreshCw
                      size={18}
                      className={
                        verificationLoading ? "animate-spin" : ""
                      }
                    />
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-8 max-w-3xl">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-[#1B8F55] flex items-center justify-center text-2xl font-bold">
                    {provider.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {provider.name}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {provider.service || "Service Provider"}
                    </p>

                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                      <MapPin size={13} />
                      {provider.village || "गाँव उपलब्ध नहीं"}
                    </div>
                  </div>
                </div>

                {profileError && (
                  <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-2 text-sm text-red-700">
                    <AlertCircle size={19} className="shrink-0" />
                    {profileError}
                  </div>
                )}

                {profileSuccess && (
                  <div className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl flex gap-2 text-sm text-green-700">
                    <CheckCircle size={19} className="shrink-0" />
                    {profileSuccess}
                  </div>
                )}

                {!(
                  provider.isVerified &&
                  provider.verificationStatus === "verified"
                ) && (
                  <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                    <div className="flex items-start gap-2">
                      <AlertCircle
                        size={20}
                        className="text-orange-600 shrink-0"
                      />

                      <div>
                        <p className="font-bold text-orange-800 text-sm">
                          {provider.verificationStatus === "rejected"
                            ? "आपकी Verification अस्वीकार हुई है"
                            : "आपकी सर्विस अभी सत्यापित नहीं है"}
                        </p>

                        <p className="text-xs text-orange-700 mt-1 leading-5">
                          {provider.verificationStatus === "rejected"
                            ? "कृपया Admin से संपर्क करके जानकारी प्राप्त करें।"
                            : "Admin द्वारा आपकी जानकारी Verify होने के बाद आपकी सर्विस ग्राहकों को दिखाई देगी।"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form
                  onSubmit={updateProviderProfile}
                  className="space-y-6"
                >
                  {/* Personal details */}
                  <div>
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <User size={18} className="text-[#1B8F55]" />
                      व्यक्तिगत जानकारी
                    </h3>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          पूरा नाम *
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={profileForm.name}
                          onChange={handleProfileChange}
                          required
                          maxLength={80}
                          placeholder="अपना पूरा नाम लिखें"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          मोबाइल नंबर *
                        </label>

                        <input
                          type="tel"
                          name="mobile"
                          value={profileForm.mobile}
                          onChange={handleProfileChange}
                          required
                          maxLength={10}
                          pattern="[0-9]{10}"
                          placeholder="10 अंकों का मोबाइल नंबर"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          गाँव / शहर *
                        </label>

                        <input
                          type="text"
                          name="village"
                          value={profileForm.village}
                          onChange={handleProfileChange}
                          required
                          maxLength={100}
                          placeholder="अपने गाँव या शहर का नाम लिखें"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service details */}
                  <div className="pt-6 border-t border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <Briefcase size={18} className="text-[#1B8F55]" />
                      सर्विस की जानकारी
                    </h3>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          आपकी मुख्य सर्विस *
                        </label>

                        <select
                          name="service"
                          value={profileForm.service}
                          onChange={handleProfileChange}
                          required
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        >
                          <option value="">सर्विस चुनें</option>
                          <option value="Electrician">Electrician</option>
                          <option value="Plumber">Plumber</option>
                          <option value="Carpenter">Carpenter</option>
                          <option value="Painter">Painter</option>
                          <option value="AC Repair">AC Repair</option>
                          <option value="Mobile Repair">Mobile Repair</option>
                          <option value="Bike Mechanic">Bike Mechanic</option>
                          <option value="Home Cleaning">Home Cleaning</option>
                          <option value="Welding">Welding</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          अनुभव (साल) *
                        </label>

                        <input
                          type="number"
                          name="experience"
                          value={profileForm.experience}
                          onChange={handleProfileChange}
                          required
                          min="0"
                          max="60"
                          step="1"
                          placeholder="जैसे 2"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          शुरुआती कीमत (₹) *
                        </label>

                        <div className="relative">
                          <IndianRupee
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            type="number"
                            name="startingPrice"
                            value={profileForm.startingPrice}
                            onChange={handleProfileChange}
                            required
                            min="0"
                            step="1"
                            placeholder="जैसे 300"
                            className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          अपने काम के बारे में बताएँ *
                        </label>

                        <textarea
                          name="description"
                          value={profileForm.description}
                          onChange={handleProfileChange}
                          required
                          minLength={10}
                          maxLength={1000}
                          rows={5}
                          placeholder="अपने काम, अनुभव और दी जाने वाली सुविधाओं के बारे में लिखें..."
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-y focus:ring-2 focus:ring-green-100 focus:border-[#1B8F55]"
                        />

                        <p className="text-xs text-gray-400 mt-2 text-right">
                          {profileForm.description.length}/1000 अक्षर
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={profileLoading}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-60 text-white px-6 py-3.5 rounded-xl font-bold transition"
                    >
                      {profileLoading ? (
                        <>
                          <RefreshCw
                            size={18}
                            className="animate-spin"
                          />
                          अपडेट हो रहा है...
                        </>
                      ) : (
                        <>
                          <Save size={18} />
                          प्रोफाइल सेव करें
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={resetProfileForm}
                      disabled={profileLoading}
                      className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3.5 rounded-xl font-bold transition disabled:opacity-60"
                    >
                      <RefreshCw size={17} />
                      Reset करें
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProviderDashboard;
