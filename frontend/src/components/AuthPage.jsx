
import { useState } from "react";
import {
  Home,
  UserRound,
  BriefcaseBusiness,
  Phone,
  LockKeyhole,
  User,
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

function AuthPage({ onBack }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
  });

  const isRegister = mode === "register";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
      return;
    }

    if (form.password.length < 6) {
      alert("पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।");
      return;
    }

    if (isRegister && !form.name.trim()) {
      alert("कृपया अपना नाम लिखें।");
      return;
    }

    alert(
      isRegister
        ? "Registration UI तैयार है। Backend जोड़ने के बाद अकाउंट बनेगा।"
        : "Login UI तैयार है। Backend जोड़ने के बाद Login होगा।"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">

      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-green-700 font-semibold"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:inline">वापस जाएँ</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="bg-green-100 text-green-700 p-2.5 rounded-xl">
              <Home size={24} />
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-green-700">
                Kaam<span className="text-orange-500">Saathi</span>
              </h1>
              <p className="text-[10px] text-gray-500">
                काम आपका, साथी हमारा!
              </p>
            </div>
          </div>

          <div className="w-8 sm:w-24" />
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-10 lg:py-16">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left Information */}
          <div className="hidden lg:block">

            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-2 text-sm font-bold">
              <ShieldCheck size={18} />
              आपके क्षेत्र का भरोसेमंद प्लेटफॉर्म
            </span>

            <h2 className="text-5xl font-extrabold leading-tight text-gray-900 mt-7">
              KaamSaathi से जुड़ें,
              <span className="block text-green-600 mt-2">
                नए अवसर पाएँ!
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-lg">
              चाहे आपको कोई काम करवाना हो या अपनी सर्विस से
              नए ग्राहक पाने हों, KaamSaathi आपके साथ है।
            </p>

            <div className="mt-9 space-y-5">
              {[
                "अपने आसपास के सर्विस प्रोवाइडर खोजें",
                "आसानी से अपनी जरूरत की सर्विस पाएँ",
                "अपनी सर्विस से नए ग्राहक जोड़ें",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={21} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Auth Card */}
          <div className="w-full max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-9">

            <div className="text-center mb-7">
              <div className="inline-flex items-center justify-center bg-green-100 text-green-700 p-4 rounded-2xl">
                {isRegister ? (
                  <UserRound size={30} />
                ) : (
                  <LockKeyhole size={30} />
                )}
              </div>

              <h2 className="text-3xl font-extrabold text-gray-900 mt-4">
                {isRegister ? "अपना अकाउंट बनाएँ" : "स्वागत है!"}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {isRegister
                  ? "KaamSaathi से जुड़ने के लिए रजिस्टर करें"
                  : "अपने अकाउंट में Login करें"}
              </p>
            </div>

            {/* Login / Register Tabs */}
            <div className="grid grid-cols-2 bg-gray-100 rounded-xl p-1 mb-7">
              <button
                onClick={() => setMode("login")}
                className={`py-3 rounded-lg font-bold transition ${
                  !isRegister
                    ? "bg-white text-green-700 shadow-sm"
                    : "text-gray-500"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setMode("register")}
                className={`py-3 rounded-lg font-bold transition ${
                  isRegister
                    ? "bg-white text-green-700 shadow-sm"
                    : "text-gray-500"
                }`}
              >
                Register
              </button>
            </div>

            {/* Registration Role */}
            {isRegister && (
              <div className="mb-6">
                <label className="text-sm font-bold text-gray-700 mb-3 block">
                  आप KaamSaathi से कैसे जुड़ना चाहते हैं?
                </label>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`rounded-xl border-2 p-4 text-center transition ${
                      role === "customer"
                        ? "border-green-600 bg-green-50"
                        : "border-gray-100 hover:border-green-200"
                    }`}
                  >
                    <UserRound
                      size={27}
                      className={`mx-auto ${
                        role === "customer"
                          ? "text-green-700"
                          : "text-gray-400"
                      }`}
                    />

                    <p className="font-bold text-gray-800 mt-2">
                      Customer
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      काम करवाना है
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("provider")}
                    className={`rounded-xl border-2 p-4 text-center transition ${
                      role === "provider"
                        ? "border-green-600 bg-green-50"
                        : "border-gray-100 hover:border-green-200"
                    }`}
                  >
                    <BriefcaseBusiness
                      size={27}
                      className={`mx-auto ${
                        role === "provider"
                          ? "text-green-700"
                          : "text-gray-400"
                      }`}
                    />

                    <p className="font-bold text-gray-800 mt-2">
                      Provider
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      सर्विस देनी है
                    </p>
                  </button>

                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {isRegister && (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    आपका पूरा नाम
                  </label>

                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-green-600">
                    <User size={19} className="text-gray-400" />

                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="अपना नाम लिखें"
                      className="w-full outline-none text-gray-700"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  मोबाइल नंबर
                </label>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-green-600">
                  <Phone size={19} className="text-gray-400" />

                  <span className="text-gray-500 border-r pr-3">
                    +91
                  </span>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    placeholder="10 अंकों का नंबर"
                    className="w-full outline-none text-gray-700"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  पासवर्ड
                </label>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-green-600">
                  <LockKeyhole size={19} className="text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="कम से कम 6 अक्षर"
                    className="w-full outline-none text-gray-700"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-green-700"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {!isRegister && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => alert("Password Reset सुविधा Backend के साथ आएगी।")}
                    className="text-sm text-green-700 font-semibold hover:underline"
                  >
                    पासवर्ड भूल गए?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-extrabold shadow-lg shadow-green-100 transition"
              >
                {isRegister ? "अकाउंट बनाएँ" : "Login करें"}
              </button>

            </form>

            <p className="text-center text-xs text-gray-500 mt-6">
              जारी रखकर आप हमारी Terms और Privacy Policy से सहमत होते हैं।
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}

export default AuthPage;
