
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Briefcase,
  UserCheck,
  Clock,
  UserX,
  MapPin,
  Phone,
  Eye,
  CheckCircle,
  XCircle,
  Ban,
  Star,
  X,
  Filter,
  ShieldCheck,
  Award,
  CalendarDays,
  IndianRupee,
  RefreshCw,
} from "lucide-react";

const API_URL = "https://kaamsaathi-17md.onrender.com/api/admin";

const Providers = () => {
  const navigate = useNavigate();

  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");

  // GET PROVIDERS
  const fetchProviders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("kaamsaathi_admin_token");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await fetch(`${API_URL}/providers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("kaamsaathi_admin_token");
        localStorage.removeItem("kaamsaathi_admin");
        navigate("/admin/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Providers fetch नहीं हो पाए।");
      }

      setProviders(data.providers || []);
    } catch (err) {
      console.error("Providers Fetch Error:", err);
      setError(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  // GET DISPLAY STATUS
  const getStatus = (provider) => {
    if (provider.isBlocked) return "Blocked";

    const status = provider.verificationStatus || "pending";

    if (status === "verified") return "Verified";
    if (status === "rejected") return "Rejected";

    return "Pending";
  };

  // UPDATE VERIFICATION
  const updateVerification = async (provider, verificationStatus) => {
    const actionText =
      verificationStatus === "verified"
        ? "Verify"
        : verificationStatus === "rejected"
        ? "Reject"
        : "Move to Pending";

    const confirmed = window.confirm(
      `क्या आप ${provider.name} को ${actionText} करना चाहते हैं?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(provider._id);
      setError("");

      const token = localStorage.getItem("kaamsaathi_admin_token");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await fetch(
        `${API_URL}/providers/${provider._id}/verification`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ verificationStatus }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("kaamsaathi_admin_token");
        localStorage.removeItem("kaamsaathi_admin");
        navigate("/admin/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Verification update नहीं हुआ।");
      }

      const updatedProvider = {
        ...provider,
        verificationStatus,
        isVerified: verificationStatus === "verified",
      };

      setProviders((prev) =>
        prev.map((item) =>
          item._id === provider._id ? updatedProvider : item
        )
      );

      setSelectedProvider((prev) =>
        prev?._id === provider._id ? updatedProvider : prev
      );

      window.alert(data.message);
    } catch (err) {
      console.error("Verification Error:", err);
      window.alert(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setActionLoading("");
    }
  };

  // BLOCK / UNBLOCK PROVIDER
  const toggleProviderBlock = async (provider) => {
    const newStatus = !provider.isBlocked;

    const confirmed = window.confirm(
      newStatus
        ? `क्या आप ${provider.name} को Block करना चाहते हैं?`
        : `क्या आप ${provider.name} को Unblock करना चाहते हैं?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(provider._id);
      setError("");

      const token = localStorage.getItem("kaamsaathi_admin_token");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await fetch(
        `${API_URL}/providers/${provider._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isBlocked: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("kaamsaathi_admin_token");
        localStorage.removeItem("kaamsaathi_admin");
        navigate("/admin/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Provider status update नहीं हुआ।");
      }

      const updatedProvider = {
        ...provider,
        isBlocked: newStatus,
      };

      setProviders((prev) =>
        prev.map((item) =>
          item._id === provider._id ? updatedProvider : item
        )
      );

      setSelectedProvider((prev) =>
        prev?._id === provider._id ? updatedProvider : prev
      );

      window.alert(data.message);
    } catch (err) {
      console.error("Provider Block Error:", err);
      window.alert(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setActionLoading("");
    }
  };

  // STATUS COUNTS
  const pending = providers.filter(
    (p) => getStatus(p) === "Pending"
  ).length;

  const verified = providers.filter(
    (p) => getStatus(p) === "Verified"
  ).length;

  const rejected = providers.filter(
    (p) => getStatus(p) === "Rejected"
  ).length;

  const blocked = providers.filter(
    (p) => getStatus(p) === "Blocked"
  ).length;

  // SEARCH AND FILTER
  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (provider.name || "").toLowerCase().includes(searchText) ||
        (provider.mobile || "").includes(searchText) ||
        (provider.village || "").toLowerCase().includes(searchText) ||
        (provider.service || "").toLowerCase().includes(searchText);

      let matchesFilter = true;

      if (filter !== "All") {
        const status = provider.isBlocked
          ? "Blocked"
          : provider.verificationStatus === "verified"
          ? "Verified"
          : provider.verificationStatus === "rejected"
          ? "Rejected"
          : "Pending";

        matchesFilter = status === filter;
      }

      return matchesSearch && matchesFilter;
    });
  }, [providers, search, filter]);

  // DATE FORMAT
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("hi-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // STATUS STYLE
  const statusStyle = {
    Pending: "bg-orange-100 text-orange-700",
    Verified: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Blocked: "bg-gray-200 text-gray-700",
  };

  const statCards = [
    {
      label: "Total Providers",
      value: providers.length,
      icon: Briefcase,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Verified",
      value: verified,
      icon: UserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Pending",
      value: pending,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Rejected / Blocked",
      value: rejected + blocked,
      icon: UserX,
      color: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA]">

      {/* HEADER */}
      <header className="bg-[#102C24] text-white px-5 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#1B8F55] rounded-xl flex items-center justify-center">
              <Briefcase size={23} />
            </div>

            <div>
              <h1 className="text-xl md:text-2xl font-extrabold">
                Kaam<span className="text-[#F57C00]">Saathi</span>
              </h1>
              <p className="text-xs text-gray-400">
                Provider Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchProviders}
              disabled={loading}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={() => navigate("/admin/dashboard")}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl text-sm font-semibold"
            >
              <ArrowLeft size={17} />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8">

        {/* TITLE */}
        <div className="mb-7">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Service Providers
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            सभी Registered Service Providers की जानकारी और Verification मैनेज करें।
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            <p className="font-semibold">{error}</p>
            <button
              onClick={fetchProviders}
              className="mt-2 text-sm font-bold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-xs text-gray-400">Live</span>
                </div>

                <h3 className="text-3xl font-extrabold text-gray-800 mt-4">
                  {stat.value}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* SEARCH AND FILTER */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-3.5 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="नाम, मोबाइल, गाँव या सर्विस से Search करें..."
                className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#1B8F55]"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-400" />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1B8F55] bg-white text-sm w-full md:w-auto"
              >
                <option value="All">All Providers</option>
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>

          </div>
        </div>

        {/* PROVIDER TABLE */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-gray-800">
                Registered Providers
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {filteredProviders.length} Providers Found
              </p>
            </div>

            <div className="w-10 h-10 bg-green-50 text-[#1B8F55] rounded-xl flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
          </div>

          {loading ? (
            <div className="p-16 text-center">
              <RefreshCw
                size={35}
                className="mx-auto text-[#1B8F55] animate-spin mb-3"
              />
              <p className="text-gray-500 font-medium">
                Providers Loading...
              </p>
            </div>
          ) : filteredProviders.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase size={45} className="mx-auto text-gray-300 mb-3" />
              <h3 className="font-bold text-gray-700">
                कोई Provider नहीं मिला
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                Search या Filter बदलकर देखें।
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">

                <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <tr>
                    <th className="px-5 py-4">Provider</th>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Experience</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProviders.map((provider) => {
                    const status = getStatus(provider);
                    const isBusy = actionLoading === provider._id;

                    return (
                      <tr
                        key={provider._id}
                        className="border-t border-gray-100 hover:bg-gray-50/70"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 text-[#1B8F55] rounded-full flex items-center justify-center font-bold">
                              {provider.name?.charAt(0)?.toUpperCase() || "P"}
                            </div>

                            <div>
                              <p className="font-bold text-sm text-gray-800">
                                {provider.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                {provider.mobile}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-700">
                          {provider.service || "Not Added"}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {provider.village || "Not Added"}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {provider.experience || "Not Added"}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {provider.startingPrice > 0
                            ? `₹${provider.startingPrice}`
                            : "Not Added"}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${statusStyle[status]}`}>
                            {status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">

                            <button
                              title="View Profile"
                              onClick={() => setSelectedProvider(provider)}
                              className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-100"
                            >
                              <Eye size={17} />
                            </button>

                            {!provider.isBlocked && status !== "Verified" && (
                              <>
                                <button
                                  title="Verify Provider"
                                  disabled={isBusy}
                                  onClick={() => updateVerification(provider, "verified")}
                                  className="w-9 h-9 bg-green-50 text-green-600 rounded-lg flex items-center justify-center hover:bg-green-100 disabled:opacity-50"
                                >
                                  {isBusy ? (
                                    <RefreshCw size={17} className="animate-spin" />
                                  ) : (
                                    <CheckCircle size={17} />
                                  )}
                                </button>

                                {status !== "Rejected" && (
                                  <button
                                    title="Reject Provider"
                                    disabled={isBusy}
                                    onClick={() => updateVerification(provider, "rejected")}
                                    className="w-9 h-9 bg-red-50 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-100 disabled:opacity-50"
                                  >
                                    <XCircle size={17} />
                                  </button>
                                )}
                              </>
                            )}

                            <button
                              title={provider.isBlocked ? "Unblock Provider" : "Block Provider"}
                              disabled={isBusy}
                              onClick={() => toggleProviderBlock(provider)}
                              className="w-9 h-9 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center hover:bg-orange-100 disabled:opacity-50"
                            >
                              {isBusy ? (
                                <RefreshCw size={17} className="animate-spin" />
                              ) : provider.isBlocked ? (
                                <CheckCircle size={17} />
                              ) : (
                                <Ban size={17} />
                              )}
                            </button>

                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
          )}

        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          KaamSaathi Admin Panel • Live Provider Management
        </p>

      </main>

      {/* PROVIDER DETAILS MODAL */}
      {selectedProvider && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">

            <button
              onClick={() => setSelectedProvider(null)}
              className="absolute right-5 top-5 w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500"
            >
              <X size={19} />
            </button>

            <div className="text-center pt-3">
              <div className="w-20 h-20 bg-green-100 text-[#1B8F55] rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                {selectedProvider.name?.charAt(0)?.toUpperCase() || "P"}
              </div>

              <h2 className="text-xl font-extrabold text-gray-800 mt-4">
                {selectedProvider.name}
              </h2>

              <span className={`inline-block mt-2 px-4 py-1.5 rounded-full text-xs font-bold ${statusStyle[getStatus(selectedProvider)]}`}>
                {getStatus(selectedProvider)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-7">

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Briefcase size={13} /> Service
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.service || "Not Added"}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Award size={13} /> Experience
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.experience || "Not Added"}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Phone size={13} /> Mobile
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.mobile}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <MapPin size={13} /> Village
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.village || "Not Added"}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <IndianRupee size={13} /> Starting Price
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.startingPrice > 0
                    ? `₹${selectedProvider.startingPrice}`
                    : "Not Added"}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <ShieldCheck size={13} /> Verification
                </p>
                <p className="font-bold text-gray-700 mt-2">
                  {selectedProvider.isVerified ? "Verified" : "Not Verified"}
                </p>
              </div>

            </div>

            <div className="mt-5">
              <p className="text-xs text-gray-400 flex items-center gap-1">
                <CalendarDays size={13} /> Joined Date
              </p>
              <p className="font-semibold text-gray-700 mt-1">
                {formatDate(selectedProvider.createdAt)}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-xs text-gray-400 mb-1">About Provider</p>
              <p className="text-sm text-gray-600 leading-6">
                {selectedProvider.description || "Provider ने अभी जानकारी नहीं जोड़ी है।"}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-7">

              {!selectedProvider.isBlocked &&
                getStatus(selectedProvider) !== "Verified" && (
                  <>
                    <button
                      disabled={actionLoading === selectedProvider._id}
                      onClick={() => updateVerification(selectedProvider, "verified")}
                      className="flex-1 bg-[#1B8F55] text-white py-3 rounded-xl font-bold disabled:opacity-50"
                    >
                      Verify Provider
                    </button>

                    <button
                      disabled={actionLoading === selectedProvider._id}
                      onClick={() => updateVerification(selectedProvider, "rejected")}
                      className="flex-1 bg-red-50 text-red-600 py-3 rounded-xl font-bold disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </>
                )}

              <button
                disabled={actionLoading === selectedProvider._id}
                onClick={() => toggleProviderBlock(selectedProvider)}
                className="w-full bg-orange-50 text-orange-600 py-3 rounded-xl font-bold disabled:opacity-50"
              >
                {selectedProvider.isBlocked
                  ? "Unblock Provider"
                  : "Block Provider"}
              </button>

              <button
                onClick={() => setSelectedProvider(null)}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold"
              >
                Close Details
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Providers;
