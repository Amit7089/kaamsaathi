
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  BriefcaseBusiness,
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
  X,
  RefreshCw,
  Phone,
  BadgeCheck,
} from "lucide-react";

const API_URL = "https://kaamsaathi-17md.onrender.com/api";

const categories = [
  { name: "सभी सेवाएँ", slug: "all", icon: BriefcaseBusiness },
  { name: "इलेक्ट्रिशियन", slug: "electrician", icon: Zap },
  { name: "प्लंबर", slug: "plumber", icon: Droplets },
  { name: "बढ़ई", slug: "carpenter", icon: Hammer },
  { name: "पेंटर", slug: "painter", icon: Paintbrush },
  { name: "एसी मैकेनिक", slug: "ac-mechanic", icon: Snowflake },
  { name: "राजमिस्त्री", slug: "mason", icon: BrickWall },
  { name: "कृषि सेवाएँ", slug: "agriculture", icon: Tractor },
  { name: "वाहन मैकेनिक", slug: "vehicle-mechanic", icon: Car },
  { name: "सफाई सेवाएँ", slug: "cleaning", icon: Sparkles },
  { name: "ब्यूटी सेवाएँ", slug: "beauty", icon: Scissors },
  { name: "शिक्षा व ट्यूशन", slug: "education", icon: GraduationCap },
  { name: "शादी व इवेंट", slug: "events", icon: PartyPopper },
  { name: "परिवहन सेवाएँ", slug: "transport", icon: Truck },
  { name: "डिजिटल सेवाएँ", slug: "digital-services", icon: Laptop },
];

const villages = [
  "सभी गाँव",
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

// Search normalization
function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

// Category aliases: Hindi and English service names
const categoryAliases = {
  electrician: [
    "electrician",
    "electric",
    "इलेक्ट्रिशियन",
    "इलेक्ट्रीशियन",
    "बिजली मिस्त्री",
    "बिजली",
  ],
  plumber: [
    "plumber",
    "प्लंबर",
    "नल मिस्त्री",
    "पाइप मिस्त्री",
  ],
  carpenter: [
    "carpenter",
    "बढ़ई",
    "कारपेंटर",
    "लकड़ी मिस्त्री",
  ],
  painter: [
    "painter",
    "पेंटर",
    "रंगाई",
    "पुताई",
  ],
  "ac-mechanic": [
    "ac mechanic",
    "ac",
    "एसी मैकेनिक",
    "एसी",
    "कूलर",
  ],
  mason: [
    "mason",
    "राजमिस्त्री",
    "मिस्त्री",
    "निर्माण",
  ],
  agriculture: [
    "agriculture",
    "कृषि",
    "खेती",
    "ट्रैक्टर",
    "किसान",
  ],
  "vehicle-mechanic": [
    "vehicle mechanic",
    "mechanic",
    "वाहन मैकेनिक",
    "गाड़ी मिस्त्री",
    "मोटर मैकेनिक",
  ],
  cleaning: [
    "cleaning",
    "सफाई",
    "क्लीनिंग",
  ],
  beauty: [
    "beauty",
    "ब्यूटी",
    "ब्यूटी पार्लर",
    "सैलून",
    "नाई",
  ],
  education: [
    "education",
    "शिक्षा",
    "ट्यूशन",
    "टीचर",
    "शिक्षक",
  ],
  events: [
    "events",
    "event",
    "शादी",
    "इवेंट",
    "डीजे",
    "डेकोरेशन",
  ],
  transport: [
    "transport",
    "परिवहन",
    "ट्रांसपोर्ट",
    "गाड़ी",
  ],
  "digital-services": [
    "digital",
    "digital services",
    "डिजिटल",
    "कंप्यूटर",
    "ऑनलाइन",
  ],
};

// Match provider service to category
function getProviderCategorySlug(service) {
  const normalizedService = normalize(service);

  if (!normalizedService) return "";

  for (const [slug, aliases] of Object.entries(categoryAliases)) {
    if (
      aliases.some((alias) => {
        const normalizedAlias = normalize(alias);

        return (
          normalizedService === normalizedAlias ||
          normalizedService.includes(normalizedAlias)
        );
      })
    ) {
      return slug;
    }
  }

  const category = categories.find(
    (item) =>
      item.slug === normalizedService ||
      normalize(item.name) === normalizedService
  );

  return category?.slug || "";
}

function getInitials(name = "") {
  const words = String(name).trim().split(/\s+/);

  if (words.length >= 2) {
    return `${words[0][0] || ""}${words[1][0] || ""}`;
  }

  return words[0]?.slice(0, 2) || "KS";
}

function Services() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL से Category पढ़ना
  const requestedCategory = searchParams.get("category") || "all";

  const selectedCategory = categories.some(
    (category) => category.slug === requestedCategory
  )
    ? requestedCategory
    : "all";

  // URL से Hero Search और Village पढ़ना
  const [search, setSearch] = useState(
    () => searchParams.get("search") || ""
  );

  const initialVillage = searchParams.get("village") || "सभी गाँव";

  const [selectedVillage, setSelectedVillage] = useState(
    villages.includes(initialVillage)
      ? initialVillage
      : "सभी गाँव"
  );

  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // यदि URL Parameters बदलें तो Search और Village अपडेट करें
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    const urlVillage = searchParams.get("village") || "सभी गाँव";

    setSearch(urlSearch);

    setSelectedVillage(
      villages.includes(urlVillage) ? urlVillage : "सभी गाँव"
    );
  }, [
    searchParams.get("search"),
    searchParams.get("village"),
  ]);

  // Fetch verified providers
  const fetchProviders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/providers`);

      if (!response.ok) {
        throw new Error("प्रोवाइडर की जानकारी लोड नहीं हो पाई।");
      }

      const data = await response.json();

      const providerList = Array.isArray(data)
        ? data
        : data.providers || data.data || [];

      if (!Array.isArray(providerList)) {
        throw new Error("Backend से सही Provider Data नहीं मिला।");
      }

      setProviders(providerList);
    } catch (err) {
      setError(
        err.message || "सर्वर से संपर्क नहीं हो पाया।"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  // Change category without removing other filters
  const changeCategory = (slug) => {
    const params = new URLSearchParams(searchParams);

    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    if (selectedVillage !== "सभी गाँव") {
      params.set("village", selectedVillage);
    } else {
      params.delete("village");
    }

    setSearchParams(params);
  };

  // Update Search
  const handleSearchChange = (value) => {
    setSearch(value);
  };

  // Update Village
  const handleVillageChange = (value) => {
    setSelectedVillage(value);
  };

  // Filter providers
  const filteredProviders = useMemo(() => {
    const searchText = normalize(search);
    const villageText = normalize(selectedVillage);

    return providers.filter((provider) => {
      const providerName = normalize(provider.name);
      const providerService = normalize(provider.service);
      const providerVillage = normalize(provider.village);
      const providerDescription = normalize(provider.description);

      // Search by name, service, village and description
      const matchesSearch =
        !searchText ||
        providerName.includes(searchText) ||
        providerService.includes(searchText) ||
        providerVillage.includes(searchText) ||
        providerDescription.includes(searchText);

      // Category filter
      const providerSlug = getProviderCategorySlug(provider.service);

      const matchesCategory =
        selectedCategory === "all" ||
        providerSlug === selectedCategory;

      // Village filter
      const matchesVillage =
        selectedVillage === "सभी गाँव" ||
        providerVillage === villageText;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesVillage
      );
    });
  }, [
    providers,
    search,
    selectedCategory,
    selectedVillage,
  ]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setSelectedVillage("सभी गाँव");
    setSearchParams({});
  };

  const activeCategory = categories.find(
    (category) => category.slug === selectedCategory
  );

  // Contact provider
  const handleContact = (provider) => {
    if (!provider.mobile) {
      alert("इस प्रोवाइडर का मोबाइल नंबर उपलब्ध नहीं है।");
      return;
    }

    const number = String(provider.mobile).replace(/\D/g, "");

    window.location.href = `tel:${number}`;
  };

  return (
    <div className="min-h-screen bg-[#f8fcf8]">

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-700 text-white flex items-center justify-center text-xl">
              🤝
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-green-800">
                KaamSaathi
              </h1>

              <p className="text-[10px] text-gray-500">
                काम आपका, साथी हमारा!
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-700"
            >
              होम
            </Link>

            <Link
              to="/login"
              className="hidden sm:block text-sm font-semibold text-gray-600 hover:text-green-700"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-green-800 transition"
            >
              Register
            </Link>
          </div>

        </div>
      </header>

      {/* PAGE HERO */}
      <section className="bg-gradient-to-br from-green-800 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">

          <p className="text-green-100 text-sm font-semibold mb-3">
            आपका अपना स्थानीय सेवा प्लेटफॉर्म
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight max-w-3xl">
            {selectedCategory === "all"
              ? "अपने गाँव के भरोसेमंद कामगार खोजें"
              : `${activeCategory?.name} की सेवाएँ खोजें`}
          </h2>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-green-50 leading-7">
            अपने आसपास के Verified सर्विस प्रोवाइडर खोजें,
            उनकी प्रोफाइल देखें और सीधे संपर्क करें।
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-green-50">

            <span className="flex items-center gap-2">
              <ShieldCheck size={18} />
              Verified प्रोवाइडर
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={18} />
              गाँव के अनुसार खोजें
            </span>

            <span className="flex items-center gap-2">
              <Phone size={18} />
              सीधे संपर्क की सुविधा
            </span>

          </div>
        </div>
      </section>

      {/* SEARCH FILTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 relative z-10">
        <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-lg border border-gray-100 grid grid-cols-1 md:grid-cols-[1fr_250px] gap-3">

          {/* Search Input */}
          <div className="flex items-center gap-3 px-3 border border-gray-200 rounded-xl">

            <Search className="text-green-700 shrink-0" size={21} />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="काम, सेवा या व्यक्ति का नाम खोजें..."
              className="w-full py-4 outline-none text-sm sm:text-base text-gray-700"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="खोज हटाएँ"
                type="button"
              >
                <X size={18} className="text-gray-400" />
              </button>
            )}

          </div>

          {/* Village Filter */}
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-3">

            <MapPin size={20} className="text-green-700 shrink-0" />

            <select
              value={selectedVillage}
              onChange={(e) => handleVillageChange(e.target.value)}
              className="w-full py-4 outline-none bg-transparent text-sm sm:text-base text-gray-700"
            >
              {villages.map((village) => (
                <option key={village} value={village}>
                  {village}
                </option>
              ))}
            </select>

          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">

        {/* CATEGORY FILTER */}
        <div className="mb-6">
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            अपनी सेवा चुनें
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            किसी भी कैटेगरी पर क्लिक करके संबंधित कामगार खोजें।
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = selectedCategory === category.slug;

            return (
              <button
                key={category.slug}
                onClick={() => changeCategory(category.slug)}
                className={`flex shrink-0 items-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition ${
                  active
                    ? "bg-green-700 border-green-700 text-white"
                    : "bg-white border-gray-200 text-gray-600 hover:border-green-600 hover:text-green-700"
                }`}
              >
                <Icon size={18} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* RESULTS HEADING */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-7 mb-6">

          <div>
            <h3 className="text-xl font-extrabold text-gray-900">
              {selectedCategory === "all"
                ? "उपलब्ध सेवा प्रदाता"
                : `${activeCategory?.name} के सेवा प्रदाता`}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {loading
                ? "जानकारी लोड हो रही है..."
                : `${filteredProviders.length} प्रोवाइडर मिले`}
            </p>
          </div>

          <button
            onClick={fetchProviders}
            disabled={loading}
            className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

        </div>

        {/* ACTIVE FILTERS */}
        {(search || selectedVillage !== "सभी गाँव" || selectedCategory !== "all") && (
          <div className="flex flex-wrap items-center gap-2 mb-6">

            <span className="text-sm text-gray-500">
              Active Filters:
            </span>

            {search && (
              <span className="bg-green-50 text-green-800 px-3 py-1.5 rounded-full text-xs font-semibold">
                Search: {search}
              </span>
            )}

            {selectedVillage !== "सभी गाँव" && (
              <span className="bg-orange-50 text-orange-800 px-3 py-1.5 rounded-full text-xs font-semibold">
                गाँव: {selectedVillage}
              </span>
            )}

            {selectedCategory !== "all" && (
              <span className="bg-blue-50 text-blue-800 px-3 py-1.5 rounded-full text-xs font-semibold">
                {activeCategory?.name}
              </span>
            )}

            <button
              onClick={clearFilters}
              className="text-xs font-bold text-red-600 hover:text-red-800"
            >
              सभी हटाएँ
            </button>

          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl p-5 animate-pulse"
              >
                <div className="flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-full bg-gray-200" />

                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2 mt-2" />
                  </div>
                </div>

                <div className="h-3 bg-gray-200 rounded mt-6 w-2/3" />
                <div className="h-3 bg-gray-200 rounded mt-3 w-1/2" />
                <div className="h-10 bg-gray-200 rounded-xl mt-6" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="bg-white rounded-2xl py-12 px-5 text-center">

            <p className="text-red-600 font-semibold">
              {error}
            </p>

            <button
              onClick={fetchProviders}
              className="mt-5 inline-flex items-center gap-2 bg-green-700 text-white px-5 py-3 rounded-xl font-bold hover:bg-green-800"
            >
              <RefreshCw size={17} />
              दोबारा कोशिश करें
            </button>

          </div>
        )}

        {/* PROVIDER LIST */}
        {!loading && !error && filteredProviders.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredProviders.map((provider) => (
              <article
                key={provider._id}
                className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-green-200 hover:shadow-lg transition-all"
              >

                {/* PROVIDER PROFILE */}
                <div className="flex items-center gap-3">

                  <div className="w-14 h-14 shrink-0 rounded-full bg-green-100 text-green-800 flex items-center justify-center text-xl font-extrabold">
                    {getInitials(provider.name)}
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center gap-1">
                      <h4 className="font-bold text-gray-900 truncate">
                        {provider.name}
                      </h4>

                      <BadgeCheck
                        size={17}
                        className="shrink-0 text-green-600"
                      />
                    </div>

                    <p className="text-sm text-green-700 font-semibold mt-1">
                      {provider.service}
                    </p>

                  </div>

                </div>

                {/* DESCRIPTION */}
                {provider.description && (
                  <p className="text-sm text-gray-500 mt-5 leading-6 line-clamp-2">
                    {provider.description}
                  </p>
                )}

                {/* DETAILS */}
                <div className="mt-5 space-y-3">

                  {provider.village && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin
                        size={17}
                        className="text-orange-500 shrink-0"
                      />
                      {provider.village}
                    </div>
                  )}

                  {provider.experience !== undefined &&
                    provider.experience !== null &&
                    provider.experience !== "" && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BriefcaseBusiness
                          size={17}
                          className="text-green-600 shrink-0"
                        />
                        {provider.experience} साल का अनुभव
                      </div>
                    )}

                  {provider.startingPrice !== undefined &&
                    provider.startingPrice !== null &&
                    provider.startingPrice !== "" && (
                      <p className="text-sm font-bold text-gray-800">
                        शुरुआती कीमत: ₹{provider.startingPrice}
                      </p>
                    )}

                </div>

                {/* ACTIONS */}
                <div className="border-t border-gray-100 mt-5 pt-4 grid grid-cols-2 gap-3">

                  <Link
                    to={`/provider/${provider._id}`}
                    className="flex items-center justify-center gap-1 border border-green-700 text-green-700 rounded-xl py-2.5 text-sm font-bold hover:bg-green-50 transition"
                  >
                    प्रोफाइल देखें
                    <ArrowRight size={15} />
                  </Link>

                  <button
                    onClick={() => handleContact(provider)}
                    className="flex items-center justify-center gap-1 bg-green-700 text-white rounded-xl py-2.5 text-sm font-bold hover:bg-green-800 transition"
                  >
                    <Phone size={15} />
                    संपर्क करें
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filteredProviders.length === 0 && (
          <div className="bg-white rounded-2xl py-14 px-5 text-center">

            <Search size={38} className="mx-auto text-gray-300" />

            <h4 className="text-xl font-bold text-gray-800 mt-4">
              कोई सेवा प्रदाता नहीं मिला
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              दूसरी सेवा या गाँव चुनकर फिर से खोजें।
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 bg-green-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-800"
            >
              सभी Filter हटाएँ
            </button>

          </div>
        )}

      </main>

      {/* PROVIDER REGISTRATION BANNER */}
      <section className="bg-green-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9 flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              क्या आप भी सर्विस प्रोवाइडर हैं?
            </h3>

            <p className="text-sm text-green-100 mt-2">
              KaamSaathi से जुड़ें और अपने क्षेत्र में नए ग्राहक पाएँ।
            </p>
          </div>

          <Link
            to="/register"
            className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition whitespace-nowrap"
          >
            प्रोवाइडर बनें
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#104d32] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-extrabold">
              KaamSaathi 🤝
            </h3>

            <p className="text-sm text-green-100 mt-1">
              काम आपका, साथी हमारा!
            </p>
          </div>

          <div className="flex items-center gap-5 text-sm text-green-100">
            <Link to="/" className="hover:text-white">
              होम
            </Link>

            <Link to="/login" className="hover:text-white">
              Login
            </Link>

            <Link to="/register" className="hover:text-white">
              Register
            </Link>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Services;
