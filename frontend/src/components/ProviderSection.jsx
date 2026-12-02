
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  BadgeCheck,
  ArrowRight,
  Users,
  IndianRupee,
  RefreshCw,
  UserRound,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const API_URL = "https://kaamsaathi-17md.onrender.com/api";

const getInitials = (name = "KS") =>
  name
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

function ProviderSection() {
  const navigate = useNavigate();

  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProviders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/providers`);
      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Providers load nahi ho paye.");
      }

      const list = Array.isArray(data)
        ? data
        : data.providers || data.data || [];

      setProviders(Array.isArray(list) ? list.slice(0, 4) : []);
    } catch (err) {
      setError(err.message || "Kuch galat ho gaya.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#f7faf8] py-12 sm:py-16 lg:py-[72px]">
      <style>{`
        @keyframes ksReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ksGlow {
          0%, 100% { transform: scale(1); opacity: .45; }
          50% { transform: scale(1.15); opacity: .75; }
        }

        @keyframes ksShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .ks-reveal {
          animation: ksReveal .65s ease both;
        }

        .ks-card {
          animation: ksReveal .65s ease both;
          transition:
            transform .35s cubic-bezier(.2,.8,.2,1),
            box-shadow .35s ease,
            border-color .3s ease;
        }

        .ks-card:hover {
          transform: translateY(-7px);
          border-color: #a7f3d0;
          box-shadow: 0 22px 45px rgba(15, 118, 85, .11);
        }

        .ks-card:hover .ks-avatar {
          transform: scale(1.08) rotate(-4deg);
        }

        .ks-avatar {
          transition: transform .35s ease;
        }

        .ks-card:hover .ks-profile-arrow {
          transform: translateX(4px);
        }

        .ks-profile-arrow {
          transition: transform .25s ease;
        }

        .ks-glow {
          animation: ksGlow 6s ease-in-out infinite;
        }

        .ks-skeleton {
          background: linear-gradient(
            90deg,
            #f1f5f9 25%,
            #e2e8f0 50%,
            #f1f5f9 75%
          );
          background-size: 200% 100%;
          animation: ksShimmer 1.5s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .ks-reveal, .ks-card, .ks-glow, .ks-skeleton {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="ks-glow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-200/50 blur-[90px]" />
        <div className="ks-glow absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-teal-200/40 blur-[90px]" />
        <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#0f766e_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="ks-reveal mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3.5 py-2 text-xs font-bold text-emerald-700 shadow-sm">
              <Sparkles size={14} />
              TRUSTED LOCAL PROFESSIONALS
            </div>

            <h2 className="max-w-2xl text-[27px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[40px]">
              आपके आसपास के
              <span className="block text-emerald-600 sm:inline sm:pl-2">
                भरोसेमंद साथी
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              अपने गाँव के अनुभवी सर्विस प्रोवाइडर खोजें और
              अपनी जरूरत का काम आसानी से करवाएँ।
            </p>
          </div>

          <button
            onClick={() => navigate("/services")}
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-lg"
          >
            सभी प्रोवाइडर देखें
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-100 bg-white p-4"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="ks-skeleton h-14 w-14 rounded-2xl" />
                  <div className="flex-1">
                    <div className="ks-skeleton mb-2 h-4 w-3/4 rounded" />
                    <div className="ks-skeleton h-3 w-1/2 rounded" />
                  </div>
                </div>
                <div className="ks-skeleton mb-3 h-3 rounded" />
                <div className="ks-skeleton mb-5 h-3 w-2/3 rounded" />
                <div className="ks-skeleton h-10 rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <p className="font-semibold text-slate-800">
              प्रोवाइडर लोड नहीं हो पाए
            </p>
            <p className="mt-2 text-sm text-slate-500">{error}</p>
            <button
              onClick={fetchProviders}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <RefreshCw size={15} />
              दोबारा कोशिश करें
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && providers.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-5 py-12 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <UserRound size={27} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              अभी कोई प्रोवाइडर उपलब्ध नहीं है
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              नए सर्विस प्रोवाइडर जुड़ने पर यहाँ दिखाई देंगे।
            </p>
          </div>
        )}

        {/* Provider Cards */}
        {!loading && !error && providers.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {providers.map((provider, index) => {
              const name = provider.name || "Service Provider";

              return (
                <article
                  key={provider._id}
                  style={{ animationDelay: `${index * 110}ms` }}
                  className="ks-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_5px_22px_rgba(15,23,42,.035)]"
                >
                  {/* Card top */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-[#f0fdf8] to-teal-50 px-4 pb-4 pt-5">
                    <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-emerald-200/40 blur-2xl" />

                    <div className="relative flex items-center gap-3">
                      <div className="ks-avatar flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-extrabold text-white shadow-md shadow-emerald-900/10">
                        {getInitials(name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-extrabold text-slate-900">
                          {name}
                        </h3>
                        <p className="mt-0.5 truncate text-xs font-semibold text-emerald-700">
                          {provider.service || "Service Provider"}
                        </p>
                      </div>
                    </div>

                    <div className="relative mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                        <BadgeCheck size={13} />
                        Verified Partner
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400">
                        KAAMSAATHI
                      </span>
                    </div>
                  </div>

                  {/* Card details */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                          <MapPin size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium text-slate-400">
                            LOCATION
                          </p>
                          <p className="truncate text-xs font-bold text-slate-700">
                            {provider.village || "स्थान उपलब्ध नहीं"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <BriefcaseBusiness size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium text-slate-400">
                            EXPERIENCE
                          </p>
                          <p className="truncate text-xs font-bold text-slate-700">
                            {provider.experience
                              ? `${provider.experience} साल का अनुभव`
                              : "अनुभव उपलब्ध नहीं"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5">
                      <div>
                        <p className="text-[10px] font-medium text-slate-500">
                          शुरुआती कीमत
                        </p>
                        <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                          {provider.startingPrice != null ? (
                            <>
                              <IndianRupee
                                size={15}
                                className="mr-0.5 inline"
                              />
                              {provider.startingPrice}
                            </>
                          ) : (
                            <span className="text-sm">संपर्क करें</span>
                          )}
                        </p>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm">
                        <ShieldCheck size={18} />
                      </div>
                    </div>

                    {/* Profile button */}
                    <button
                      onClick={() => navigate(`/provider/${provider._id}`)}
                      className="mt-4 flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition duration-300 hover:bg-emerald-600"
                    >
                      <span>पूरी प्रोफाइल देखें</span>
                      <ChevronRight
                        size={17}
                        className="ks-profile-arrow"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="ks-reveal mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 p-5 shadow-lg sm:mt-10 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <Users size={23} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white sm:text-base">
                क्या आप भी सर्विस प्रोवाइडर हैं?
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                KaamSaathi से जुड़ें और नए ग्राहक पाएँ।
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/register")}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 sm:mt-0 sm:w-auto"
          >
            प्रोवाइडर बनें
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProviderSection;
