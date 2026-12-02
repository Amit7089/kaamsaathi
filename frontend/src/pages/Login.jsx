
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Phone,
  ShieldCheck,
  Loader2,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    mobile: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।");
      return;
    }

    if (!formData.password) {
      setError("कृपया पासवर्ड दर्ज करें।");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://kaamsaathi-17md.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mobile: formData.mobile,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      // Save JWT Token
      localStorage.setItem("kaamsaathi_token", data.token);

      // Save User Details
      localStorage.setItem(
        "kaamsaathi_user",
        JSON.stringify(data.user)
      );

      // Redirect according to role
      if (data.user.role === "provider") {
        navigate("/provider-dashboard");
      } else if (data.user.role === "customer") {
        navigate("/customer-dashboard");
      } else if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        setError("आपके अकाउंट की भूमिका मान्य नहीं है।");
      }

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.message ||
        "Server से connect नहीं हो पाया। कृपया दोबारा कोशिश करें।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7E6] flex items-center justify-center p-4">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#11633B] to-[#1B8F55] p-10 text-white">

          <div>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-white/80 hover:text-white"
            >
              <ArrowLeft size={18} />
              वापस होम पर जाएँ
            </button>
          </div>

          <div>
            <div className="text-5xl mb-6">🤝</div>

            <h1 className="text-4xl font-bold leading-tight">
              KaamSaathi
            </h1>

            <p className="text-xl mt-3 text-green-50">
              काम आपका, साथी हमारा!
            </p>

            <p className="mt-6 text-green-100 leading-7">
              अपने गाँव में भरोसेमंद सेवा प्रदाताओं से जुड़ें और
              अपनी जरूरत का काम आसानी से पूरा करवाएँ।
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-green-100">
            <ShieldCheck size={19} />
            सुरक्षित और आसान सेवा
          </div>

        </div>

        {/* Right Section */}
        <div className="p-6 sm:p-10 md:p-12">

          <button
            onClick={() => navigate("/")}
            className="md:hidden flex items-center gap-2 text-gray-500 mb-8"
          >
            <ArrowLeft size={18} />
            वापस जाएँ
          </button>

          <div className="mb-8">

            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-[#1B8F55] mb-5">
              <LockKeyhole size={27} />
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              स्वागत है! 👋
            </h2>

            <p className="text-gray-500 mt-2">
              अपने KaamSaathi अकाउंट में लॉगिन करें।
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Mobile Number */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                मोबाइल नंबर
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#1B8F55] focus-within:ring-2 focus-within:ring-green-100">

                <Phone size={19} className="text-gray-400" />

                <span className="text-gray-500 ml-3 mr-2">
                  +91
                </span>

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  placeholder="10 अंकों का मोबाइल नंबर"
                  className="w-full py-4 outline-none bg-transparent"
                  required
                  disabled={loading}
                />

              </div>
            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                पासवर्ड
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#1B8F55] focus-within:ring-2 focus-within:ring-green-100">

                <LockKeyhole size={19} className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="अपना पासवर्ड दर्ज करें"
                  className="w-full py-4 px-3 outline-none bg-transparent"
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-700"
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

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setError("Password Reset सुविधा अभी तैयार नहीं है।")
                }
                className="text-sm font-semibold text-[#1B8F55] hover:underline"
              >
                पासवर्ड भूल गए?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition shadow-lg shadow-green-100"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Login हो रहा है...
                </>
              ) : (
                "Login करें →"
              )}
            </button>

          </form>

          <div className="mt-8 text-center text-sm text-gray-500">

            क्या आपका अकाउंट नहीं है?{" "}

            <Link
              to="/register"
              className="font-bold text-[#1B8F55] hover:underline"
            >
              Register करें
            </Link>

          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            © 2026 KaamSaathi. सभी अधिकार सुरक्षित।
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
