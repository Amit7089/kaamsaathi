
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  Users,
  UserPlus,
  ShieldCheck,
  Loader2,
  MapPin,
  IndianRupee,
  Clock,
  FileText,
  ChevronDown,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "customer",
    service: "",
    village: "",
    experience: "",
    startingPrice: "",
    description: "",
  });

  // Available villages
  const villages = [
    "घूरा",
    "पहाड़ी",
    "बमीठा",
    "खैरी",
    "गंज",
    "किशोरगंज",
    "राजापुरवा",
    "मझगुवाँ",
    "गंगवाहा",
    "टिकटी",
    "पीरा",
    "सद्दूपुरा",
    "खजुराहो",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
      service: "",
      village: "",
      experience: "",
      startingPrice: "",
      description: "",
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।");
      return;
    }

    if (formData.password.length < 8) {
      setError("पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("दोनों पासवर्ड एक जैसे होने चाहिए।");
      return;
    }

    if (formData.role === "provider") {
      if (
        !formData.service ||
        !formData.village ||
        formData.experience === "" ||
        formData.startingPrice === "" ||
        !formData.description.trim()
      ) {
        setError("कृपया Provider की सभी जानकारी भरें।");
        return;
      }

      if (
        Number(formData.experience) < 0 ||
        Number(formData.experience) > 60
      ) {
        setError("अनुभव 0 से 60 वर्ष के बीच होना चाहिए।");
        return;
      }

      if (
        !Number.isFinite(Number(formData.startingPrice)) ||
        Number(formData.startingPrice) < 0
      ) {
        setError("कृपया सही शुरुआती फीस दर्ज करें।");
        return;
      }

      if (formData.description.trim().length < 10) {
        setError("सर्विस का विवरण कम से कम 10 अक्षरों का होना चाहिए।");
        return;
      }
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        mobile: formData.mobile,
        password: formData.password,
        role: formData.role,
      };

      if (formData.role === "provider") {
        payload.service = formData.service;
        payload.village = formData.village;
        payload.experience = Number(formData.experience);
        payload.startingPrice = Number(formData.startingPrice);
        payload.description = formData.description.trim();
      }

      const response = await fetch(
        "https://kaamsaathi-17md.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed. Please try again."
        );
      }

      localStorage.setItem("kaamsaathi_token", data.token);
      localStorage.setItem(
        "kaamsaathi_user",
        JSON.stringify(data.user)
      );

      setSuccess(
        formData.role === "provider"
          ? "Registration सफल हुआ! आपकी प्रोफाइल Verification के लिए भेज दी गई है।"
          : "Registration सफल हुआ!"
      );

      setTimeout(() => {
        if (data.user.role === "provider") {
          navigate("/provider-dashboard");
        } else {
          navigate("/customer-dashboard");
        }
      }, 1500);
    } catch (err) {
      console.error("Registration Error:", err);

      setError(
        err.message ||
          "Server से connect नहीं हो पाया। कृपया दोबारा कोशिश करें।"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full py-3.5 px-4 border border-gray-200 rounded-xl outline-none focus:border-[#1B8F55] focus:ring-2 focus:ring-green-100 disabled:bg-gray-100";

  return (
    <div className="min-h-screen bg-[#FFF7E6] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#11633B] to-[#1B8F55] p-10 text-white">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/80 hover:text-white"
          >
            <ArrowLeft size={18} />
            वापस होम पर जाएँ
          </button>

          <div>
            <div className="text-5xl mb-6">🤝</div>

            <h1 className="text-4xl font-bold">KaamSaathi</h1>

            <p className="text-xl mt-3 text-green-50">
              काम आपका, साथी हमारा!
            </p>

            <p className="mt-6 text-green-100 leading-7">
              KaamSaathi से जुड़ें। अपने गाँव में सेवाएँ पाएँ या अपनी कला
              और हुनर से रोजगार के नए अवसर बनाएँ।
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck size={21} />
                <span>भरोसेमंद स्थानीय सेवाएँ</span>
              </div>

              <div className="flex items-center gap-3">
                <Users size={21} />
                <span>ग्राहकों और सेवा प्रदाताओं का मंच</span>
              </div>

              <div className="flex items-center gap-3">
                <BriefcaseBusiness size={21} />
                <span>अपने हुनर से कमाई का अवसर</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-green-100">
            आपका अपना गाँव, आपका अपना साथी।
          </p>
        </div>

        {/* Right Section */}
        <div className="p-6 sm:p-10 md:p-12">
          <button
            onClick={() => navigate("/")}
            className="md:hidden flex items-center gap-2 text-gray-500 mb-7"
          >
            <ArrowLeft size={18} />
            वापस जाएँ
          </button>

          <div className="mb-7">
            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-[#1B8F55] mb-5">
              <UserPlus size={27} />
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              अपना अकाउंट बनाएँ
            </h2>

            <p className="text-gray-500 mt-2">
              KaamSaathi परिवार से जुड़ने के लिए रजिस्टर करें।
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                आप KaamSaathi पर क्या करना चाहते हैं?
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleRoleChange("customer")}
                  className={`p-4 rounded-xl border-2 text-left transition ${
                    formData.role === "customer"
                      ? "border-[#1B8F55] bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Users
                    size={24}
                    className={
                      formData.role === "customer"
                        ? "text-[#1B8F55]"
                        : "text-gray-400"
                    }
                  />
                  <p className="font-bold mt-2 text-gray-800">Customer</p>
                  <p className="text-xs text-gray-500 mt-1">
                    मुझे सेवा चाहिए
                  </p>
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleRoleChange("provider")}
                  className={`p-4 rounded-xl border-2 text-left transition ${
                    formData.role === "provider"
                      ? "border-[#1B8F55] bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <BriefcaseBusiness
                    size={24}
                    className={
                      formData.role === "provider"
                        ? "text-[#1B8F55]"
                        : "text-gray-400"
                    }
                  />
                  <p className="font-bold mt-2 text-gray-800">
                    Service Provider
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    मैं सेवा देना चाहता हूँ
                  </p>
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                पूरा नाम
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="अपना पूरा नाम लिखें"
                  className={`${inputClass} pl-11`}
                  required
                  minLength={2}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                मोबाइल नंबर
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#1B8F55] focus-within:ring-2 focus-within:ring-green-100">
                <Phone size={19} className="text-gray-400" />
                <span className="text-gray-500 ml-3 mr-2">+91</span>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  placeholder="10 अंकों का मोबाइल नंबर"
                  className="w-full py-4 outline-none"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Provider Details */}
            {formData.role === "provider" && (
              <div className="space-y-5 border border-green-200 bg-green-50/50 rounded-2xl p-4 sm:p-5">

                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    आपकी सर्विस की जानकारी
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    ग्राहकों को आपकी सेवाओं के बारे में बताएं।
                  </p>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    आप कौन-सी सर्विस देते हैं?
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={loading}
                  >
                    <option value="">सर्विस चुनें</option>
                    <option value="Electrician">इलेक्ट्रीशियन</option>
                    <option value="Plumber">प्लंबर</option>
                    <option value="Carpenter">बढ़ई / कारपेंटर</option>
                    <option value="Painter">पेंटर</option>
                    <option value="Mason">राजमिस्त्री</option>
                    <option value="Mechanic">मैकेनिक</option>
                    <option value="AC Repair">AC / कूलर रिपेयर</option>
                    <option value="Mobile Repair">मोबाइल रिपेयर</option>
                    <option value="Computer Repair">कंप्यूटर रिपेयर</option>
                    <option value="Cleaning">सफाई सेवा</option>
                    <option value="Beauty">ब्यूटी / सैलून</option>
                    <option value="Other">अन्य सेवा</option>
                  </select>
                </div>

                {/* Village Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    गाँव / क्षेत्र का नाम
                  </label>

                  <div className="relative">
                    <MapPin
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />

                    <select
                      name="village"
                      value={formData.village}
                      onChange={handleChange}
                      className={`${inputClass} pl-11 pr-10 appearance-none bg-white`}
                      required
                      disabled={loading}
                    >
                      <option value="">अपना गाँव चुनें</option>

                      {villages.map((village) => (
                        <option key={village} value={village}>
                          {village}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    जिस गाँव में आप सेवा देते हैं, उसे चुनें।
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    कितना अनुभव है? (वर्ष)
                  </label>

                  <div className="relative">
                    <Clock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      placeholder="जैसे 2"
                      min="0"
                      max="60"
                      step="1"
                      className={`${inputClass} pl-11`}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Starting Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    शुरुआती फीस (₹)
                  </label>

                  <div className="relative">
                    <IndianRupee
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="number"
                      name="startingPrice"
                      value={formData.startingPrice}
                      onChange={handleChange}
                      placeholder="जैसे 200"
                      min="0"
                      step="1"
                      className={`${inputClass} pl-11`}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    अपनी सर्विस के बारे में बताएं
                  </label>

                  <div className="relative">
                    <FileText
                      size={19}
                      className="absolute left-4 top-4 text-gray-400"
                    />
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="आप कौन-कौन से काम करते हैं? अपने अनुभव और सेवाओं के बारे में लिखें..."
                      rows={4}
                      minLength={10}
                      className={`${inputClass} pl-11 resize-y`}
                      required
                      disabled={loading}
                    />
                  </div>

                  <p className="text-xs text-gray-400 mt-1">
                    कम से कम 10 अक्षर लिखें।
                  </p>
                </div>

                <div className="text-sm text-green-800 bg-green-100 rounded-xl p-3">
                  <ShieldCheck size={17} className="inline mr-2" />
                  Registration के बाद आपकी प्रोफाइल Admin Verification के लिए
                  जाएगी।
                </div>
              </div>
            )}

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
                  placeholder="कम से कम 8 अक्षर"
                  className="w-full py-4 px-3 outline-none"
                  required
                  minLength={8}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                पासवर्ड दोबारा दर्ज करें
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#1B8F55] focus-within:ring-2 focus-within:ring-green-100">
                <LockKeyhole size={19} className="text-gray-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="पासवर्ड दोबारा लिखें"
                  className="w-full py-4 px-3 outline-none"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-gray-400"
                  disabled={loading}
                >
                  {showConfirmPassword ? (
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

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-sm">
                {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#1B8F55] hover:bg-[#11633B] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition shadow-lg shadow-green-100"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Registration हो रहा है...
                </>
              ) : (
                "Register करें →"
              )}
            </button>
          </form>

          <div className="mt-7 text-center text-sm text-gray-500">
            पहले से अकाउंट है?{" "}
            <Link
              to="/login"
              className="font-bold text-[#1B8F55] hover:underline"
            >
              Login करें
            </Link>
          </div>

          <p className="text-center text-xs text-gray-400 mt-7">
            © 2026 KaamSaathi. सभी अधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
