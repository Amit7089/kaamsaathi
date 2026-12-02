
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(
        "https://kaamsaathi-17md.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Admin login failed.");
      }

      if (!data.token || !data.admin) {
        throw new Error("Invalid server response.");
      }

      // Admin data ko alag store karna hai
      localStorage.setItem("kaamsaathi_admin_token", data.token);
      localStorage.setItem(
        "kaamsaathi_admin",
        JSON.stringify(data.admin)
      );

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.message || "Server se connection nahi ho paaya."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#102C24] flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#1B8F55]/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#F57C00]/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1B8F55] rounded-2xl text-white shadow-lg mb-4">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-extrabold text-white">
            Kaam<span className="text-[#F57C00]">Saathi</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Administration Control Panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl">

          <div className="mb-7">
            <h2 className="text-2xl font-extrabold text-gray-800">
              Admin Login
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              अपने Admin Account में Login करें।
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Admin Email
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-3.5 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  required
                  disabled={loading}
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100 transition disabled:bg-gray-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-3.5 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-12 outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100 transition disabled:bg-gray-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-green-100"
            >
              {loading ? "Please Wait..." : "Login to Dashboard"}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <div className="mt-7 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <Lock size={14} />
              Secure Admin Access
            </div>
          </div>

        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          © 2026 KaamSaathi. All Rights Reserved.
        </p>

      </div>
    </div>
  );
};

export default AdminLogin;
