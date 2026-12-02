
import { useEffect, useMemo, useState } from "react";
import {
  Search, CalendarDays, Eye, X, Clock, CheckCircle,
  XCircle, IndianRupee, MapPin, User, Phone, Filter,
  ClipboardList, Briefcase, RefreshCw, AlertCircle,
  ArrowUpRight, TrendingUp, CalendarCheck, ChevronDown,
  FileText, ShieldCheck
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API = "https://kaamsaathi-17md.onrender.com/api";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  accepted: "bg-blue-50 text-blue-700 ring-blue-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-red-50 text-red-700 ring-red-200",
  cancelled: "bg-gray-100 text-gray-600 ring-gray-200",
};

const statusLabels = {
  pending: "Pending",
  accepted: "Accepted",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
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

const getBookingId = (id) =>
  id ? `KS${String(id).slice(-8).toUpperCase()}` : "—";

const Bookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const getToken = () =>
    localStorage.getItem("kaamsaathi_admin_token");

  const handleUnauthorized = () => {
    localStorage.removeItem("kaamsaathi_admin_token");
    localStorage.removeItem("kaamsaathi_admin");
    navigate("/admin/login", { replace: true });
  };

  const fetchBookings = async () => {
    try {
      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      setLoading(true);
      setError("");

      const response = await fetch(`${API}/admin/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Bookings fetch नहीं हो सकीं।");
      }

      const list = Array.isArray(data.bookings) ? data.bookings : [];
      setBookings(list);

      setSelectedBooking((previous) =>
        previous ? list.find((item) => item._id === previous._id) || null : null
      );
    } catch (err) {
      console.error("Admin Bookings Error:", err);
      setError(err.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const token = getToken();

      if (!token) {
        handleUnauthorized();
        return;
      }

      const confirmed = window.confirm(
        `क्या आप booking status "${statusLabels[status]}" करना चाहते हैं?`
      );

      if (!confirmed) return;

      setUpdating(true);
      setError("");
      setSuccessMessage("");

      const response = await fetch(`${API}/admin/bookings/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Status update नहीं हुआ।");
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === id ? data.booking : booking
        )
      );

      setSelectedBooking(data.booking);
      setSuccessMessage("Booking status successfully update हो गया।");
    } catch (err) {
      console.error("Update Booking Error:", err);
      setError(err.message || "Status update नहीं हो सका।");
    } finally {
      setUpdating(false);
    }
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const text = [
        getBookingId(booking._id),
        booking._id,
        booking.customer?.name,
        booking.customer?.mobile,
        booking.provider?.name,
        booking.provider?.mobile,
        booking.service,
        booking.village,
      ].join(" ").toLowerCase();

      const matchesSearch = text.includes(search.toLowerCase().trim());
      const matchesFilter =
        filter === "All" || booking.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [bookings, search, filter]);

  const completedValue = bookings
    .filter((booking) => booking.status === "completed")
    .reduce((sum, booking) => sum + (Number(booking.price) || 0), 0);

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
      color: "bg-blue-50 text-blue-600",
      accent: "bg-blue-500",
    },
    {
      label: "Pending Bookings",
      value: bookings.filter((b) => b.status === "pending").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
      accent: "bg-amber-500",
    },
    {
      label: "Accepted Bookings",
      value: bookings.filter((b) => b.status === "accepted").length,
      icon: Briefcase,
      color: "bg-violet-50 text-violet-600",
      accent: "bg-violet-500",
    },
    {
      label: "Completed Bookings",
      value: bookings.filter((b) => b.status === "completed").length,
      icon: CalendarCheck,
      color: "bg-emerald-50 text-emerald-600",
      accent: "bg-emerald-500",
    },
  ];

  const clearFilters = () => {
    setSearch("");
    setFilter("All");
  };

  return (
    <div className="min-h-screen bg-[#F6F8F7] space-y-7 pb-10">

      {/* PREMIUM PAGE HEADER */}
      <section className="relative overflow-hidden rounded-[26px] bg-[#102C24] p-6 md:p-8 text-white shadow-lg">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-2xl" />
        <div className="absolute right-40 -bottom-32 h-64 w-64 rounded-full bg-orange-400/10 blur-2xl" />

        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-200 mb-4">
              <ShieldCheck size={14} />
              KAAMSAATHI ADMINISTRATION
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Bookings Management
            </h1>

            <p className="text-sm text-gray-300 mt-2 max-w-xl">
              Manage, monitor और track करें अपने platform की सभी service bookings।
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-5 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={14} />
                Live Booking Records
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-500" />
              <span>{bookings.length} Total Records</span>
            </div>
          </div>

          <button
            onClick={fetchBookings}
            disabled={loading}
            className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#145B3A] hover:bg-emerald-50 transition disabled:opacity-60"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Refresh Data
          </button>
        </div>
      </section>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700 flex items-start gap-3">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm flex-1">{error}</p>
          <button onClick={() => setError("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700 flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{successMessage}</p>
          <button onClick={() => setSuccessMessage("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* STATISTICS */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-gray-800">
              Booking Overview
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Real-time platform statistics
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Live Data
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.label}
                    </p>
                    <h3 className="text-3xl font-extrabold text-gray-800 mt-3">
                      {loading ? "—" : stat.value.toLocaleString("en-IN")}
                    </h3>
                  </div>

                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <div className={`absolute bottom-0 left-0 h-1 w-full ${stat.accent} opacity-70`} />
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPLETED VALUE */}
      <section className="rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-orange-50 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <IndianRupee size={27} />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-500">
              Completed Booking Value
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-1">
              {loading ? "—" : formatCurrency(completedValue)}
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Completed bookings का कुल मूल्य, payment confirmation नहीं।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-emerald-700 text-sm font-bold">
          <TrendingUp size={18} />
          Completed Bookings
          <ArrowUpRight size={17} />
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div>
            <h2 className="text-lg font-extrabold text-gray-800">
              All Bookings
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Find bookings by ID, customer, provider or service.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full xl:max-w-2xl">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search booking, name, mobile..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 transition"
              />
            </div>

            <div className="relative sm:w-48">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-9 text-sm outline-none focus:bg-white focus:border-emerald-500"
              >
                <option value="All">All Status</option>
                {Object.keys(statusLabels).map((status) => (
                  <option key={status} value={status}>
                    {statusLabels[status]}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {["All", ...Object.keys(statusLabels)].map((status) => {
            const active = filter === status;

            return (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#145B3A] text-white shadow-md shadow-emerald-900/10"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {status === "All" ? "All Bookings" : statusLabels[status]}
              </button>
            );
          })}
        </div>
      </section>

      {/* BOOKING RECORDS */}
      <section className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        <div className="p-5 md:p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-gray-800">
              Booking Records
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Complete booking details and status
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 px-4 py-2 text-xs font-bold text-gray-600">
            {filteredBookings.length} Results
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4 font-bold">Booking</th>
                <th className="px-5 py-4 font-bold">Customer</th>
                <th className="px-5 py-4 font-bold">Provider</th>
                <th className="px-5 py-4 font-bold">Service</th>
                <th className="px-5 py-4 font-bold">Amount</th>
                <th className="px-5 py-4 font-bold">Status</th>
                <th className="px-5 py-4 text-right font-bold">Action</th>
              </tr>
            </thead>

            <tbody>
              {!loading && filteredBookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="border-t border-gray-100 hover:bg-emerald-50/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-extrabold text-gray-800">
                      {getBookingId(booking._id)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(booking.bookingDate)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-gray-700">
                      {booking.customer?.name || "Customer"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {booking.customer?.mobile || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-gray-700">
                      {booking.provider?.name || "Provider"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {booking.provider?.mobile || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-700">
                      {booking.service || "—"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {booking.village || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm font-extrabold text-gray-800">
                    {formatCurrency(booking.price)}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ring-1 ring-inset ${statusStyles[booking.status] || "bg-gray-100 text-gray-600 ring-gray-200"}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {statusLabels[booking.status] || booking.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-[#145B3A] hover:text-white hover:border-[#145B3A] transition"
                    >
                      <Eye size={15} />
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {loading && (
            <div className="py-20 text-center">
              <RefreshCw size={28} className="mx-auto mb-3 animate-spin text-emerald-600" />
              <p className="text-sm font-semibold text-gray-500">
                Loading booking records...
              </p>
            </div>
          )}

          {!loading && filteredBookings.length === 0 && (
            <div className="py-16 text-center">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                <Search size={27} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-700">
                No Bookings Found
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                Search या status filter बदलकर दोबारा कोशिश करें।
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 hover:bg-emerald-100"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {!loading && bookings.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Showing {filteredBookings.length} of {bookings.length} bookings</span>
            <span>KaamSaathi Booking Management</span>
          </div>
        )}
      </section>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-50 bg-[#071B14]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-[26px] overflow-hidden shadow-2xl max-h-[94vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative overflow-hidden bg-[#102C24] p-6 md:p-7 text-white">
              <div className="absolute -right-10 -top-16 w-48 h-48 rounded-full bg-emerald-400/10" />

              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-widest text-emerald-300">
                    BOOKING DETAILS
                  </span>
                  <h2 className="text-2xl font-extrabold mt-2">
                    {getBookingId(selectedBooking._id)}
                  </h2>
                  <p className="text-xs text-gray-300 mt-1">
                    {formatDate(selectedBooking.bookingDate)} · {selectedBooking.bookingTime || "Time not specified"}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="relative h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-5 md:p-7 space-y-5">
              {/* Amount */}
              <div className="rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Booking Amount
                  </p>
                  <h3 className="text-3xl font-extrabold text-[#145B3A] mt-1">
                    {formatCurrency(selectedBooking.price)}
                  </h3>
                </div>

                <span className={`rounded-full px-3 py-2 text-xs font-bold ring-1 ring-inset ${statusStyles[selectedBooking.status] || ""}`}>
                  {statusLabels[selectedBooking.status] || selectedBooking.status}
                </span>
              </div>

              {/* People */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 text-emerald-700 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                      <User size={18} />
                    </div>
                    <h3 className="font-extrabold text-sm">Customer</h3>
                  </div>

                  <p className="font-bold text-gray-800">
                    {selectedBooking.customer?.name || "Customer"}
                  </p>
                  <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
                    <Phone size={14} />
                    {selectedBooking.customer?.mobile || "Not available"}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 text-orange-600 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-orange-50 flex items-center justify-center">
                      <Briefcase size={18} />
                    </div>
                    <h3 className="font-extrabold text-sm">Service Provider</h3>
                  </div>

                  <p className="font-bold text-gray-800">
                    {selectedBooking.provider?.name || "Provider"}
                  </p>
                  <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
                    <Phone size={14} />
                    {selectedBooking.provider?.mobile || "Not available"}
                  </p>
                </div>
              </div>

              {/* Service Info */}
              <div className="rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText size={18} className="text-emerald-700" />
                  <h3 className="font-extrabold text-gray-800">
                    Service Information
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500">Service</span>
                    <span className="font-bold text-gray-800 text-right">
                      {selectedBooking.service || "—"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <MapPin size={15} /> Village
                    </span>
                    <span className="font-bold text-gray-800">
                      {selectedBooking.village || "—"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <CalendarDays size={15} /> Booking Date
                    </span>
                    <span className="font-bold text-gray-800">
                      {formatDate(selectedBooking.bookingDate)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <Clock size={15} /> Booking Time
                    </span>
                    <span className="font-bold text-gray-800">
                      {selectedBooking.bookingTime || "—"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <p className="text-xs font-bold text-gray-500 mb-2">
                    Problem Description
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedBooking.problemDescription || "No description provided."}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-1">
                {selectedBooking.status === "pending" && (
                  <>
                    <button
                      disabled={updating}
                      onClick={() => updateStatus(selectedBooking._id, "accepted")}
                      className="flex-1 min-w-[130px] rounded-xl bg-[#145B3A] hover:bg-[#0D472C] disabled:opacity-50 text-white py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition"
                    >
                      <CheckCircle size={17} />
                      Accept Booking
                    </button>

                    <button
                      disabled={updating}
                      onClick={() => updateStatus(selectedBooking._id, "rejected")}
                      className="flex-1 min-w-[130px] rounded-xl bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition"
                    >
                      <XCircle size={17} />
                      Reject Booking
                    </button>
                  </>
                )}

                {selectedBooking.status === "accepted" && (
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(selectedBooking._id, "completed")}
                    className="flex-1 rounded-xl bg-[#145B3A] hover:bg-[#0D472C] disabled:opacity-50 text-white py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <CheckCircle size={17} />
                    Mark as Completed
                  </button>
                )}

                {updating && (
                  <p className="w-full text-center text-xs text-gray-400">
                    Updating booking status...
                  </p>
                )}

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-bold text-gray-600 hover:bg-gray-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
