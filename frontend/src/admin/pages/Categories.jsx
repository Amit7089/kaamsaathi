
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Tags,
  CheckCircle,
  XCircle,
  LayoutGrid,
  Wrench,
  Zap,
  Paintbrush,
  Hammer,
  Snowflake,
  Tractor,
  Car,
  Sparkles,
  GraduationCap,
  PartyPopper,
  Truck,
  Monitor,
  MoreHorizontal,
  ArrowUpRight,
  Filter,
  Power,
} from "lucide-react";

const initialCategories = [
  { id: 1, name: "इलेक्ट्रीशियन", slug: "electrician", icon: Zap, description: "बिजली और वायरिंग से जुड़ी सेवाएँ", status: "Active" },
  { id: 2, name: "प्लंबर", slug: "plumber", icon: Wrench, description: "पानी की पाइपलाइन और नल की सेवाएँ", status: "Active" },
  { id: 3, name: "कारपेंटर", slug: "carpenter", icon: Hammer, description: "लकड़ी और फर्नीचर का काम", status: "Active" },
  { id: 4, name: "पेंटर", slug: "painter", icon: Paintbrush, description: "घर और दीवारों की पेंटिंग", status: "Active" },
  { id: 5, name: "AC मैकेनिक", slug: "ac-mechanic", icon: Snowflake, description: "AC और कूलर की मरम्मत", status: "Active" },
  { id: 6, name: "कृषि सेवाएँ", slug: "agriculture", icon: Tractor, description: "खेती और कृषि से संबंधित सेवाएँ", status: "Active" },
  { id: 7, name: "वाहन मैकेनिक", slug: "vehicle-mechanic", icon: Car, description: "वाहनों की मरम्मत", status: "Inactive" },
  { id: 8, name: "सफाई सेवाएँ", slug: "cleaning", icon: Sparkles, description: "घर और दुकान की सफाई", status: "Active" },
  { id: 9, name: "ब्यूटी सेवाएँ", slug: "beauty", icon: Sparkles, description: "ब्यूटी और मेकअप सेवाएँ", status: "Active" },
  { id: 10, name: "शिक्षा", slug: "education", icon: GraduationCap, description: "ट्यूशन और शिक्षा सेवाएँ", status: "Active" },
  { id: 11, name: "इवेंट सेवाएँ", slug: "events", icon: PartyPopper, description: "कार्यक्रम और आयोजन सेवाएँ", status: "Active" },
  { id: 12, name: "ट्रांसपोर्ट", slug: "transport", icon: Truck, description: "स्थानीय परिवहन सेवाएँ", status: "Active" },
  { id: 13, name: "डिजिटल सेवाएँ", slug: "digital-services", icon: Monitor, description: "ऑनलाइन और डिजिटल सेवाएँ", status: "Active" },
  { id: 14, name: "अन्य सेवाएँ", slug: "other-services", icon: MoreHorizontal, description: "अन्य स्थानीय सेवाएँ", status: "Active" },
];

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  status: "Active",
};

const Categories = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        category.name,
        category.slug,
        category.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesFilter =
        filter === "All" || category.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [categories, search, filter]);

  const activeCount = categories.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = categories.length - activeCount;

  const openAddModal = () => {
    setEditingCategory(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description,
      status: category.status,
    });
    setError("");
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = form.name.trim();
    const cleanSlug = form.slug.trim().toLowerCase();

    if (!cleanName || !cleanSlug) {
      setError("Category Name और Slug दोनों जरूरी हैं।");
      return;
    }

    if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
      setError("Slug में केवल English letters, numbers और hyphen रखें।");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.slug.toLowerCase() === cleanSlug &&
        category.id !== editingCategory?.id
    );

    if (duplicate) {
      setError("यह Slug पहले से मौजूद है।");
      return;
    }

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                ...form,
                name: cleanName,
                slug: cleanSlug,
              }
            : category
        )
      );
    } else {
      setCategories((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          name: cleanName,
          slug: cleanSlug,
          icon: Tags,
        },
      ]);
    }

    setShowModal(false);
    setError("");
  };

  const toggleStatus = (id) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === id
          ? {
              ...category,
              status:
                category.status === "Active" ? "Inactive" : "Active",
            }
          : category
      )
    );
  };

  const deleteCategory = (id) => {
    const confirmed = window.confirm(
      "क्या आप इस Category को Delete करना चाहते हैं?"
    );

    if (confirmed) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );
    }
  };

  const stats = [
    {
      label: "Total Categories",
      value: categories.length,
      icon: LayoutGrid,
      color: "bg-blue-50 text-blue-700",
      detail: "सभी सेवाओं की श्रेणियाँ",
    },
    {
      label: "Active Categories",
      value: activeCount,
      icon: CheckCircle,
      color: "bg-green-50 text-green-700",
      detail: "वर्तमान में सक्रिय",
    },
    {
      label: "Inactive Categories",
      value: inactiveCount,
      icon: XCircle,
      color: "bg-orange-50 text-orange-700",
      detail: "वर्तमान में बंद",
    },
  ];

  return (
    <div className="space-y-7 pb-8">

      {/* PAGE HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#102C24] via-[#145B40] to-[#168454] p-6 md:p-8 text-white">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/5" />
        <div className="absolute right-28 -bottom-28 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-green-100 text-sm mb-3">
              <Tags size={17} />
              <span>Admin / Categories</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold">
              Categories Management
            </h1>

            <p className="text-green-100 text-sm mt-2 max-w-xl">
              KaamSaathi की सभी Service Categories को एक ही जगह से
              Manage करें।
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 bg-white text-green-800 hover:bg-green-50 px-5 py-3.5 rounded-xl font-bold text-sm shadow-lg transition"
          >
            <Plus size={19} />
            Add New Category
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    {stat.label}
                  </p>

                  <h2 className="text-3xl font-extrabold text-gray-800 mt-3">
                    {stat.value}
                  </h2>

                  <p className="text-xs text-gray-400 mt-2">
                    {stat.detail}
                  </p>
                </div>

                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SEARCH AND FILTER */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 md:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              All Categories
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              कुल {filteredCategories.length} Categories दिखाई जा रही हैं।
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search category..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-600 focus:bg-white text-sm transition"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full sm:w-44 pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-600 text-sm appearance-none"
              >
                <option value="All">All Categories</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY GRID */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCategories.map((category) => {
            const Icon = category.icon || Tags;
            const isActive = category.status === "Active";

            return (
              <div
                key={category.id}
                className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 text-green-700 flex items-center justify-center group-hover:scale-105 transition">
                    <Icon size={25} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                      isActive
                        ? "bg-green-50 text-green-700"
                        : "bg-orange-50 text-orange-700"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-green-600" : "bg-orange-500"
                      }`}
                    />
                    {category.status}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-bold text-gray-800 text-lg">
                    {category.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 leading-relaxed min-h-10">
                    {category.description || "No description available."}
                  </p>
                </div>

                <div className="mt-4 px-3 py-2 rounded-lg bg-gray-50 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Category Slug</span>
                  <span className="text-xs font-semibold text-gray-600">
                    {category.slug}
                  </span>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => toggleStatus(category.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-lg transition ${
                      isActive
                        ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
                        : "bg-green-50 text-green-700 hover:bg-green-100"
                    }`}
                  >
                    <Power size={14} />
                    {isActive ? "Deactivate" : "Activate"}
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(category)}
                      title="Edit Category"
                      className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 flex items-center justify-center transition"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => deleteCategory(category.id)}
                      title="Delete Category"
                      className="w-9 h-9 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400">
            <Tags size={30} />
          </div>

          <h3 className="font-bold text-gray-800 mt-4">
            No Categories Found
          </h3>

          <p className="text-sm text-gray-400 mt-2">
            Search या Filter बदलकर दोबारा कोशिश करें।
          </p>

          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className="mt-4 text-sm font-bold text-green-700 hover:text-green-900"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#102C24] to-[#168454] text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-xl">
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h2>

                <p className="text-xs text-green-100 mt-1">
                  Category की जानकारी भरें।
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category Name *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="जैसे Electrician"
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category Slug *
                </label>

                <input
                  required
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: e.target.value })
                  }
                  placeholder="जैसे electrician"
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

                <p className="text-xs text-gray-400 mt-2">
                  English में रखें, जैसे electrician या ac-mechanic।
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Category के बारे में लिखें..."
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-green-600 bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-gray-200 text-gray-600 hover:bg-gray-50 py-3 rounded-xl font-bold transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
                >
                  <CheckCircle size={17} />
                  {editingCategory ? "Update Category" : "Add Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
