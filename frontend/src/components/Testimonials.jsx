
import { useEffect, useRef, useState } from "react";
import {
  Star,
  Quote,
  MessageCircle,
  MapPin,
  Sparkles,
  Heart,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";

const testimonials = [
  {
    name: "रामलाल अहिरवार",
    location: "बमीठा",
    service: "इलेक्ट्रिशियन सर्विस",
    review:
      "मुझे घर में बिजली की समस्या थी। KaamSaathi के माध्यम से आसानी से इलेक्ट्रिशियन मिल गया और मेरा काम समय पर हो गया।",
    initials: "रा",
    color: "from-emerald-500 to-teal-700",
    rating: 5,
  },
  {
    name: "सुनीता कुशवाहा",
    location: "घूरा",
    service: "प्लंबर सर्विस",
    review:
      "पहले प्लंबर खोजने में काफी परेशानी होती थी। अब इस प्लेटफॉर्म से आसपास के सर्विस प्रोवाइडर आसानी से मिल जाते हैं।",
    initials: "सु",
    color: "from-orange-400 to-rose-500",
    rating: 5,
  },
  {
    name: "मोहन विश्वकर्मा",
    location: "खजुराहो",
    service: "बढ़ई सर्विस",
    review:
      "यह गाँव के लोगों के लिए बहुत अच्छा आइडिया है। एक ही जगह पर कई तरह की सेवाएँ मिलना काफी सुविधाजनक है।",
    initials: "मो",
    color: "from-blue-500 to-indigo-600",
    rating: 5,
  },
];

function Testimonials() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7faf8] py-14 sm:py-16 lg:py-20"
    >
      <style>{`
        @keyframes reviewEnter {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes reviewFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .review-enter {
          animation: reviewEnter .65s ease both;
        }

        .review-float {
          animation: reviewFloat 5s ease-in-out infinite;
        }

        .review-card {
          transition:
            transform .3s ease,
            box-shadow .3s ease,
            border-color .3s ease;
        }

        .review-card:hover {
          transform: translateY(-7px);
          border-color: #a7f3d0;
          box-shadow: 0 20px 40px rgba(15, 118, 85, .09);
        }

        .review-avatar {
          transition: transform .3s ease;
        }

        .review-card:hover .review-avatar {
          transform: scale(1.08) rotate(-4deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .review-enter, .review-float {
            animation: none !important;
          }
          .review-card, .review-avatar {
            transition: none !important;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="review-float absolute -right-24 top-0 h-72 w-72 rounded-full bg-emerald-200/40 blur-[90px]" />
        <div className="review-float absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-100/70 blur-[90px]" />
        <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#0f766e_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className={`mb-9 flex flex-col items-center text-center ${visible ? "review-enter" : "opacity-0"}`}>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-extrabold text-emerald-700 shadow-sm">
            <MessageCircle size={15} />
            CUSTOMER EXPERIENCES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            लोगों का भरोसा,
            <span className="block text-emerald-600 sm:inline sm:pl-2">
              हमारी पहचान
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            KaamSaathi का उद्देश्य है हर गाँव में लोगों को
            सही सेवा और बेहतर सुविधा से जोड़ना।
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              style={{ animationDelay: `${index * 130}ms` }}
              className={`review-card flex flex-col rounded-[25px] border border-slate-200/80 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,.035)] sm:p-6 ${
                visible ? "review-enter" : "translate-y-5 opacity-0"
              }`}
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      fill="currentColor"
                      className="text-amber-400"
                    />
                  ))}
                  <span className="ml-1 text-xs font-bold text-slate-700">
                    {item.rating}.0
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Quote size={19} />
                </div>
              </div>

              {/* Review */}
              <div className="relative mt-5 flex-1">
                <p className="text-[15px] leading-7 text-slate-600">
                  “{item.review}”
                </p>
              </div>

              {/* Service tag */}
              <div className="mt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-600">
                  <Sparkles size={13} className="text-emerald-600" />
                  {item.service}
                </span>
              </div>

              {/* Customer */}
              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                <div
                  className={`review-avatar flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-lg font-extrabold text-white shadow-md`}
                >
                  {item.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-extrabold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                    <MapPin size={12} />
                    {item.location}
                  </p>
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <BadgeCheck size={17} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom banner */}
        <div className={`mt-9 overflow-hidden rounded-[25px] bg-[#102b25] p-5 text-white sm:p-7 ${visible ? "review-enter" : "opacity-0"}`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                <Heart size={24} />
              </div>

              <div>
                <h3 className="text-base font-extrabold sm:text-lg">
                  आपका अनुभव भी हमारे लिए खास है!
                </h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  KaamSaathi – काम आपका, साथी हमारा!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
              आपका भरोसा, हमारी ताकत
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
