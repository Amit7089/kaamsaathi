
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  User,
  FileText,
  ArrowLeft,
  CheckCircle,
  ShieldCheck,
  BriefcaseBusiness,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const API = "https://kaamsaathi-17md.onrender.com/api";

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("kaamsaathi_token");

  const [provider, setProvider] = useState(null);
  const [user, setUser] = useState({
    name: "",
    mobile: "",
    village: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    village: "",
    bookingDate: "",
    bookingTime: "",
    problemDescription: "",
  });

  // Load Provider and Customer Details
  useEffect(() => {
    let isMounted = true;

    const loadBookingData = async () => {
      try {
        setLoading(true);
        setError("");

        if (!token) {
          navigate("/login");
          return;
        }

        const [providerResponse, userResponse] = await Promise.all([
          fetch(`${API}/providers`),
          fetch(`${API}/auth/me`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const providerData = await providerResponse.json();
        const userData = await userResponse.json();

        if (!providerResponse.ok || !providerData.success) {
          throw new Error(
            providerData.message || "Providers की जानकारी नहीं मिली।"
          );
        }

        if (!userResponse.ok || !userData.success) {
          throw new Error(
            userData.message || "Customer की जानकारी नहीं मिली।"
          );
        }

        const providerList = Array.isArray(providerData)
          ? providerData
          : providerData.providers || providerData.data || [];

        const selectedProvider = providerList.find(
          (item) => String(item._id) === String(id)
        );

        if (!selectedProvider) {
          throw new Error(
            "यह Provider उपलब्ध नहीं है या अभी Verified नहीं हुआ है।"
          );
        }

        const customer = {
          name: userData.user?.name || "",
          mobile: userData.user?.mobile || "",
          village: userData.user?.village || "",
        };

        if (isMounted) {
          setProvider(selectedProvider);
          setUser(customer);

          setForm((prev) => ({
            ...prev,
            village: customer.village || selectedProvider.village || "",
          }));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "कुछ समस्या आ गई।");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadBookingData();

    return () => {
      isMounted = false;
    };
  }, [id, token, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Real Booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      navigate("/login");
      return;
    }

    if (!provider?._id) {
      setError("Provider की जानकारी उपलब्ध नहीं है।");
      return;
    }

    if (!form.village.trim()) {
      setError("कृपया अपना गाँव दर्ज करें।");
      return;
    }

    if (!form.bookingDate || !form.bookingTime) {
      setError("कृपया Booking की तारीख और समय चुनें।");
      return;
    }

    if (form.bookingDate < getTodayDate()) {
      setError("पुरानी तारीख पर Booking नहीं की जा सकती।");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          providerId: provider._id,
          bookingDate: form.bookingDate,
          bookingTime: form.bookingTime,
          village: form.village.trim(),
          problemDescription: form.problemDescription.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Booking नहीं हो पाई।");
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message || "Booking भेजने में समस्या आई।");
    } finally {
      setSubmitting(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFDF8] flex flex-col items-center justify-center p-5">
        <RefreshCw
          size={38}
          className="text-[#1B8F55] animate-spin"
        />

        <h2 className="text-lg font-bold text-gray-800 mt-5">
          Booking जानकारी लोड हो रही है...
        </h2>
      </div>
    );
  }

  // Success
  if (success) {
    return (
      <div className="min-h-screen bg-[#FFF7E6] flex items-center justify-center p-5">
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-md w-full text-center">

          <div className="w-20 h-20 bg-green-100 text-[#1B8F55] rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={42} />
          </div>

          <h1 className="text-2xl font-extrabold text-gray-800 mb-3">
            Booking सफलतापूर्वक भेज दी गई!
          </h1>

          <p className="text-gray-500 mb-5">
            आपकी Booking Request Provider को भेज दी गई है।
            Provider के जवाब का इंतजार करें।
          </p>

          <div className="bg-green-50 rounded-2xl p-4 text-left mb-6">
            <p className="text-sm text-gray-500">Service Provider</p>
            <p className="font-bold text-gray-800">
              {provider?.name}
            </p>

            <p className="text-sm text-gray-500 mt-3">Booking Date</p>
            <p className="font-semibold text-gray-800">
              {form.bookingDate}
            </p>

            <p className="text-sm text-gray-500 mt-3">Booking Time</p>
            <p className="font-semibold text-gray-800">
              {form.bookingTime}
            </p>
          </div>

          <button
            onClick={() => navigate("/customer-dashboard")}
            className="w-full bg-[#1B8F55] hover:bg-[#11633B] text-white py-3 rounded-xl font-bold transition"
          >
            मेरी Bookings देखें
          </button>

          <button
            onClick={() => navigate("/services")}
            className="w-full mt-3 border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold"
          >
            दूसरी Service देखें
          </button>
        </div>
      </div>
    );
  }

  // Provider / API Error
  if (!provider || error) {
    return (
      <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center p-5">
        <div className="bg-white rounded-3xl shadow-sm p-8 max-w-md w-full text-center">

          <AlertCircle size={45} className="text-orange-500 mx-auto" />

          <h2 className="text-2xl font-bold text-gray-800 mt-4">
            Booking उपलब्ध नहीं है
          </h2>

          <p className="text-gray-500 mt-3">
            {error}
          </p>

          <button
            onClick={() => navigate("/services")}
            className="mt-6 bg-[#1B8F55] text-white px-6 py-3 rounded-xl font-semibold"
          >
            वापस Services पर जाएँ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7E6] py-6 sm:py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#1B8F55] font-semibold mb-6"
        >
          <ArrowLeft size={20} />
          वापस जाएँ
        </button>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#11633B] to-[#1B8F55] text-white p-6 md:p-8">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <CalendarDays size={25} />
              </div>

              <div>
                <p className="text-green-100 text-sm">
                  KaamSaathi Booking
                </p>

                <h1 className="text-2xl md:text-3xl font-extrabold">
                  सर्विस बुक करें
                </h1>
              </div>
            </div>

            <p className="text-green-100">
              अपनी जानकारी भरें और Provider को Booking Request भेजें।
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-5 md:p-8 space-y-6"
          >

            {/* Provider Details */}
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                चुने गए Service Provider
              </h2>

              <div className="bg-green-50 border border-green-100 rounded-2xl p-4 sm:p-5">

                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white flex items-center justify-center text-[#1B8F55]">
                    <User size={25} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {provider.name}
                    </h3>

                    <p className="text-[#1B8F55] font-semibold text-sm mt-1">
                      {provider.service || "Service Provider"}
                    </p>

                    <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                      <MapPin size={15} />
                      {provider.village || "गाँव उपलब्ध नहीं"}
                    </p>
                  </div>

                  <ShieldCheck
                    className="text-green-600 ml-auto shrink-0"
                    size={23}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-green-100">

                  <div>
                    <p className="text-xs text-gray-500">
                      अनुभव
                    </p>

                    <p className="font-semibold text-gray-800 mt-1">
                      {provider.experience ?? 0} साल
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      शुरुआती कीमत
                    </p>

                    <p className="font-semibold text-gray-800 mt-1">
                      {provider.startingPrice !== undefined &&
                      provider.startingPrice !== null
                        ? `₹${provider.startingPrice}`
                        : "पूछें"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Details */}
            <div className="border-t border-gray-100 pt-6">

              <h2 className="text-lg font-bold text-gray-800 mb-4">
                ग्राहक की जानकारी
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    आपका नाम
                  </label>

                  <div className="relative">
                    <User
                      className="absolute left-3 top-3.5 text-gray-400"
                      size={19}
                    />

                    <input
                      value={user.name}
                      readOnly
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none text-gray-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    मोबाइल नंबर
                  </label>

                  <div className="relative">
                    <Phone
                      className="absolute left-3 top-3.5 text-gray-400"
                      size={19}
                    />

                    <input
                      value={user.mobile}
                      readOnly
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none text-gray-600"
                    />
                  </div>
                </div>

              </div>

              <p className="text-xs text-gray-400 mt-2">
                यह जानकारी आपके Login Profile से ली गई है।
              </p>
            </div>

            {/* Village */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                आपका गाँव *
              </label>

              <div className="relative">
                <MapPin
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={19}
                />

                <input
                  type="text"
                  name="village"
                  value={form.village}
                  onChange={handleChange}
                  placeholder="अपने गाँव का नाम लिखें"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#1B8F55]"
                />
              </div>
            </div>

            {/* Booking Date and Time */}
            <div className="border-t border-gray-100 pt-6">

              <h2 className="text-lg font-bold text-gray-800 mb-4">
                बुकिंग का समय
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    तारीख *
                  </label>

                  <div className="relative">
                    <CalendarDays
                      className="absolute left-3 top-3.5 text-gray-400"
                      size={19}
                    />

                    <input
                      type="date"
                      name="bookingDate"
                      value={form.bookingDate}
                      onChange={handleChange}
                      min={getTodayDate()}
                      required
                      className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-3 outline-none focus:border-[#1B8F55]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    समय *
                  </label>

                  <div className="relative">
                    <Clock
                      className="absolute left-3 top-3.5 text-gray-400"
                      size={19}
                    />

                    <input
                      type="time"
                      name="bookingTime"
                      value={form.bookingTime}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-3 outline-none focus:border-[#1B8F55]"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Problem Description */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                काम की जानकारी
              </label>

              <div className="relative">
                <FileText
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={19}
                />

                <textarea
                  name="problemDescription"
                  value={form.problemDescription}
                  onChange={handleChange}
                  placeholder="आपको कौन सा काम करवाना है? पूरी जानकारी लिखें..."
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#1B8F55] resize-none"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl p-4 text-sm">
                {error}
              </div>
            )}

            {/* Info */}
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 text-sm text-orange-800">
              <strong>ध्यान दें:</strong> Booking Request भेजने के बाद Provider उसे Accept या Reject कर सकता है।
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#F57C00] hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <RefreshCw size={20} className="animate-spin" />
                  Booking भेजी जा रही है...
                </>
              ) : (
                <>
                  <CalendarDays size={20} />
                  बुकिंग रिक्वेस्ट भेजें
                </>
              )}
            </button>

          </form>
        </div>

        <div className="text-center mt-6">
          <Link
            to="/services"
            className="text-sm text-[#1B8F55] font-semibold hover:underline"
          >
            दूसरी Services देखें
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Booking;
