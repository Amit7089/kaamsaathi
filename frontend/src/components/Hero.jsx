
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  MapPin,
  ShieldCheck,
  Clock,
  Users,
  CheckCircle2,
} from "lucide-react";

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
  "अन्य गाँव / क्षेत्र",
];

function Hero() {
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // SEARCH SERVICES
  const handleSearch = (e) => {
    e?.preventDefault();

    if (!location) {
      alert("कृपया अपना गाँव चुनें");
      return;
    }

    if (!search.trim()) {
      alert("कृपया सर्विस का नाम लिखें");
      return;
    }

    const queryParams = new URLSearchParams({
      search: search.trim(),
      village: location,
    });

    navigate(`/services?${queryParams.toString()}`);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f8fcf8]"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-100/70 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 -left-40 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10 py-9 sm:py-12 lg:py-16">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Trust Label */}
            <div className="inline-flex items-center gap-2 text-green-800">
              <ShieldCheck size={20} className="text-green-600" />

              <span className="text-xs sm:text-sm font-bold">
                आपके क्षेत्र की भरोसेमंद सेवाएँ
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-5 text-[36px] leading-[1.2] sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold tracking-tight text-gray-900">
              अब हर काम के लिए

              <span className="block mt-2 text-green-700">
                सही साथी मिलेगा!
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 text-gray-600">
              घर, खेत, वाहन और रोजमर्रा के कामों के लिए अपने आसपास के
              अनुभवी और भरोसेमंद सर्विस प्रोवाइडर खोजें।
              आसानी से संपर्क करें और अपना काम करवाएँ।
            </p>

            {/* SEARCH */}
            <div className="mt-7 max-w-2xl">

              <form
                onSubmit={handleSearch}
                className="rounded-2xl bg-white border border-gray-200 shadow-[0_10px_30px_rgba(22,101,52,0.08)] p-3"
              >

                {/* Village Selection */}
                <div className="flex items-center gap-3 px-2 py-3 border-b border-gray-100">

                  <MapPin
                    size={21}
                    className="shrink-0 text-orange-500"
                  />

                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent text-sm sm:text-base text-gray-700 outline-none cursor-pointer"
                    required
                  >
                    <option value="">
                      अपना गाँव चुनें
                    </option>

                    {villages.map((village) => (
                      <option key={village} value={village}>
                        {village}
                      </option>
                    ))}
                  </select>

                </div>

                {/* Service Search */}
                <div className="flex items-center gap-3 px-2 py-3">

                  <Search
                    size={21}
                    className="shrink-0 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="कौन सी सर्विस चाहिए?"
                    className="w-full min-w-0 bg-transparent text-sm sm:text-base text-gray-700 outline-none placeholder:text-gray-400"
                    required
                  />

                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-700 hover:bg-green-800 active:scale-[0.99] text-white font-bold py-3.5 transition-all"
                >
                  <Search size={19} />
                  सर्विस खोजें
                </button>

              </form>

            </div>

            {/* Desktop Trust Features */}
            <div className="hidden sm:flex flex-wrap gap-x-6 gap-y-4 mt-7">

              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <ShieldCheck size={20} className="text-green-600" />
                भरोसेमंद प्रोवाइडर
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Clock size={20} className="text-orange-500" />
                आसान बुकिंग
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Users size={20} className="text-green-600" />
                स्थानीय सेवाएँ
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full">

            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[40px]">

              <img
                src="/kaamsaathi-hero.png"
                alt="KaamSaathi के स्थानीय सर्विस प्रोवाइडर"
                className="block w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/5] object-cover object-center"
              />

              {/* Image Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Image Text */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white">

                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 size={17} />
                  स्थानीय सर्विस प्रोवाइडर
                </div>

                <h2 className="mt-1 text-xl sm:text-2xl lg:text-3xl font-extrabold">
                  काम आपका, साथी हमारा!
                </h2>

              </div>

            </div>

          </div>

          {/* MOBILE TRUST FEATURES */}
          <div className="grid grid-cols-3 gap-2 sm:hidden pt-1">

            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck size={25} className="text-green-600" />

              <span className="text-[11px] font-bold text-gray-700">
                भरोसेमंद प्रोवाइडर
              </span>
            </div>

            <div className="flex flex-col items-center text-center gap-2">
              <Clock size={25} className="text-orange-500" />

              <span className="text-[11px] font-bold text-gray-700">
                आसान बुकिंग
              </span>
            </div>

            <div className="flex flex-col items-center text-center gap-2">
              <Users size={25} className="text-green-600" />

              <span className="text-[11px] font-bold text-gray-700">
                स्थानीय सेवाएँ
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
