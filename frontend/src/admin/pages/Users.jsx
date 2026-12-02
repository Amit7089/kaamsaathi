
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Users,
  UserCheck,
  UserX,
  Phone,
  Eye,
  Ban,
  CheckCircle,
  Trash2,
  X,
  Filter,
  UserPlus,
  RefreshCw,
  ShieldCheck,
  MapPin,
  CalendarDays,
} from "lucide-react";

const API = "https://kaamsaathi-17md.onrender.com/api";

const UsersPage = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("customer");
  const [selectedUser, setSelectedUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");

  // ADMIN TOKEN
  const getToken = () =>
    localStorage.getItem("kaamsaathi_admin_token");

  // HANDLE AUTH ERRORS
  const handleAuthError = () => {
    localStorage.removeItem("kaamsaathi_admin_token");
    localStorage.removeItem("kaamsaathi_admin");
    navigate("/admin/login", { replace: true });
  };

  // FETCH USERS FROM DATABASE
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(`${API}/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleAuthError();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Users fetch नहीं हो पाए।");
      }

      setUsers(Array.isArray(data.users) ? data.users : []);
    } catch (err) {
      console.error("Users Fetch Error:", err);
      setError(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CUSTOMER STATISTICS
  const customers = users.filter((user) => user.role === "customer");

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (user) => !user.isBlocked
  ).length;

  const blockedCustomers = customers.filter(
    (user) => user.isBlocked
  ).length;

  // BLOCK / UNBLOCK USER
  const toggleUserStatus = async (user) => {
    const newStatus = !user.isBlocked;
    const action = newStatus ? "Block" : "Unblock";

    if (
      !window.confirm(
        `क्या आप ${user.name} को ${action} करना चाहते हैं?`
      )
    ) {
      return;
    }

    try {
      setActionLoading(user._id);
      setError("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        `${API}/admin/users/${user._id}/status`,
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
        handleAuthError();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Status update नहीं हुआ।");
      }

      setUsers((prev) =>
        prev.map((item) =>
          item._id === user._id
            ? { ...item, isBlocked: newStatus }
            : item
        )
      );

      setSelectedUser((prev) =>
        prev?._id === user._id
          ? { ...prev, isBlocked: newStatus }
          : prev
      );

      window.alert(data.message);
    } catch (err) {
      console.error("User Status Error:", err);
      window.alert(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setActionLoading("");
    }
  };

  // DELETE USER
  const deleteUser = async (user) => {
    const confirmed = window.confirm(
      `क्या आप ${user.name} को स्थायी रूप से Delete करना चाहते हैं?\n\nयह कार्रवाई वापस नहीं की जा सकती।`
    );

    if (!confirmed) return;

    try {
      setActionLoading(user._id);
      setError("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        `${API}/admin/users/${user._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleAuthError();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "User Delete नहीं हुआ।");
      }

      setUsers((prev) =>
        prev.filter((item) => item._id !== user._id)
      );

      setSelectedUser((prev) =>
        prev?._id === user._id ? null : prev
      );

      window.alert(data.message || "User deleted successfully.");
    } catch (err) {
      console.error("Delete User Error:", err);
      window.alert(err.message || "Server से कनेक्शन नहीं हो पाया।");
    } finally {
      setActionLoading("");
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("hi-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // SEARCH AND FILTER
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        (user.name || "").toLowerCase().includes(searchText) ||
        (user.mobile || "").includes(searchText) ||
        (user.village || "").toLowerCase().includes(searchText);

      const matchesStatus =
        filter === "All" ||
        (filter === "Active" && !user.isBlocked) ||
        (filter === "Blocked" && user.isBlocked);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [users, search, filter, roleFilter]);

  return (
    <div className="min-h-screen bg-[#F5F7FA]">

      {/* HEADER */}
      <header className="bg-[#102C24] text-white px-5 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#1B8F55] rounded-xl flex items-center justify-center">
              <Users size={23} />
            </div>

            <div>
              <h1 className="text-xl md:text-2xl font-extrabold">
                Kaam<span className="text-[#F57C00]">Saathi</span> Admin
              </h1>
              <p className="text-xs text-gray-400">
                Customer Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchUsers}
              disabled={loading}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 px-3 py-2.5 rounded-xl text-sm font-semibold"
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

        {/* PAGE TITLE */}
        <div className="mb-7">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Customer Management
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            KaamSaathi पर Registered Customers की वास्तविक जानकारी।
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            <p className="font-semibold">{error}</p>

            <button
              onClick={fetchUsers}
              className="mt-2 text-sm font-bold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* CUSTOMER STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users size={22} />
              </div>
              <span className="text-xs text-blue-600">Live Data</span>
            </div>

            <h3 className="text-3xl font-extrabold text-gray-800 mt-4">
              {loading ? "..." : totalCustomers}
            </h3>

            <p className="text-sm text-gray-500">Total Customers</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <UserCheck size={22} />
              </div>
              <span className="text-xs text-green-600">Active</span>
            </div>

            <h3 className="text-3xl font-extrabold text-gray-800 mt-4">
              {loading ? "..." : activeCustomers}
            </h3>

            <p className="text-sm text-gray-500">Active Customers</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <UserX size={22} />
              </div>
              <span className="text-xs text-red-600">Blocked</span>
            </div>

            <h3 className="text-3xl font-extrabold text-gray-800 mt-4">
              {loading ? "..." : blockedCustomers}
            </h3>

            <p className="text-sm text-gray-500">Blocked Customers</p>
          </div>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-5 mb-6">

          <div className="flex flex-col lg:flex-row gap-3 lg:items-center">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-3.5 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="नाम, मोबाइल या गाँव से Search करें..."
                className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#1B8F55]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="flex items-center gap-2">
                <Filter size={18} className="text-gray-400" />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="border border-gray-200 rounded-xl px-4 py-3 outline-none bg-white text-sm w-full"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active Customers</option>
                  <option value="Blocked">Blocked Customers</option>
                </select>
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 outline-none bg-white text-sm"
              >
                <option value="customer">Customers Only</option>
                <option value="provider">Providers Only</option>
                <option value="All">All Users</option>
              </select>

            </div>
          </div>
        </div>

        {/* USERS TABLE */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-800">
                Registered Customers
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                {filteredUsers.length} Users Found
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-green-50 text-[#1B8F55] flex items-center justify-center">
              <UserPlus size={20} />
            </div>
          </div>

          {loading ? (
            <div className="p-16 text-center">
              <RefreshCw
                size={35}
                className="mx-auto text-[#1B8F55] animate-spin mb-3"
              />
              <p className="text-gray-500 font-medium">
                Customers Loading...
              </p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-12 text-center">
              <Users size={45} className="mx-auto text-gray-300 mb-3" />

              <h3 className="font-bold text-gray-700">
                कोई Customer नहीं मिला
              </h3>

              <p className="text-sm text-gray-400 mt-1">
                Search या Filter बदलकर देखें।
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">

                <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Mobile</th>
                    <th className="px-5 py-4">Village</th>
                    <th className="px-5 py-4">Joined Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="border-t border-gray-100 hover:bg-gray-50/70 transition"
                    >

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-100 text-[#1B8F55] flex items-center justify-center font-bold">
                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                          </div>

                          <div>
                            <p className="font-bold text-gray-800 text-sm">
                              {user.name || "N/A"}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID: {user._id?.slice(-8).toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700 flex items-center gap-2">
                          <Phone size={14} />
                          {user.mobile || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700 flex items-center gap-2">
                          <MapPin size={14} className="text-gray-400" />
                          {user.village || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-600">
                          {formatDate(user.createdAt)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1 items-start">

                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                              user.isBlocked
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {user.isBlocked ? "Blocked" : "Active"}
                          </span>

                          {user.isVerified && (
                            <span className="text-xs text-blue-600 flex items-center gap-1">
                              <ShieldCheck size={13} />
                              Verified
                            </span>
                          )}

                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">

                          <button
                            onClick={() => setSelectedUser(user)}
                            title="View Customer"
                            className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => toggleUserStatus(user)}
                            disabled={actionLoading === user._id}
                            title={user.isBlocked ? "Unblock User" : "Block User"}
                            className={`w-9 h-9 rounded-lg flex items-center justify-center disabled:opacity-50 ${
                              user.isBlocked
                                ? "bg-green-50 text-green-600 hover:bg-green-100"
                                : "bg-orange-50 text-orange-600 hover:bg-orange-100"
                            }`}
                          >
                            {actionLoading === user._id ? (
                              <RefreshCw size={17} className="animate-spin" />
                            ) : user.isBlocked ? (
                              <CheckCircle size={17} />
                            ) : (
                              <Ban size={17} />
                            )}
                          </button>

                          <button
                            onClick={() => deleteUser(user)}
                            disabled={actionLoading === user._id}
                            title="Delete User"
                            className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 disabled:opacity-50"
                          >
                            {actionLoading === user._id ? (
                              <RefreshCw size={17} className="animate-spin" />
                            ) : (
                              <Trash2 size={17} />
                            )}
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          KaamSaathi Admin Panel • Live Customer Management
        </p>

      </main>

      {/* CUSTOMER DETAILS MODAL */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-md p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setSelectedUser(null)}
              className="absolute right-5 top-5 w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500"
            >
              <X size={19} />
            </button>

            <div className="text-center pt-3">
              <div className="w-20 h-20 bg-green-100 text-[#1B8F55] rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                {selectedUser.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <h2 className="text-xl font-extrabold text-gray-800 mt-4">
                {selectedUser.name}
              </h2>

              <span
                className={`inline-block mt-2 px-4 py-1.5 rounded-full text-xs font-bold ${
                  selectedUser.isBlocked
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {selectedUser.isBlocked ? "Blocked" : "Active"}
              </span>
            </div>

            <div className="space-y-4 mt-7">

              <div>
                <p className="text-xs text-gray-400">User ID</p>
                <p className="font-semibold text-gray-700 mt-1 break-all">
                  {selectedUser._id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <Phone size={14} /> Mobile Number
                </p>
                <p className="font-semibold text-gray-700 mt-1">
                  {selectedUser.mobile || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <MapPin size={14} /> Village
                </p>
                <p className="font-semibold text-gray-700 mt-1">
                  {selectedUser.village || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Account Role</p>
                <p className="font-semibold text-gray-700 mt-1 capitalize">
                  {selectedUser.role}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <CalendarDays size={14} /> Registration Date
                </p>
                <p className="font-semibold text-gray-700 mt-1">
                  {formatDate(selectedUser.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Account Verification</p>
                <p className="font-semibold text-gray-700 mt-1">
                  {selectedUser.isVerified ? "Verified" : "Not Verified"}
                </p>
              </div>

            </div>

            <button
              onClick={() => toggleUserStatus(selectedUser)}
              disabled={actionLoading === selectedUser._id}
              className={`w-full mt-5 py-3 rounded-xl font-bold disabled:opacity-50 ${
                selectedUser.isBlocked
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
            >
              {actionLoading === selectedUser._id
                ? "Please Wait..."
                : selectedUser.isBlocked
                ? "Unblock Customer"
                : "Block Customer"}
            </button>

            <button
              onClick={() => deleteUser(selectedUser)}
              disabled={actionLoading === selectedUser._id}
              className="w-full mt-3 bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-xl font-bold disabled:opacity-50"
            >
              Delete Customer
            </button>

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-bold"
            >
              Close Details
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default UsersPage;
