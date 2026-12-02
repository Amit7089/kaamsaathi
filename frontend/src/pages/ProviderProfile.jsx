
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  ShieldCheck,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  Award,
  ChevronRight,
  UserRound,
  RefreshCw,
  AlertCircle,
  IndianRupee,
  Sparkles,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Star,
  ArrowRight,
  Check,
} from "lucide-react";

const API_BASE_URL = "https://kaamsaathi-17md.onrender.com/api";

const getInitials = (name = "KS") =>
  name.trim().split(" ").slice(0, 2).map((word) => word[0]).join("").toUpperCase();

function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchProvider = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_BASE_URL}/providers`);
        const data = await response.json();

        if (!response.ok || data.success === false) {
          throw new Error(data.message || "Provider की जानकारी प्राप्त नहीं हो सकी।");
        }

        const list = Array.isArray(data)
          ? data
          : data.providers || data.data || [];

        if (!Array.isArray(list)) {
          throw new Error("Provider data सही format में नहीं मिला।");
        }

        const found = list.find(
          (item) => String(item._id) === String(id)
        );

        if (!found) {
          throw new Error("यह Provider उपलब्ध नहीं है या अभी Verified नहीं हुआ है।");
        }

        if (active) setProvider(found);
      } catch (err) {
        if (active) setError(err.message || "कुछ समस्या आ गई।");
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) fetchProvider();
    else {
      setError("Provider ID नहीं मिली।");
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [id]);

  const handleBooking = () => {
    if (provider?._id) navigate(`/booking/${provider._id}`);
  };

  const experience = provider?.experience
    ? `${provider.experience} साल`
    : "उपलब्ध नहीं";

  const price =
    provider?.startingPrice !== undefined &&
    provider?.startingPrice !== null &&
    provider?.startingPrice !== ""
      ? provider.startingPrice
      : null;

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f7f6]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-lg">
          <RefreshCw size={25} className="animate-spin" />
        </div>
        <h2 className="mt-5 font-bold text-slate-800">
          प्रोफाइल लोड हो रही है...
        </h2>
        <p className="mt-2 text-sm text-slate-400">कृपया इंतजार करें।</p>
      </div>
    );
  }

  if (!provider || error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f7f6] px-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 text-orange-500">
          <AlertCircle size={36} />
        </div>
        <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
          Provider नहीं मिला
        </h2>
        <p className="mt-2 max-w-sm text-sm text-slate-500">{error}</p>
        <button
          onClick={() => navigate("/services")}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
        >
          <ArrowLeft size={17} /> Services पर वापस जाएँ
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7f6] text-slate-800">
      <style>{`
        @keyframes pageIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes softFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .page-in { animation: pageIn .55s ease both; }
        .page-in-delay { animation: pageIn .65s .12s ease both; }
        .soft-float { animation: softFloat 5s ease-in-out infinite; }
        .info-tile { transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
        .info-tile:hover {
          transform: translateY(-3px);
          border-color: #a7f3d0;
          box-shadow: 0 10px 25px rgba(15,118,85,.07);
        }
        .booking-button { transition: transform .25s ease, background .25s ease, box-shadow .25s ease; }
        .booking-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(16,185,129,.2);
        }
        @media (prefers-reduced-motion: reduce) {
          .page-in, .page-in-delay, .soft-float { animation: none !important; }
          .info-tile, .booking-button { transition: none !important; }
        }
      `}</style>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-xl text-white shadow-md shadow-emerald-100">
              🤝
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                KaamSaathi
              </h1>
              <p className="text-[10px] text-slate-400">काम आपका, साथी हमारा!</p>
            </div>
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 sm:text-sm"
          >
            <ArrowLeft size={15} />
            <span>सभी सेवाएँ</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9">

        {/* Breadcrumb */}
        <div className="page-in mb-6 flex items-center gap-2 overflow-hidden text-xs text-slate-400 sm:text-sm">
          <Link to="/" className="shrink-0 hover:text-emerald-700">होम</Link>
          <ChevronRight size={14} className="shrink-0" />
          <Link to="/services" className="shrink-0 hover:text-emerald-700">Services</Link>
          <ChevronRight size={14} className="shrink-0" />
          <span className="truncate font-semibold text-slate-700">{provider.name}</span>
        </div>

        {/* Profile top */}
        <section className="page-in overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(15,23,42,.035)]">
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex min-w-0 items-center gap-4 sm:gap-6">
              <div className="soft-float flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[25px] bg-gradient-to-br from-emerald-500 to-teal-800 text-2xl font-extrabold text-white shadow-xl shadow-emerald-100 sm:h-28 sm:w-28 sm:rounded-[30px] sm:text-4xl">
                {getInitials(provider.name)}
              </div>

              <div className="min-w-0">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 sm:text-xs">
                  <BadgeCheck size={14} />
                  Verified Partner
                </div>

                <h2 className="truncate text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {provider.name}
                </h2>

                <p className="mt-1 text-sm font-semibold text-emerald-700 sm:text-base">
                  {provider.service || "Service Provider"}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} className="text-emerald-600" />
                    {provider.village || "स्थान उपलब्ध नहीं"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BriefcaseBusiness size={15} className="text-emerald-600" />
                    {experience} अनुभव
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 sm:flex">
              <ShieldCheck size={23} className="text-emerald-600" />
              <div>
                <p className="text-xs font-extrabold text-emerald-900">KaamSaathi Verified</p>
                <p className="mt-0.5 text-[10px] text-emerald-700">Trusted service partner</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main layout */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_350px]">

          {/* Left content */}
          <div className="page-in space-y-5">

            {/* Quick information */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="info-tile rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <MapPin size={18} />
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Location</p>
                <p className="mt-1 truncate text-sm font-extrabold text-slate-800">
                  {provider.village || "उपलब्ध नहीं"}
                </p>
              </div>

              <div className="info-tile rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BriefcaseBusiness size={18} />
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Experience</p>
                <p className="mt-1 truncate text-sm font-extrabold text-slate-800">
                  {experience}
                </p>
              </div>

              <div className="info-tile col-span-2 rounded-2xl border border-slate-200/80 bg-white p-4 sm:col-span-1">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Award size={18} />
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Provider Status</p>
                <p className="mt-1 truncate text-sm font-extrabold text-emerald-700">
                  Verified
                </p>
              </div>
            </div>

            {/* About */}
            <section className="rounded-[25px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-emerald-600">
                    INTRODUCTION
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    प्रोवाइडर के बारे में
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                  <UserRound size={20} />
                </div>
              </div>

              <p className="text-sm leading-7 text-slate-600">
                {provider.description ||
                  `${provider.name} KaamSaathi पर रजिस्टर्ड स्थानीय सेवा प्रदाता हैं। अपनी सेवा से संबंधित जानकारी और बुकिंग के लिए आगे बढ़ें।`}
              </p>
            </section>

            {/* Services */}
            <section className="rounded-[25px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-emerald-600">
                    WHAT I OFFER
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    उपलब्ध सेवाएँ
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle2 size={20} />
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <Check size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-800">
                    {provider.service || "सेवा प्रदाता"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    KaamSaathi पर उपलब्ध सेवा
                  </p>
                </div>
                <BadgeCheck size={19} className="ml-auto shrink-0 text-emerald-600" />
              </div>
            </section>

            {/* Trust banner */}
            <div className="flex items-start gap-4 rounded-[25px] border border-[#e8e5d8] bg-[#fbfaf5] p-5 sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-amber-600 shadow-sm">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900">
                  भरोसे के साथ सेवा चुनें
                </h3>
                <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
                  यह प्रोवाइडर KaamSaathi पर Verified है। बुकिंग से पहले अपनी जरूरत और काम की जानकारी साझा करें।
                </p>
              </div>
            </div>
          </div>

          {/* Right booking panel */}
          <aside className="page-in-delay lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[28px] bg-[#102b25] text-white shadow-xl shadow-emerald-950/10">
              <div className="relative overflow-hidden p-6 sm:p-7">
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-emerald-100">
                      BOOK A SERVICE
                    </span>
                    <Sparkles size={20} className="text-emerald-300" />
                  </div>

                  <p className="mt-8 text-xs font-medium text-emerald-200">
                    शुरुआती कीमत
                  </p>

                  <h3 className="mt-1 text-4xl font-extrabold tracking-tight">
                    {price !== null ? (
                      <span className="inline-flex items-center">
                        <IndianRupee size={28} />
                        {price}
                      </span>
                    ) : (
                      <span className="text-2xl">कीमत पूछें</span>
                    )}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    अंतिम कीमत काम के अनुसार तय होगी।
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Verified Provider</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">KaamSaathi verified</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                        <Clock3 size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{experience} अनुभव</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">Service experience</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                        <MapPin size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white">स्थानीय प्रोवाइडर</p>
                        <p className="mt-0.5 truncate text-[10px] text-slate-400">
                          {provider.village || "स्थान उपलब्ध नहीं"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleBooking}
                    className="booking-button mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-4 text-sm font-extrabold text-[#073b2d] hover:bg-emerald-300"
                  >
                    <CalendarCheck size={19} />
                    अभी बुक करें
                    <ArrowUpRight size={17} />
                  </button>

                  <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">
                    बुकिंग की पुष्टि प्रोवाइडर द्वारा की जाएगी।
                  </p>
                </div>
              </div>
            </div>

            {/* Back link */}
            <Link
              to="/services"
              className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-600 transition hover:border-emerald-200 hover:text-emerald-700"
            >
              दूसरे प्रोवाइडर देखें
              <ArrowRight size={17} />
            </Link>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <h3 className="font-extrabold text-slate-900">KaamSaathi 🤝</h3>
            <p className="mt-1 text-xs text-slate-400">काम आपका, साथी हमारा!</p>
          </div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} KaamSaathi
          </p>
        </div>
      </footer>
    </div>
  );
}

export default ProviderProfile;
