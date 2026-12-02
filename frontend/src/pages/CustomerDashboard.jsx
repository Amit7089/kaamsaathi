
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Clock,
  CheckCircle,
  User,
  MapPin,
  ArrowRight,
  Plus,
  LogOut,
  Menu,
  X,
  Briefcase,
  Search,
  RefreshCw,
  IndianRupee,
  ShieldCheck,
  Send,
  Save,
  Phone,
  MessageCircle,
  Bell,
  BellRing,
  CheckCheck,
  Trash2,
  Check,
} from "lucide-react";

import { logoutUser } from "../utils/auth";

const API = "https://kaamsaathi-17md.onrender.com/api";

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Notification States
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");

  // Get Saved User
  const getSavedUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("kaamsaathi_user") || "null"
      );
    } catch {
      return null;
    }
  };

  const savedUser = getSavedUser();
  const token = localStorage.getItem("kaamsaathi_token");

  // Customer Profile
  const [user, setUser] = useState({
    name: savedUser?.name || "Customer",
    mobile: savedUser?.mobile || "",
    village: savedUser?.village || "",
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  // Provider States
  const [providers, setProviders] = useState([]);
  const [providerLoading, setProviderLoading] = useState(false);
  const [providerError, setProviderError] = useState("");
  const [providerSearch, setProviderSearch] = useState("");

  // Booking States
  const [bookings, setBookings] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const [selectedProvider, setSelectedProvider] = useState(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  const [bookingForm, setBookingForm] = useState({
    bookingDate: "",
    bookingTime: "",
    village: user.village,
    problemDescription: "",
  });

  // Fetch Customer Profile
  const fetchProfile = async () => {
    try {
      setProfileLoading(true);
      setProfileError("");

      const response = await fetch(`${API}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Profile लोड नहीं हुई।");
      }

      const profile = {
        name: data.user.name || "",
        mobile: data.user.mobile || "",
        village: data.user.village || "",
      };

      setUser(profile);

      localStorage.setItem(
        "kaamsaathi_user",
        JSON.stringify(data.user)
      );

      setBookingForm((prev) => ({
        ...prev,
        village: profile.village || prev.village,
      }));
    } catch (error) {
      setProfileError(error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  // Update Customer Profile
  const updateProfile = async (e) => {
    e.preventDefault();

    if (!user.name.trim() || !user.mobile.trim()) {
      setProfileError("Name और Mobile Number जरूरी हैं।");
      return;
    }

    if (!/^[0-9]{10}$/.test(user.mobile.trim())) {
      setProfileError("कृपया 10 अंकों का सही Mobile Number डालें।");
      return;
    }

    try {
      setProfileSaving(true);
      setProfileMessage("");
      setProfileError("");

      const response = await fetch(`${API}/auth/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: user.name,
          mobile: user.mobile,
          village: user.village,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Profile Update नहीं हुई।");
      }

      const updatedUser = {
        ...data.user,
        name: data.user.name,
        mobile: data.user.mobile,
        village: data.user.village || "",
      };

      setUser({
        name: updatedUser.name,
        mobile: updatedUser.mobile,
        village: updatedUser.village,
      });

      localStorage.setItem(
        "kaamsaathi_user",
        JSON.stringify(updatedUser)
      );

      setProfileMessage("आपकी Profile सफलतापूर्वक Update हो गई!");

      setBookingForm((prev) => ({
        ...prev,
        village: updatedUser.village || prev.village,
      }));
    } catch (error) {
      setProfileError(error.message);
    } finally {
      setProfileSaving(false);
    }
  };

  // Fetch Notifications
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
          data.message || "Notifications लोड नहीं हुईं।"
        );
      }

      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (error) {
      setNotificationError(error.message);
    } finally {
      setNotificationLoading(false);
    }
  };

  // Mark One Notification as Read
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
        throw new Error(data.message || "Update नहीं हुआ।");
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

  // Mark All Notifications as Read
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
        throw new Error(data.message || "Update नहीं हुआ।");
      }

      setNotifications((prev) =>
        prev.map((item) => ({ ...item, isRead: true }))
      );

      setUnreadCount(0);
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Notification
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
        throw new Error(data.message || "Delete नहीं हुआ।");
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

  // Fetch Verified Providers
  const fetchProviders = async () => {
    try {
      setProviderLoading(true);
      setProviderError("");

      const response = await fetch(`${API}/providers`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Providers लोड नहीं हुए।");
      }

      setProviders(data.providers || []);
    } catch (error) {
      setProviderError(error.message);
    } finally {
      setProviderLoading(false);
    }
  };

  // Fetch Customer Bookings
  const fetchBookings = async () => {
    try {
      if (!token) return;

      setBookingLoading(true);
      setBookingError("");

      const response = await fetch(`${API}/bookings/customer`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Bookings लोड नहीं हुईं।");
      }

      setBookings(data.bookings || []);
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  // Load Dashboard Data
  useEffect(() => {
    fetchProfile();
    fetchProviders();
    fetchBookings();
    fetchNotifications(true);

    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Search Providers
  const filteredProviders = providers.filter((provider) => {
    const search = providerSearch.trim().toLowerCase();

    return (
      !search ||
      provider.name?.toLowerCase().includes(search) ||
      provider.service?.toLowerCase().includes(search) ||
      provider.village?.toLowerCase().includes(search)
    );
  });

  // Open Booking Form
  const openBookingForm = (provider) => {
    setSelectedProvider(provider);
    setBookingMessage("");

    setBookingForm({
      bookingDate: "",
      bookingTime: "",
      village: user.village || provider.village || "",
      problemDescription: "",
    });
  };

  // Submit Booking
  const submitBooking = async (e) => {
    e.preventDefault();

    if (!selectedProvider) return;

    try {
      setBookingSubmitting(true);
      setBookingMessage("");

      const response = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          providerId: selectedProvider._id,
          bookingDate: bookingForm.bookingDate,
          bookingTime: bookingForm.bookingTime,
          village: bookingForm.village,
          problemDescription: bookingForm.problemDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Booking नहीं हो पाई।");
      }

      setSelectedProvider(null);
      setActiveTab("bookings");

      await Promise.all([
        fetchBookings(),
        fetchNotifications(),
      ]);
    } catch (error) {
      setBookingMessage(error.message);
    } finally {
      setBookingSubmitting(false);
    }
  };

  // Cancel Booking
  const cancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "क्या आप यह Booking Cancel करना चाहते हैं?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch(
        `${API}/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: "cancelled",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Booking Cancel नहीं हुई।");
      }

      await Promise.all([
        fetchBookings(),
        fetchNotifications(),
      ]);

      alert("Booking Cancel हो गई।");
    } catch (error) {
      alert(error.message);
    }
  };

  // Notification Click
  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await markAsRead(notification._id);
    }

    setNotificationOpen(false);
    setActiveTab("bookings");
  };

  // Booking Statistics
  const pending = bookings.filter(
    (b) => b.status === "pending"
  ).length;

  const accepted = bookings.filter(
    (b) => b.status === "accepted"
  ).length;

  const completed = bookings.filter(
    (b) => b.status === "completed"
  ).length;

  const statusStyle = {
    pending: "bg-orange-100 text-orange-700",
    accepted: "bg-blue-100 text-blue-700",
    rejected: "bg-red-100 text-red-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  const statusLabel = {
    pending: "Pending",
    accepted: "Accepted",
    rejected: "Rejected",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "providers", label: "सर्विस प्रोवाइडर", icon: Briefcase },
    { id: "bookings", label: "मेरी बुकिंग", icon: CalendarDays },
    { id: "profile", label: "मेरी प्रोफाइल", icon: User },
  ];

  // Date Format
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

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Safe Provider Mobile Number
  const getProviderMobile = (booking) => {
    const mobile = booking.provider?.mobile;

    if (!mobile) return "";

    return String(mobile).replace(/\D/g, "");
  };

  // Create WhatsApp Number
  const getWhatsAppNumber = (booking) => {
    const mobile = getProviderMobile(booking);

    if (!mobile) return "";

    // If number already contains country code
    if (mobile.length === 12 && mobile.startsWith("91")) {
      return mobile;
    }

    // Indian 10 digit number
    if (mobile.length === 10) {
      return `91${mobile}`;
    }

    return "";
  };

  // Booking Cards with Contact System
  const renderBookings = (items) => (
    <div className="space-y-4">
      {bookingLoading ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <RefreshCw className="animate-spin mx-auto text-[#1B8F55]" />
          <p className="mt-3 text-gray-500">
            Bookings लोड हो रही हैं...
          </p>
        </div>
      ) : bookingError ? (
        <div className="bg-red-50 text-red-600 p-5 rounded-xl">
          {bookingError}

          <button
            onClick={fetchBookings}
            className="block mt-3 font-bold underline"
          >
            Retry
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <CalendarDays
            size={42}
            className="mx-auto text-gray-300 mb-3"
          />

          <h3 className="font-bold text-gray-700">
            अभी कोई Booking नहीं है
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            अपनी जरूरत के अनुसार Service Provider चुनें।
          </p>

          <button
            onClick={() => setActiveTab("providers")}
            className="mt-5 bg-[#1B8F55] text-white px-5 py-3 rounded-xl"
          >
            सर्विस देखें
          </button>
        </div>
      ) : (
        items.map((booking) => {
          const providerMobile = getProviderMobile(booking);
          const whatsappNumber = getWhatsAppNumber(booking);
          const providerName = booking.provider?.name || "Provider";

          const whatsappMessage = encodeURIComponent(
            `नमस्ते ${providerName} जी, मैंने KaamSaathi पर आपकी ${booking.service} सर्विस बुक की है। मेरी Booking ID: ${booking._id} है। कृपया मुझसे संपर्क करें।`
          );

          return (
            <div
              key={booking._id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
                {/* Booking Header */}
                <div className="flex flex-col sm:flex-row justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-400">
                      Booking ID: {booking._id}
                    </p>

                    <h3 className="font-bold text-lg mt-1">
                      {booking.service}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Provider: {providerName}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-xs font-bold h-fit ${
                      statusStyle[booking.status] ||
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {statusLabel[booking.status] || booking.status}
                  </span>
                </div>

                {/* Booking Information */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {formatDate(booking.bookingDate)}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {booking.bookingTime}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {booking.village}
                  </div>
                </div>

                {/* Problem Description */}
                <div className="bg-gray-50 rounded-xl p-4 mt-4">
                  <p className="text-xs font-bold text-gray-400 mb-2">
                    आपकी समस्या
                  </p>

                  <p className="text-sm text-gray-600 leading-6">
                    {booking.problemDescription}
                  </p>
                </div>

                {/* Provider Contact Section */}
                <div className="mt-5 border border-green-100 bg-green-50/70 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-9 h-9 rounded-full bg-green-100 text-[#1B8F55] flex items-center justify-center">
                      <Phone size={17} />
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">
                        Provider से संपर्क करें
                      </h4>

                      <p className="text-xs text-gray-500">
                        {providerName}
                      </p>
                    </div>
                  </div>

                  {providerMobile ? (
                    <>
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        <Phone
                          size={15}
                          className="inline mr-2 text-[#1B8F55]"
                        />
                        {providerMobile.length === 12 &&
                        providerMobile.startsWith("91")
                          ? `+${providerMobile}`
                          : providerMobile}
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <a
                          href={`tel:${providerMobile}`}
                          className="flex items-center justify-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] text-white py-3 rounded-xl font-bold text-sm transition"
                        >
                          <Phone size={17} />
                          Call Now
                        </a>

                        {whatsappNumber ? (
                          <a
                            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white py-3 rounded-xl font-bold text-sm transition"
                          >
                            <MessageCircle size={18} />
                            WhatsApp
                          </a>
                        ) : (
                          <button
                            disabled
                            className="flex items-center justify-center gap-2 bg-gray-200 text-gray-500 py-3 rounded-xl font-bold text-sm"
                          >
                            <MessageCircle size={18} />
                            WhatsApp उपलब्ध नहीं
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-orange-700 bg-orange-50 p-3 rounded-xl">
                      Provider का मोबाइल नंबर अभी उपलब्ध नहीं है। कृपया बाद में कोशिश करें।
                    </p>
                  )}
                </div>

                {/* Price and Cancel */}
                <div className="border-t mt-4 pt-4 flex justify-between items-center gap-3">
                  <div>
                    <p className="text-xs text-gray-400">
                      Booking Price
                    </p>

                    <p className="font-bold text-[#1B8F55] text-lg">
                      ₹{booking.price}
                    </p>
                  </div>

                  {booking.status === "pending" && (
                    <button
                      onClick={() => cancelBooking(booking._id)}
                      className="text-red-500 text-sm font-semibold hover:bg-red-50 px-3 py-2 rounded-lg"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
            </div>
          );
        })
      )}
    </div>
  );

  // Provider Listing
  const renderProviders = () => (
    <div>
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            सर्विस प्रोवाइडर
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            अपने गाँव के Verified Providers खोजें।
          </p>
        </div>

        <button
          onClick={fetchProviders}
          disabled={providerLoading}
          className="flex items-center gap-2 border bg-white px-4 py-3 rounded-xl"
        >
          <RefreshCw
            size={17}
            className={providerLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="relative mb-6">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={providerSearch}
          onChange={(e) => setProviderSearch(e.target.value)}
          placeholder="नाम, सर्विस या गाँव से खोजें..."
          className="w-full bg-white border rounded-xl py-4 pl-12 pr-4 outline-none focus:border-[#1B8F55]"
        />
      </div>

      {providerLoading ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <RefreshCw className="animate-spin mx-auto text-[#1B8F55]" />
          <p className="mt-3 text-gray-500">
            Providers लोड हो रहे हैं...
          </p>
        </div>
      ) : providerError ? (
        <div className="bg-red-50 text-red-600 p-5 rounded-xl">
          {providerError}

          <button
            onClick={fetchProviders}
            className="block mt-3 underline"
          >
            Retry
          </button>
        </div>
      ) : filteredProviders.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl text-center text-gray-500">
          कोई Verified Provider नहीं मिला।
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProviders.map((provider) => (
            <div
              key={provider._id}
              className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 rounded-2xl bg-green-100 text-[#1B8F55] flex items-center justify-center text-xl font-bold">
                  {provider.name?.charAt(0) || "P"}
                </div>

                <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-50 px-3 py-2 rounded-full">
                  <ShieldCheck size={14} />
                  Verified
                </span>
              </div>

              <h3 className="font-bold text-lg mt-4">
                {provider.name}
              </h3>

              <p className="text-[#1B8F55] font-semibold mt-1">
                {provider.service}
              </p>

              <div className="space-y-3 mt-5 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <MapPin size={17} />
                  {provider.village || "गाँव उपलब्ध नहीं"}
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={17} />
                  {provider.experience ?? 0} वर्ष का अनुभव
                </div>

                <div className="flex items-center gap-2">
                  <IndianRupee size={17} />
                  शुरुआती फीस: ₹{provider.startingPrice ?? 0}
                </div>
              </div>

              <p className="text-sm text-gray-500 leading-6 mt-4 line-clamp-3">
                {provider.description || "विवरण उपलब्ध नहीं है।"}
              </p>

              <button
                onClick={() => openBookingForm(provider)}
                className="w-full mt-5 bg-[#1B8F55] hover:bg-[#11633B] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <CalendarDays size={18} />
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Notification Panel
  const renderNotificationPanel = () => (
    <div className="absolute right-0 top-14 w-[min(360px,calc(100vw-32px))] bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h3 className="font-bold text-gray-800">
            Notifications
          </h3>

          <p className="text-xs text-gray-400 mt-1">
            {unreadCount} Unread Notifications
          </p>
        </div>

        <button
          onClick={() => fetchNotifications(true)}
          disabled={notificationLoading}
          className="p-2 rounded-lg hover:bg-gray-100"
          title="Refresh Notifications"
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
            Mark All as Read
          </button>
        </div>
      )}

      <div className="max-h-[420px] overflow-y-auto">
        {notificationLoading && notifications.length === 0 ? (
          <div className="p-8 text-center">
            <RefreshCw className="animate-spin mx-auto text-[#1B8F55]" />

            <p className="text-sm text-gray-500 mt-3">
              Notifications लोड हो रही हैं...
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
              Retry
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell
              size={35}
              className="mx-auto text-gray-300"
            />

            <p className="font-semibold text-gray-600 mt-3">
              कोई Notification नहीं है
            </p>

            <p className="text-xs text-gray-400 mt-1">
              नई Booking Updates यहाँ दिखाई देंगी।
            </p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              className={`p-4 border-b hover:bg-gray-50 transition ${
                !notification.isRead ? "bg-green-50/70" : "bg-white"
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
                        {notification.title}
                      </p>

                      <p className="text-xs text-gray-600 mt-1 leading-5">
                        {notification.message}
                      </p>

                      <p className="text-[11px] text-gray-400 mt-2">
                        {formatNotificationDate(notification.createdAt)}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="flex flex-col gap-2 shrink-0">
                  {!notification.isRead && (
                    <button
                      onClick={() => markAsRead(notification._id)}
                      title="Mark as Read"
                      className="p-2 text-green-700 hover:bg-green-100 rounded-lg"
                    >
                      <Check size={15} />
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteNotification(notification._id)
                    }
                    title="Delete Notification"
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 bg-gray-50 text-center">
        <p className="text-[11px] text-gray-400">
          KaamSaathi Notification Center
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white border-r p-5 flex flex-col transform transition-transform duration-300 ${
          mobileMenu
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1B8F55]">
              KaamSaathi
            </h1>

            <p className="text-xs text-gray-400">
              काम आपका, साथी हमारा!
            </p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="lg:hidden"
          >
            <X />
          </button>
        </div>

        <p className="text-xs font-bold text-gray-400 uppercase mb-3">
          Customer Menu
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
                  setProfileMessage("");
                  setProfileError("");
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm ${
                  activeTab === item.id
                    ? "bg-[#1B8F55] text-white"
                    : "text-gray-600 hover:bg-green-50"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-green-100 text-[#1B8F55] flex items-center justify-center font-bold">
              {user.name?.charAt(0) || "C"}
            </div>

            <div className="min-w-0">
              <p className="font-bold text-sm truncate">
                {user.name}
              </p>

              <p className="text-xs text-gray-400">
                Customer Account
              </p>
            </div>
          </div>

          <button
            onClick={logoutUser}
            className="w-full flex items-center gap-3 text-red-500 hover:bg-red-50 px-4 py-3 rounded-xl text-sm font-semibold"
          >
            <LogOut size={18} />
            Logout करें
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="bg-white border-b px-5 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="lg:hidden"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="font-bold text-gray-800">
                Customer Dashboard
              </h2>

              <p className="text-xs text-gray-400">
                KaamSaathi में आपका स्वागत है
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  const nextState = !notificationOpen;
                  setNotificationOpen(nextState);

                  if (nextState) {
                    fetchNotifications(true);
                  }
                }}
                className="relative w-11 h-11 rounded-full bg-green-50 hover:bg-green-100 text-[#1B8F55] flex items-center justify-center transition"
                title="Notifications"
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
              onClick={() => setActiveTab("profile")}
              className="w-10 h-10 rounded-full bg-[#1B8F55] text-white font-bold"
            >
              {user.name?.charAt(0) || "C"}
            </button>
          </div>
        </header>

        {/* Close Notification Panel */}
        {notificationOpen && (
          <div
            className="fixed inset-0 z-30"
            onClick={() => setNotificationOpen(false)}
          />
        )}

        <div className="p-5 md:p-8 max-w-7xl mx-auto relative z-0">
          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <>
              <div className="bg-gradient-to-r from-[#11633B] to-[#1B8F55] rounded-3xl p-6 md:p-8 text-white mb-8">
                <p className="text-green-100 text-sm mb-2">
                  नमस्ते, स्वागत है 👋
                </p>

                <h1 className="text-2xl md:text-3xl font-bold">
                  {user.name}
                </h1>

                <p className="text-green-100 mt-2 text-sm">
                  अपनी सभी बुकिंग और सर्विस की जानकारी यहाँ देखें।
                </p>

                <button
                  onClick={() => setActiveTab("providers")}
                  className="mt-5 bg-[#F57C00] px-5 py-3 rounded-xl font-bold flex items-center gap-2"
                >
                  <Plus size={19} />
                  नई सर्विस खोजें
                </button>
              </div>

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                {[
                  {
                    label: "कुल बुकिंग",
                    value: bookings.length,
                    icon: Briefcase,
                  },
                  {
                    label: "Pending",
                    value: pending,
                    icon: Clock,
                  },
                  {
                    label: "Accepted",
                    value: accepted,
                    icon: CheckCircle,
                  },
                  {
                    label: "Completed",
                    value: completed,
                    icon: CheckCircle,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="bg-white rounded-2xl p-5 border shadow-sm"
                    >
                      <Icon className="text-[#1B8F55]" size={22} />

                      <h3 className="text-2xl font-extrabold mt-4">
                        {stat.value}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold">
                  Recent Bookings
                </h2>

                <button
                  onClick={() => setActiveTab("bookings")}
                  className="text-[#1B8F55] text-sm font-bold flex items-center gap-1"
                >
                  सभी देखें <ArrowRight size={16} />
                </button>
              </div>

              {renderBookings(bookings.slice(0, 3))}
            </>
          )}

          {/* Providers */}
          {activeTab === "providers" && renderProviders()}

          {/* Bookings */}
          {activeTab === "bookings" && (
            <>
              <div className="flex justify-between items-center mb-7">
                <div>
                  <h1 className="text-2xl font-bold">
                    मेरी बुकिंग
                  </h1>

                  <p className="text-gray-500 text-sm mt-1">
                    आपकी सभी वास्तविक Booking।
                  </p>
                </div>

                <button
                  onClick={fetchBookings}
                  disabled={bookingLoading}
                  className="p-3 bg-white border rounded-xl"
                >
                  <RefreshCw
                    size={18}
                    className={bookingLoading ? "animate-spin" : ""}
                  />
                </button>
              </div>

              {renderBookings(bookings)}
            </>
          )}

          {/* Customer Profile */}
          {activeTab === "profile" && (
            <div className="max-w-3xl">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                  मेरी प्रोफाइल
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                  अपनी व्यक्तिगत जानकारी यहाँ से अपडेट करें।
                </p>
              </div>

              <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-[#11633B] to-[#1B8F55] p-6 text-white">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                      {user.name?.charAt(0) || "C"}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold">
                        {user.name}
                      </h2>

                      <p className="text-green-100 text-sm mt-1">
                        Customer Account
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {profileLoading ? (
                    <div className="py-8 text-center">
                      <RefreshCw
                        className="animate-spin mx-auto text-[#1B8F55]"
                        size={28}
                      />

                      <p className="text-gray-500 mt-3">
                        Profile लोड हो रही है...
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={updateProfile}
                      className="space-y-5"
                    >
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          पूरा नाम
                        </label>

                        <div className="relative">
                          <User
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            type="text"
                            required
                            minLength={2}
                            maxLength={60}
                            value={user.name}
                            onChange={(e) => {
                              setUser({
                                ...user,
                                name: e.target.value,
                              });

                              setProfileMessage("");
                              setProfileError("");
                            }}
                            placeholder="अपना पूरा नाम लिखें"
                            className="w-full border border-gray-200 rounded-xl p-3 pl-11 outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          मोबाइल नंबर
                        </label>

                        <div className="relative">
                          <Phone
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            type="tel"
                            required
                            maxLength={10}
                            inputMode="numeric"
                            value={user.mobile}
                            onChange={(e) => {
                              setUser({
                                ...user,
                                mobile: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 10),
                              });

                              setProfileMessage("");
                              setProfileError("");
                            }}
                            placeholder="10 अंकों का मोबाइल नंबर"
                            className="w-full border border-gray-200 rounded-xl p-3 pl-11 outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100"
                          />
                        </div>

                        <p className="text-xs text-gray-400 mt-2">
                          मोबाइल नंबर बदलने पर Login के लिए नया नंबर इस्तेमाल होगा।
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          गाँव
                        </label>

                        <div className="relative">
                          <MapPin
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            type="text"
                            value={user.village}
                            onChange={(e) => {
                              setUser({
                                ...user,
                                village: e.target.value,
                              });

                              setProfileMessage("");
                              setProfileError("");
                            }}
                            placeholder="अपने गाँव का नाम लिखें"
                            className="w-full border border-gray-200 rounded-xl p-3 pl-11 outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100"
                          />
                        </div>
                      </div>

                      {profileError && (
                        <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-sm">
                          {profileError}
                        </div>
                      )}

                      {profileMessage && (
                        <div className="bg-green-50 border border-green-100 text-green-700 p-3 rounded-xl text-sm">
                          {profileMessage}
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={profileSaving}
                          className="flex-1 bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-60 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition"
                        >
                          {profileSaving ? (
                            <>
                              <RefreshCw
                                size={18}
                                className="animate-spin"
                              />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save size={18} />
                              प्रोफाइल अपडेट करें
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={fetchProfile}
                          disabled={profileLoading || profileSaving}
                          className="border border-gray-200 hover:bg-gray-50 px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                        >
                          <RefreshCw size={17} />
                          Refresh
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Booking Modal */}
      {selectedProvider && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-xl p-6 my-6">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-xl font-bold">
                  Service Booking
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {selectedProvider.name} · {selectedProvider.service}
                </p>
              </div>

              <button
                onClick={() => setSelectedProvider(null)}
                className="p-2 bg-gray-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="bg-green-50 rounded-xl p-4 mb-5">
              <p className="text-sm text-gray-600">
                शुरुआती फीस
              </p>

              <p className="text-2xl font-extrabold text-[#1B8F55]">
                ₹{selectedProvider.startingPrice ?? 0}
              </p>
            </div>

            <form onSubmit={submitBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  काम की तारीख
                </label>

                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={bookingForm.bookingDate}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      bookingDate: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  काम का समय
                </label>

                <input
                  type="time"
                  required
                  value={bookingForm.bookingTime}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      bookingTime: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  आपका गाँव
                </label>

                <input
                  required
                  value={bookingForm.village}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      village: e.target.value,
                    })
                  }
                  placeholder="गाँव का नाम"
                  className="w-full border rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  आपको क्या काम करवाना है?
                </label>

                <textarea
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={4}
                  value={bookingForm.problemDescription}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      problemDescription: e.target.value,
                    })
                  }
                  placeholder="अपनी समस्या और काम की जानकारी लिखें..."
                  className="w-full border rounded-xl p-3 resize-none"
                />
              </div>

              {bookingMessage && (
                <p className="text-sm text-red-600">
                  {bookingMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={bookingSubmitting}
                className="w-full bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-60 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <Send size={18} />

                {bookingSubmitting
                  ? "Booking भेजी जा रही है..."
                  : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
