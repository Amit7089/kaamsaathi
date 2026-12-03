import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  CalendarDays,
  Tags,
  Settings,
  LogOut,
  Menu,
  X,
  IndianRupee,
  UserCheck,
  Clock,
  TrendingUp,
  Bell,
  ArrowUpRight,
  Globe,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API = "https://kaamsaathi-17md.onrender.com/api";

const initialStats = {
  totalUsers: 0,
  totalCustomers: 0,
  totalProviders: 0,
  totalBookings: 0,
  pendingBookings: 0,
  acceptedBookings: 0,
  completedBookings: 0,
  rejectedBookings: 0,
  cancelledBookings: 0,
  pendingProviders: 0,
  verifiedProviders: 0,
  completedBookingValue: 0,
  monthlyBookings: [],
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status) => {
  const classes = {
    pending: "bg-orange-100 text-orange-700",
    accepted: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  return (
    classes[String(status || "").toLowerCase()] || "bg-gray-100 text-gray-600"
  );
};

const getStatusLabel = (status) => {
  const labels = {
    pending: "Pending",
    accepted: "Accepted",
    completed: "Completed",
    rejected: "Rejected",
    cancelled: "Cancelled",
  };

  return labels[String(status || "").toLowerCase()] || status || "Unknown";
};

const getBookingId = (booking) =>
  booking?._id ? String(booking._id).slice(-8).toUpperCase() : "—";

const getMonthlyLabel = (item) => {
  const month = item?._id?.month ?? item?.month;
  const year = item?._id?.year ?? item?.year;

  if (month && year) {
    return new Date(year, month - 1, 1).toLocaleDateString("en-IN", {
      month: "short",
    });
  }

  return item?.label || "—";
};

const getMonthlyCount = (item) =>
  Number(item?.count ?? item?.total ?? item?.bookings ?? 0);

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [liveStats, setLiveStats] = useState(initialStats);
  const [bookings, setBookings] = useState([]);

  const defaultRevenueSettings = {
  mode: "demo",
  currency: "INR",
  commission: {
    enabled: false,
    rate: 5,
  },
  premiumPlan: {
    enabled: false,
    name: "Premium",
    price: 199,
    duration: 30,
  },
  featuredPlan: {
    enabled: false,
    name: "Featured Listing",
    price: 99,
    duration: 7,
  },
};

const [revenueSettings, setRevenueSettings] = useState(
  defaultRevenueSettings
);

const [revenueLoading, setRevenueLoading] = useState(false);
const [revenueSaving, setRevenueSaving] = useState(false);
const [revenueMessage, setRevenueMessage] = useState("");
const [revenueError, setRevenueError] = useState("");

  const [statsLoading, setStatsLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  const [statsError, setStatsError] = useState("");
  const [bookingsError, setBookingsError] = useState("");

  const admin = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("kaamsaathi_admin") || "null");
    } catch {
      return null;
    }
  }, []);

  const adminName = admin?.name || "Administrator";
  const adminEmail = admin?.email || "Admin Account";

  const handleUnauthorized = () => {
    localStorage.removeItem("kaamsaathi_admin_token");
    localStorage.removeItem("kaamsaathi_admin");
    navigate("/admin/login", { replace: true });
  };

  const fetchDashboardData = async () => {
    const token = localStorage.getItem("kaamsaathi_admin_token");

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    // Fetch dashboard statistics
    try {
      setStatsLoading(true);
      setStatsError("");

      const response = await fetch(`${API}/admin/stats`, {
        method: "GET",
        headers,
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success || !data.stats) {
        throw new Error(data.message || "Dashboard statistics नहीं मिल सके।");
      }

      setLiveStats({
        ...initialStats,
        ...data.stats,
        monthlyBookings: Array.isArray(data.stats.monthlyBookings)
          ? data.stats.monthlyBookings
          : [],
      });
    } catch (error) {
      console.error("Dashboard Stats Error:", error);
      setStatsError(error.message || "Statistics fetch नहीं हो सके।");
    } finally {
      setStatsLoading(false);
    }

    // Fetch all bookings
    try {
      setBookingsLoading(true);
      setBookingsError("");

      const response = await fetch(`${API}/admin/bookings`, {
        method: "GET",
        headers,
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Bookings नहीं मिल सकीं।");
      }

      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (error) {
      console.error("Admin Bookings Error:", error);
      setBookingsError(error.message || "Bookings fetch नहीं हो सकीं।");
    } finally {
      setBookingsLoading(false);
    }
  };

// FETCH REVENUE SETTINGS FROM DATABASE
const fetchRevenueSettings = async () => {
  const token = localStorage.getItem("kaamsaathi_admin_token");

  if (!token) {
    navigate("/admin/login", { replace: true });
    return;
  }

  try {
    setRevenueLoading(true);
    setRevenueError("");
    setRevenueMessage("");

    const response = await fetch(`${API}/admin/settings`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      handleUnauthorized();
      return;
    }

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Revenue settings load नहीं हुईं।");
    }

    const saved = data.settings?.revenueSettings || {};

    setRevenueSettings({
      ...defaultRevenueSettings,
      ...saved,
      commission: {
        ...defaultRevenueSettings.commission,
        ...saved.commission,
      },
      premiumPlan: {
        ...defaultRevenueSettings.premiumPlan,
        ...saved.premiumPlan,
      },
      featuredPlan: {
        ...defaultRevenueSettings.featuredPlan,
        ...saved.featuredPlan,
      },
    });
  } catch (error) {
    console.error("Revenue Settings Fetch Error:", error);
    setRevenueError(error.message || "Settings load नहीं हुईं।");
  } finally {
    setRevenueLoading(false);
  }
};

// SAVE REVENUE SETTINGS TO DATABASE
const saveRevenueSettings = async () => {
  const token = localStorage.getItem("kaamsaathi_admin_token");

  if (!token) {
    navigate("/admin/login", { replace: true });
    return;
  }

  try {
    setRevenueSaving(true);
    setRevenueError("");
    setRevenueMessage("");

    const response = await fetch(`${API}/admin/settings`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        revenueSettings,
      }),
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      handleUnauthorized();
      return;
    }

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Revenue settings save नहीं हुईं।");
    }

    const saved = data.settings?.revenueSettings || {};

    setRevenueSettings({
      ...defaultRevenueSettings,
      ...saved,
      commission: {
        ...defaultRevenueSettings.commission,
        ...saved.commission,
      },
      premiumPlan: {
        ...defaultRevenueSettings.premiumPlan,
        ...saved.premiumPlan,
      },
      featuredPlan: {
        ...defaultRevenueSettings.featuredPlan,
        ...saved.featuredPlan,
      },
    });

    setRevenueMessage("Revenue settings successfully saved!");
  } catch (error) {
    console.error("Revenue Settings Save Error:", error);
    setRevenueError(error.message || "Settings save नहीं हुईं।");
  } finally {
    setRevenueSaving(false);
  }
};

useEffect(() => {
  fetchDashboardData();
  fetchRevenueSettings();
}, []);
 

  const handleLogout = () => {
    const confirmed = window.confirm(
      "क्या आप वाकई Admin Panel से Logout करना चाहते हैं?",
    );

    if (!confirmed) return;

    localStorage.removeItem("kaamsaathi_admin_token");
    localStorage.removeItem("kaamsaathi_admin");

    navigate("/admin/login", { replace: true });
  };
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "users", label: "Users", icon: Users },
    { id: "providers", label: "Service Providers", icon: Briefcase },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "revenue", label: "Revenue Management", icon: IndianRupee },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const stats = [
    {
      label: "Total Users",
      value: liveStats.totalUsers,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Service Providers",
      value: liveStats.totalProviders,
      icon: Briefcase,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Total Bookings",
      value: liveStats.totalBookings,
      icon: CalendarDays,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Completed Booking Value",
      value: formatCurrency(liveStats.completedBookingValue),
      icon: IndianRupee,
      color: "bg-green-50 text-green-600",
    },
  ];

  const monthlyData = liveStats.monthlyBookings || [];
  const maxMonthlyCount = Math.max(1, ...monthlyData.map(getMonthlyCount));

  const recentBookings = bookings.slice(0, 5);

  const handleNavigation = (id) => {
    setMobileMenu(false);

    const routes = {
      users: "/admin/users",
      providers: "/admin/providers",
      bookings: "/admin/bookings",
      categories: "/admin/categories",
      settings: "/admin/settings",
    };

    if (routes[id]) {
      navigate(routes[id]);
      return;
    }

    setActiveTab(id);
  };

  const BookingTable = ({ items, showService = false }) => {
    if (bookingsLoading) {
      return (
        <div className="py-12 text-center text-gray-500">
          <RefreshCw className="animate-spin mx-auto mb-3" size={24} />
          Bookings लोड हो रही हैं...
        </div>
      );
    }

    if (bookingsError) {
      return (
        <div className="py-10 text-center">
          <p className="text-red-600 text-sm mb-3">{bookingsError}</p>
          <button
            onClick={fetchDashboardData}
            className="text-[#1B8F55] font-bold text-sm"
          >
            फिर से कोशिश करें
          </button>
        </div>
      );
    }

    if (!items.length) {
      return (
        <div className="py-12 text-center text-gray-400">
          <CalendarDays size={35} className="mx-auto mb-3 opacity-50" />
          अभी कोई Booking उपलब्ध नहीं है।
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="text-xs text-gray-400 border-b">
              <th className="py-3">BOOKING ID</th>
              <th>CUSTOMER</th>
              <th>PROVIDER</th>
              {showService && <th>SERVICE</th>}
              <th>AMOUNT</th>
              <th>DATE</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {items.map((booking) => (
              <tr key={booking._id} className="border-b last:border-0 text-sm">
                <td className="py-4 font-bold text-gray-700">
                  #{getBookingId(booking)}
                </td>

                <td>
                  <p className="font-semibold text-gray-700">
                    {booking.customer?.name || "Customer"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {booking.customer?.mobile || ""}
                  </p>
                </td>

                <td>
                  <p className="font-semibold text-gray-700">
                    {booking.provider?.name || "Provider"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {booking.provider?.mobile || ""}
                  </p>
                </td>

                {showService && (
                  <td>
                    <span className="text-gray-600">
                      {booking.service || "—"}
                    </span>
                  </td>
                )}

                <td className="font-bold text-gray-700">
                  {formatCurrency(booking.price)}
                </td>

                <td className="text-gray-500">
                  {formatDate(booking.createdAt || booking.bookingDate)}
                </td>

                <td>
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusClass(
                      booking.status,
                    )}`}
                  >
                    {getStatusLabel(booking.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-[#102C24] text-white flex flex-col p-5 transition-transform duration-300 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-10 px-2">
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Kaam<span className="text-[#F57C00]">Saathi</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">ADMIN CONTROL PANEL</p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="lg:hidden text-gray-300"
          >
            <X />
          </button>
        </div>

        <div className="bg-white/10 rounded-xl p-4 mb-7 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#F57C00] flex items-center justify-center font-bold text-white">
            {adminName.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="font-bold text-sm truncate">{adminName}</p>
            <p className="text-xs text-gray-400 truncate">Super Admin</p>
          </div>
        </div>

        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 mb-3">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  activeTab === item.id
                    ? "bg-[#1B8F55] text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-5 space-y-2">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 rounded-xl text-sm font-semibold transition"
          >
            <Globe size={19} />
            Back to Website
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/10 hover:text-red-400 rounded-xl text-sm font-semibold transition"
          >
            <LogOut size={19} />
            Logout Admin
          </button>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-100 px-5 md:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="lg:hidden text-gray-600"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="font-bold text-gray-800 text-lg">Admin Panel</h2>
              <p className="text-xs text-gray-400">
                Manage your KaamSaathi platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              title="Refresh Dashboard"
              className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 hover:text-[#1B8F55]"
            >
              <RefreshCw
                size={18}
                className={
                  statsLoading || bookingsLoading ? "animate-spin" : ""
                }
              />
            </button>

            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-gray-800">{adminName}</p>
              <p className="text-xs text-gray-400">{adminEmail}</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#1B8F55] text-white flex items-center justify-center font-bold">
              {adminName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 max-w-[1600px] mx-auto">
          {/* DASHBOARD */}
          {activeTab === "dashboard" && (
            <>
              <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">
                  Dashboard Overview
                </h1>
                <p className="text-gray-500 text-sm mt-2">
                  Welcome back! Here's what's happening on your platform.
                </p>
              </div>

              {statsError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>{statsError}</span>
                  <button
                    onClick={fetchDashboardData}
                    className="font-bold underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* STATISTICS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}
                        >
                          <Icon size={22} />
                        </div>

                        <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                          Live Data
                          <ArrowUpRight size={15} />
                        </span>
                      </div>

                      <h3 className="text-2xl font-extrabold text-gray-800 mt-5">
                        {statsLoading
                          ? "..."
                          : typeof stat.value === "number"
                            ? stat.value.toLocaleString("en-IN")
                            : stat.value}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* QUICK OVERVIEW */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">
                {/* MONTHLY ACTIVITY */}
                <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="font-bold text-gray-800 text-lg">
                        Platform Activity
                      </h2>
                      <p className="text-xs text-gray-400 mt-1">
                        Monthly booking overview — live data
                      </p>
                    </div>
                    <TrendingUp className="text-[#1B8F55]" />
                  </div>

                  {statsLoading ? (
                    <div className="h-48 flex items-center justify-center text-gray-400">
                      Loading activity...
                    </div>
                  ) : monthlyData.length === 0 ? (
                    <div className="h-48 flex flex-col items-center justify-center text-gray-400">
                      <CalendarDays size={30} className="mb-2 opacity-50" />
                      अभी monthly booking data उपलब्ध नहीं है।
                    </div>
                  ) : (
                    <div className="flex items-end justify-between gap-2 sm:gap-3 h-48">
                      {monthlyData.map((item, index) => {
                        const count = getMonthlyCount(item);
                        const height =
                          count > 0
                            ? Math.max(5, (count / maxMonthlyCount) * 100)
                            : 3;

                        return (
                          <div
                            key={`${getMonthlyLabel(item)}-${index}`}
                            className="flex-1 flex flex-col justify-end items-center gap-2 h-full min-w-0"
                            title={`${getMonthlyLabel(item)}: ${count} bookings`}
                          >
                            <span className="text-[10px] text-gray-500">
                              {count}
                            </span>

                            <div
                              style={{ height: `${height}%` }}
                              className="w-full max-w-10 bg-[#1B8F55] hover:bg-[#F57C00] rounded-t-lg transition"
                            />

                            <span className="text-[10px] text-gray-400">
                              {getMonthlyLabel(item)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* PROVIDER VERIFICATION */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h2 className="font-bold text-gray-800 text-lg mb-5">
                    Provider Verification
                  </h2>

                  <div className="flex items-center justify-between py-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                        <Clock size={20} />
                      </div>
                      <span className="text-sm text-gray-600">Pending</span>
                    </div>
                    <strong>
                      {statsLoading ? "..." : liveStats.pendingProviders}
                    </strong>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                        <UserCheck size={20} />
                      </div>
                      <span className="text-sm text-gray-600">Verified</span>
                    </div>
                    <strong>
                      {statsLoading ? "..." : liveStats.verifiedProviders}
                    </strong>
                  </div>

                  <button
                    onClick={() => navigate("/admin/providers")}
                    className="w-full mt-5 bg-[#1B8F55] text-white py-3 rounded-xl text-sm font-bold hover:bg-[#11633B]"
                  >
                    Manage Providers
                  </button>
                </div>
              </div>

              {/* BOOKING STATUS SUMMARY */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                {[
                  {
                    label: "Pending",
                    value: liveStats.pendingBookings,
                    color: "text-orange-600",
                    bg: "bg-orange-50",
                  },
                  {
                    label: "Accepted",
                    value: liveStats.acceptedBookings,
                    color: "text-blue-600",
                    bg: "bg-blue-50",
                  },
                  {
                    label: "Completed",
                    value: liveStats.completedBookings,
                    color: "text-green-600",
                    bg: "bg-green-50",
                  },
                  {
                    label: "Rejected",
                    value: liveStats.rejectedBookings,
                    color: "text-red-600",
                    bg: "bg-red-50",
                  },
                  {
                    label: "Cancelled",
                    value: liveStats.cancelledBookings,
                    color: "text-gray-600",
                    bg: "bg-gray-100",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-xl border border-gray-100 p-4"
                  >
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className={`text-2xl font-extrabold mt-2 ${item.color}`}>
                      {statsLoading ? "..." : item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* RECENT BOOKINGS */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      Recent Bookings
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Latest bookings from your platform
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/admin/bookings")}
                    className="text-sm text-[#1B8F55] font-bold"
                  >
                    View All →
                  </button>
                </div>

                <BookingTable items={recentBookings} />
              </div>
            </>
          )}

          {/* BOOKINGS */}
          {activeTab === "bookings" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                All Bookings
              </h1>
              <p className="text-sm text-gray-500 mb-5">
                सभी वास्तविक customer bookings की जानकारी।
              </p>
              <BookingTable items={bookings} showService />
            </div>
          )}

          {/* REVENUE MANAGEMENT */}
          
{/* REVENUE MANAGEMENT */}
{activeTab === "revenue" && (
  <div className="space-y-6">
    {/* HEADER */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">
          Revenue Management
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Manage commission, membership and featured listing prices.
        </p>
      </div>

      <span className="w-fit px-4 py-2 rounded-full bg-orange-50 text-orange-700 text-xs font-bold">
        DEMO MODE — No Real Payments
      </span>
    </div>

    {/* STATUS MESSAGES */}
    {revenueError && (
      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
        {revenueError}
      </div>
    )}

    {revenueMessage && (
      <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
        {revenueMessage}
      </div>
    )}

    {revenueLoading ? (
      <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
        <RefreshCw className="animate-spin mx-auto mb-3 text-[#1B8F55]" size={28} />
        <p className="text-gray-500">Revenue settings लोड हो रही हैं...</p>
      </div>
    ) : (
      <>
        {/* OVERVIEW CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            {
              title: "Total Revenue",
              amount: "₹0",
              subtitle: "Actual collected revenue",
              icon: IndianRupee,
              color: "bg-green-50 text-green-600",
            },
            {
              title: "Monthly Revenue",
              amount: "₹0",
              subtitle: "Current month collection",
              icon: CalendarDays,
              color: "bg-blue-50 text-blue-600",
            },
            {
              title: "Booking Commission",
              amount: `${revenueSettings.commission.rate}%`,
              subtitle: "Configured commission rate",
              icon: TrendingUp,
              color: "bg-purple-50 text-purple-600",
            },
            {
              title: "Premium Membership",
              amount: formatCurrency(revenueSettings.premiumPlan.price),
              subtitle: `${revenueSettings.premiumPlan.duration} days plan`,
              icon: UserCheck,
              color: "bg-orange-50 text-orange-600",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                    <Icon size={23} />
                  </div>
                  <span className="text-xs text-gray-400">Overview</span>
                </div>

                <h2 className="text-2xl font-extrabold text-gray-800 mt-5">
                  {item.amount}
                </h2>

                <p className="text-sm font-semibold text-gray-700 mt-1">
                  {item.title}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* COMMISSION SETTINGS */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <TrendingUp size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Booking Commission
              </h2>
              <p className="text-xs text-gray-400">
                Proposed commission on completed bookings
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Commission Rate (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={revenueSettings.commission.rate}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    commission: {
                      ...prev.commission,
                      rate: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
              <div>
                <p className="font-semibold text-gray-700 text-sm">
                  Commission Enabled
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Configuration switch only
                </p>
              </div>
              <input
                type="checkbox"
                checked={revenueSettings.commission.enabled}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    commission: {
                      ...prev.commission,
                      enabled: e.target.checked,
                    },
                  }));
                }}
                className="w-5 h-5 accent-green-600"
              />
            </div>
          </div>
        </div>

        {/* PREMIUM PLAN */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <UserCheck size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Premium Membership
              </h2>
              <p className="text-xs text-gray-400">
                Provider premium subscription pricing
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Plan Name
              </label>
              <input
                type="text"
                value={revenueSettings.premiumPlan.name}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    premiumPlan: {
                      ...prev.premiumPlan,
                      name: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={revenueSettings.premiumPlan.price}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    premiumPlan: {
                      ...prev.premiumPlan,
                      price: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Duration (Days)
              </label>
              <input
                type="number"
                min="1"
                value={revenueSettings.premiumPlan.duration}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    premiumPlan: {
                      ...prev.premiumPlan,
                      duration: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 mt-5 p-4 rounded-xl bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={revenueSettings.premiumPlan.enabled}
              onChange={(e) => {
                setRevenueMessage("");
                setRevenueSettings((prev) => ({
                  ...prev,
                  premiumPlan: {
                    ...prev.premiumPlan,
                    enabled: e.target.checked,
                  },
                }));
              }}
              className="w-5 h-5 accent-green-600"
            />
            <span className="text-sm font-semibold text-gray-700">
              Premium Plan Enabled (Configuration Only)
            </span>
          </label>
        </div>

        {/* FEATURED LISTING */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Featured Listing
              </h2>
              <p className="text-xs text-gray-400">
                Promoted provider profile pricing
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Plan Name
              </label>
              <input
                type="text"
                value={revenueSettings.featuredPlan.name}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    featuredPlan: {
                      ...prev.featuredPlan,
                      name: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={revenueSettings.featuredPlan.price}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    featuredPlan: {
                      ...prev.featuredPlan,
                      price: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Duration (Days)
              </label>
              <input
                type="number"
                min="1"
                value={revenueSettings.featuredPlan.duration}
                onChange={(e) => {
                  setRevenueMessage("");
                  setRevenueSettings((prev) => ({
                    ...prev,
                    featuredPlan: {
                      ...prev.featuredPlan,
                      duration: e.target.value,
                    },
                  }));
                }}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 mt-5 p-4 rounded-xl bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={revenueSettings.featuredPlan.enabled}
              onChange={(e) => {
                setRevenueMessage("");
                setRevenueSettings((prev) => ({
                  ...prev,
                  featuredPlan: {
                    ...prev.featuredPlan,
                    enabled: e.target.checked,
                  },
                }));
              }}
              className="w-5 h-5 accent-green-600"
            />
            <span className="text-sm font-semibold text-gray-700">
              Featured Listing Enabled (Configuration Only)
            </span>
          </label>
        </div>

        {/* SAVE BUTTON */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-gray-800">
              Save Revenue Configuration
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Changes will be stored in MongoDB.
            </p>
          </div>

          <button
            onClick={saveRevenueSettings}
            disabled={revenueSaving}
            className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#1B8F55] text-white font-bold hover:bg-[#11633B] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {revenueSaving ? (
              <>
                <RefreshCw size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <IndianRupee size={18} />
                Save Settings
              </>
            )}
          </button>
        </div>

        {/* PAYMENT NOTICE */}
        <div className="p-5 bg-orange-50 border border-orange-100 rounded-2xl">
          <p className="font-bold text-orange-800 flex items-center gap-2">
            <Clock size={18} />
            Demo Mode Active
          </p>
          <p className="text-sm text-orange-700 mt-2">
            ये Pricing अभी केवल Configuration है। कोई वास्तविक Commission,
            Membership Payment या Featured Listing Payment collect नहीं हो रही है।
            Total Revenue और Monthly Revenue अभी ₹0 ही दिखाएँगे।
          </p>
        </div>
      </>
    )}
  </div>
)}


          {/* CATEGORIES */}
          {activeTab === "categories" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Categories Management
              </h1>

              <p className="text-sm text-gray-500">
                Categories का backend management अभी जोड़ा जाना बाकी है।
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {[
                  "इलेक्ट्रीशियन",
                  "प्लंबर",
                  "कारपेंटर",
                  "पेंटर",
                  "AC मैकेनिक",
                  "मिस्त्री",
                  "कृषि सेवाएँ",
                  "वाहन मैकेनिक",
                  "सफाई सेवाएँ",
                ].map((category) => (
                  <div
                    key={category}
                    className="border border-gray-100 rounded-xl p-4 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-green-50 text-[#1B8F55] rounded-xl flex items-center justify-center">
                      <Tags size={20} />
                    </div>
                    <span className="font-semibold text-gray-700">
                      {category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === "settings" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 max-w-2xl">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Admin Settings
              </h1>

              <p className="text-sm text-gray-500 mb-6">
                Admin account settings यहाँ आएँगी।
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Admin Name
                  </label>
                  <input
                    value={adminName}
                    readOnly
                    className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Admin Email
                  </label>
                  <input
                    type="text"
                    value={adminEmail}
                    readOnly
                    className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 outline-none"
                  />
                </div>

                <p className="text-xs text-gray-400">
                  Account settings update करने की सुविधा अभी backend में उपलब्ध
                  नहीं है।
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
