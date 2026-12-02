
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Snowflake,
  BrickWall,
  Tractor,
  Car,
  Sparkles,
  Scissors,
  GraduationCap,
  PartyPopper,
  Truck,
  Laptop,
  ArrowRight,
  Search,
  X,
} from "lucide-react";

export const categories = [
  {
    id: 1,
    name: "इलेक्ट्रिशियन",
    english: "Electrician",
    slug: "electrician",
    icon: Zap,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: 2,
    name: "प्लंबर",
    english: "Plumber",
    slug: "plumber",
    icon: Droplets,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: 3,
    name: "बढ़ई",
    english: "Carpenter",
    slug: "carpenter",
    icon: Hammer,
    color: "text-yellow-700",
    bg: "bg-yellow-50",
  },
  {
    id: 4,
    name: "पेंटर",
    english: "Painter",
    slug: "painter",
    icon: Paintbrush,
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
  {
    id: 5,
    name: "एसी मैकेनिक",
    english: "AC Mechanic",
    slug: "ac-mechanic",
    icon: Snowflake,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    id: 6,
    name: "राजमिस्त्री",
    english: "Mason",
    slug: "mason",
    icon: BrickWall,
    color: "text-stone-600",
    bg: "bg-stone-50",
  },
  {
    id: 7,
    name: "कृषि सेवाएँ",
    english: "Agriculture",
    slug: "agriculture",
    icon: Tractor,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: 8,
    name: "वाहन मैकेनिक",
    english: "Vehicle Mechanic",
    slug: "vehicle-mechanic",
    icon: Car,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    id: 9,
    name: "सफाई सेवाएँ",
    english: "Cleaning",
    slug: "cleaning",
    icon: Sparkles,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    id: 10,
    name: "ब्यूटी सेवाएँ",
    english: "Beauty",
    slug: "beauty",
    icon: Scissors,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    id: 11,
    name: "शिक्षा व ट्यूशन",
    english: "Education",
    slug: "education",
    icon: GraduationCap,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    id: 12,
    name: "शादी व इवेंट",
    english: "Events",
    slug: "events",
    icon: PartyPopper,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: 13,
    name: "परिवहन सेवाएँ",
    english: "Transport",
    slug: "transport",
    icon: Truck,
    color: "text-slate-600",
    bg: "bg-slate-100",
  },
  {
    id: 14,
    name: "डिजिटल सेवाएँ",
    english: "Digital Services",
    slug: "digital-services",
    icon: Laptop,
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
];

function Categories() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return categories;

    return categories.filter((category) =>
      `${category.name} ${category.english}`
        .toLowerCase()
        .includes(value)
    );
  }, [search]);

  const handleCategory = (category) => {
    navigate(`/services?category=${encodeURIComponent(category.slug)}`);
  };

  return (
    <section id="services" className="bg-white py-12 sm:py-16 lg:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div>
            <div className="flex items-center gap-2 text-orange-500">
              <span className="w-8 h-[2px] bg-orange-500 rounded-full" />
              <p className="text-sm font-bold tracking-wide">
                हमारी सेवाएँ
              </p>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
              आपको कौन सा काम करवाना है?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-gray-500">
              अपनी जरूरत की सेवा चुनें और अपने आसपास के प्रोवाइडर खोजें।
            </p>
          </div>

          {/* Search + View All */}
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative flex items-center">
              <Search
                size={19}
                className="absolute left-4 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="सेवा खोजें..."
                className="w-full sm:w-56 pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-green-500 focus:bg-white transition"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 text-gray-400 hover:text-gray-700"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <button
              onClick={() => navigate("/services")}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 transition"
            >
              सभी सेवाएँ
              <ArrowRight size={17} />
            </button>

          </div>
        </div>

        {/* CATEGORY COUNT */}
        <div className="mt-9 mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            {search
              ? `मिली हुई सेवाएँ: ${filteredCategories.length}`
              : `सभी ${categories.length} कैटेगरी`}
          </p>

          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-sm font-semibold text-green-700 hover:text-green-900"
            >
              Clear Search
            </button>
          )}
        </div>

        {/* CATEGORY GRID */}
        {filteredCategories.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-7">

            {filteredCategories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.id}
                  onClick={() => handleCategory(category)}
                  className="group flex items-center gap-3 sm:gap-4 text-left rounded-xl p-3 sm:p-4 border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                >

                  {/* Icon */}
                  <div
                    className={`w-11 h-11 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center rounded-xl ${category.bg} group-hover:scale-105 transition-transform`}
                  >
                    <Icon
                      size={23}
                      strokeWidth={2}
                      className={`${category.color} sm:hidden`}
                    />
                    <Icon
                      size={28}
                      strokeWidth={2}
                      className={`${category.color} hidden sm:block`}
                    />
                  </div>

                  {/* Category Name */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-green-700 transition-colors leading-snug">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-[10px] sm:text-xs text-gray-400 truncate">
                      {category.english}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-gray-300 group-hover:text-green-600 group-hover:translate-x-1 transition-all"
                  />

                </button>
              );
            })}

          </div>
        ) : (
          <div className="py-14 text-center">
            <Search size={35} className="mx-auto text-gray-300" />

            <h3 className="mt-4 text-lg font-bold text-gray-800">
              कोई सेवा नहीं मिली
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              कोई दूसरा नाम लिखकर खोजें।
            </p>

            <button
              onClick={() => setSearch("")}
              className="mt-4 text-sm font-bold text-green-700 hover:text-green-900"
            >
              सभी सेवाएँ दिखाएँ
            </button>
          </div>
        )}

        {/* BOTTOM NOTE */}
        <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500 text-center sm:text-left">
            अपनी जरूरत की सेवा चुनें और सही सर्विस प्रोवाइडर से जुड़ें।
          </p>

          <button
            onClick={() => navigate("/services")}
            className="flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900 transition"
          >
            सभी प्रोवाइडर देखें
            <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </section>
  );
}

export default Categories;
