
import {
  Search,
  MapPin,
  UserCheck,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MoveRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "अपनी सर्विस चुनें",
    description:
      "इलेक्ट्रिशियन, प्लंबर, पेंटर या अपनी जरूरत के अनुसार कोई भी सर्विस चुनें।",
    icon: Search,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    title: "अपना गाँव चुनें",
    description:
      "अपना गाँव या नजदीकी क्षेत्र चुनें और आसपास उपलब्ध सर्विस खोजें।",
    icon: MapPin,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    accent: "from-orange-500 to-amber-400",
  },
  {
    number: "03",
    title: "प्रोवाइडर चुनें",
    description:
      "प्रोवाइडर की जानकारी, अनुभव और उपलब्ध सेवाएँ देखकर सही व्यक्ति चुनें।",
    icon: UserCheck,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    accent: "from-purple-500 to-pink-400",
  },
  {
    number: "04",
    title: "काम बुक करें",
    description:
      "अपनी जरूरत और समय बताकर आसानी से सर्विस बुक करें।",
    icon: CalendarCheck,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    accent: "from-green-500 to-emerald-400",
  },
];

function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-green-50/40 to-white py-16 sm:py-20 md:py-24">

      {/* Background Decorations */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-green-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">

          <div className="inline-flex items-center gap-2 bg-green-100/80 border border-green-200 text-green-700 px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-5">
            <Sparkles size={15} />
            सिर्फ 4 आसान स्टेप
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
            KaamSaathi से काम बुक करना
            <span className="block text-green-600 mt-2">
              अब हुआ बेहद आसान!
            </span>
          </h2>

          <p className="text-gray-500 text-sm sm:text-base md:text-lg leading-7 mt-5 max-w-2xl mx-auto">
            घर के छोटे-बड़े कामों के लिए अब इधर-उधर भटकने की जरूरत नहीं।
            अपने आसपास सही सर्विस प्रोवाइडर खोजें और आसानी से काम बुक करें।
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative"
                style={{ animationDelay: `${index * 120}ms` }}
              >

                {/* Step Card */}
                <div className="relative h-full bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.035)] hover:shadow-[0_18px_45px_rgba(22,163,74,0.12)] hover:-translate-y-2 transition-all duration-500 overflow-hidden">

                  {/* Top Accent */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${step.accent}`} />

                  {/* Number and Icon */}
                  <div className="flex justify-between items-start">

                    <div className={`w-14 h-14 sm:w-16 sm:h-16 ${step.iconBg} ${step.iconColor} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <Icon size={28} strokeWidth={2} />
                    </div>

                    <span className="text-4xl sm:text-5xl font-black text-gray-100 group-hover:text-green-100 transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="mt-7">

                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-green-700 transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-7 mt-3 min-h-[84px]">
                      {step.description}
                    </p>

                  </div>

                  {/* Bottom Label */}
                  <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-2 text-green-700 text-xs sm:text-sm font-bold">
                    <CheckCircle2 size={17} />
                    आसान और सुविधाजनक
                  </div>

                  {/* Hover Decoration */}
                  <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-green-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                </div>

                {/* Connector Arrow */}
                {index !== steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-[19px] top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white border border-green-100 rounded-full items-center justify-center text-green-600 shadow-md">
                    <MoveRight size={17} />
                  </div>
                )}

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16">

          <div className="relative overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 rounded-3xl px-6 py-8 sm:px-10 sm:py-10 text-center shadow-xl shadow-green-200/50">

            {/* CTA Decoration */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10">

              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 text-white mb-4">
                <Sparkles size={24} />
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                आपका काम, हमारी जिम्मेदारी!
              </h3>

              <p className="text-green-50 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-7">
                तो देर किस बात की? आज ही अपने आसपास की सर्विस खोजें
                और अपने काम को आसान बनाएं।
              </p>

              <button
                onClick={() =>
                  document.getElementById("services")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
                className="mt-7 inline-flex items-center justify-center gap-2 bg-white text-green-700 hover:bg-green-50 px-7 py-3.5 rounded-xl font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                सर्विस खोजें
                <ArrowRight size={19} />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
