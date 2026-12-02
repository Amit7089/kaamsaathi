
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  ArrowRight,
  MapPin,
  Search,
  Users,
  Wrench,
  Heart,
  Target,
  Handshake,
  ShieldCheck,
  CheckCircle2,
  Home,
  UserRound,
  CalendarCheck,
  Lightbulb,
  Star,
  Sparkles,
} from "lucide-react";

const services = [
  { icon: Wrench, title: "स्थानीय कारीगर", text: "अपने आसपास काम करने वाले कारीगर खोजें।" },
  { icon: MapPin, title: "गाँव के अनुसार खोजें", text: "अपने गाँव और नजदीकी क्षेत्र की सेवाएँ देखें।" },
  { icon: Search, title: "आसान जानकारी", text: "प्रोवाइडर की प्रोफाइल और काम की जानकारी देखें।" },
  { icon: CalendarCheck, title: "काम की बुकिंग", text: "अपनी जरूरत के अनुसार काम बुक करें।" },
];

const customerPoints = [
  "अपनी जरूरत की सर्विस आसानी से खोजें।",
  "अपने आसपास उपलब्ध प्रोवाइडर देखें।",
  "प्रोवाइडर की जानकारी और अनुभव जानें।",
  "अपनी जरूरत के अनुसार बुकिंग करें।",
];

const providerPoints = [
  "अपनी सर्विस की प्रोफाइल बनाएं।",
  "अपना गाँव और काम का अनुभव बताएं।",
  "अपनी सेवाएँ ज्यादा लोगों तक पहुँचाएं।",
  "बुकिंग की जानकारी डैशबोर्ड में देखें।",
];

function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="overflow-hidden">

        {/* HERO */}
        <section className="relative bg-[#f5faf6]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-100/60 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

              {/* Hero Text */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-green-100 text-green-700 rounded-full px-4 py-2 text-sm font-bold shadow-sm">
                  <Heart size={16} />
                  आपका अपना KaamSaathi
                </div>

                <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-gray-900 leading-[1.15] tracking-tight">
                  आपके गाँव के कामों का
                  <span className="block text-green-600 mt-2">
                    अपना साथी!
                  </span>
                </h1>

                <p className="mt-6 text-gray-600 text-base sm:text-lg leading-8 max-w-xl">
                  अब अपने जरूरी कामों के लिए सही कारीगर खोजने में
                  परेशानी नहीं। KaamSaathi आपको आपके आसपास के
                  सर्विस प्रोवाइडर से जोड़ने का एक आसान ऑनलाइन मंच है।
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-green-600/15 transition-all"
                  >
                    सर्विस खोजें
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-green-300 text-gray-800 px-7 py-3.5 rounded-xl font-bold transition-all"
                  >
                    हमारे साथ जुड़ें
                  </Link>
                </div>

                <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
                  <div className="flex -space-x-2">
                    <span className="w-9 h-9 rounded-full bg-green-100 border-2 border-[#f5faf6] flex items-center justify-center text-green-700">
                      <Home size={16} />
                    </span>
                    <span className="w-9 h-9 rounded-full bg-orange-100 border-2 border-[#f5faf6] flex items-center justify-center text-orange-700">
                      <Wrench size={16} />
                    </span>
                    <span className="w-9 h-9 rounded-full bg-blue-100 border-2 border-[#f5faf6] flex items-center justify-center text-blue-700">
                      <Users size={16} />
                    </span>
                  </div>
                  <span>ग्राहकों और स्थानीय कारीगरों के लिए</span>
                </div>
              </div>

              {/* Hero Visual */}
              <div className="relative max-w-lg mx-auto w-full">
                <div className="relative bg-green-700 rounded-[32px] p-6 sm:p-9 overflow-hidden shadow-2xl shadow-green-900/10">
                  <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border-[35px] border-white/5" />
                  <div className="absolute -left-16 -bottom-24 w-64 h-64 rounded-full border-[35px] border-white/5" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm font-medium">
                          आपका अपना लोकल प्लेटफॉर्म
                        </p>
                        <h2 className="text-white text-2xl sm:text-3xl font-extrabold mt-2">
                          KaamSaathi
                        </h2>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-white/15 text-white flex items-center justify-center">
                        <Home size={30} />
                      </div>
                    </div>

                    <div className="mt-9 bg-white rounded-2xl p-5 sm:p-6 shadow-lg">
                      <p className="text-gray-500 text-sm font-medium">
                        आपको किस काम के लिए मदद चाहिए?
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {[
                          { icon: Lightbulb, name: "बिजली का काम", color: "bg-amber-50 text-amber-600" },
                          { icon: Wrench, name: "प्लंबर", color: "bg-blue-50 text-blue-600" },
                          { icon: Home, name: "बढ़ई", color: "bg-orange-50 text-orange-600" },
                          { icon: Users, name: "अन्य सेवाएँ", color: "bg-green-50 text-green-600" },
                        ].map((item) => {
                          const Icon = item.icon;
                          return (
                            <div key={item.name} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                                <Icon size={20} />
                              </div>
                              <span className="text-xs sm:text-sm font-bold text-gray-700">
                                {item.name}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex items-center gap-2 text-green-700 text-sm font-semibold">
                        <CheckCircle2 size={18} />
                        <span>अपनी जरूरत की सेवा खोजें</span>
                      </div>
                    </div>

                    <p className="relative text-center text-green-50 text-sm font-semibold mt-6">
                      काम आपका, साथी हमारा!
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex absolute -left-7 top-20 bg-white rounded-2xl shadow-lg p-4 items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">अपने आसपास</p>
                    <p className="text-xs text-gray-500">स्थानीय सेवाएँ</p>
                  </div>
                </div>

                <div className="hidden sm:flex absolute -right-5 bottom-20 bg-white rounded-2xl shadow-lg p-4 items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Handshake size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">आसान जुड़ाव</p>
                    <p className="text-xs text-gray-500">ग्राहक और कारीगर</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT INTRO */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">

            <span className="text-green-700 text-sm font-bold">
              हमारी पहचान
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              आखिर KaamSaathi क्या है?
            </h2>

            <p className="mt-6 text-gray-600 text-base sm:text-lg leading-8">
              कई बार घर, दुकान या खेत में कोई काम होने पर हमें
              सही कारीगर या काम करने वाला व्यक्ति ढूँढने में
              परेशानी होती है। दूसरी तरफ कई स्थानीय कारीगरों को
              भी अपनी सेवाओं की जानकारी लोगों तक पहुँचाने का
              अच्छा माध्यम नहीं मिल पाता।
            </p>

            <p className="mt-4 text-gray-600 text-base sm:text-lg leading-8">
              इसी जरूरत को ध्यान में रखकर KaamSaathi बनाया गया है।
              यह एक ऐसा ऑनलाइन प्लेटफॉर्म है जहाँ ग्राहक अपनी जरूरत
              की सेवाएँ खोज सकते हैं और स्थानीय सर्विस प्रोवाइडर
              अपनी प्रोफाइल के माध्यम से लोगों तक पहुँच सकते हैं।
            </p>

          </div>
        </section>

        {/* SERVICES HIGHLIGHTS */}
        <section className="bg-[#f8faf9] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="text-green-700 text-sm font-bold">
                हमारा प्लेटफॉर्म
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900">
                KaamSaathi से क्या मिलेगा?
              </h2>
              <p className="mt-4 text-gray-500 leading-7">
                आपकी रोजमर्रा की जरूरतों के लिए एक आसान और सुविधाजनक तरीका।
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-green-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center">
                      <Icon size={27} />
                    </div>

                    <p className="text-xs font-bold text-green-600 mt-6">
                      0{index + 1}
                    </p>

                    <h3 className="text-lg font-bold text-gray-900 mt-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-7 mt-3">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* OUR PURPOSE */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <div>
                <span className="text-green-700 text-sm font-bold">
                  हमारा उद्देश्य
                </span>

                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                  स्थानीय सेवाओं को
                  <span className="text-green-600"> हर किसी तक पहुँचाना</span>
                </h2>

                <p className="mt-5 text-gray-600 leading-8">
                  हम चाहते हैं कि गाँव और आसपास के क्षेत्रों में
                  लोगों को अपनी जरूरत के काम के लिए सही जानकारी
                  आसानी से मिल सके। साथ ही स्थानीय कारीगरों और
                  सेवा देने वाले लोगों को भी आगे बढ़ने का अवसर मिले।
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    {
                      icon: Heart,
                      title: "लोगों की सुविधा",
                      text: "रोजमर्रा के कामों के लिए सेवाएँ खोजना आसान बनाना।",
                    },
                    {
                      icon: Handshake,
                      title: "स्थानीय लोगों का साथ",
                      text: "ग्राहकों और स्थानीय कामगारों के बीच जुड़ाव बनाना।",
                    },
                    {
                      icon: ShieldCheck,
                      title: "स्पष्ट जानकारी",
                      text: "प्रोवाइडर की उपलब्ध जानकारी और सत्यापन स्थिति दिखाना।",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                          <Icon size={22} />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500 leading-6 mt-1">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-green-700 rounded-[28px] p-7 sm:p-10 text-white relative overflow-hidden">
                <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-[35px] border-white/5" />
                <div className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full border-[35px] border-white/5" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
                    <Target size={28} />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-7">
                    हमारी सोच
                  </h3>

                  <p className="text-green-50 leading-8 mt-4">
                    एक ऐसा मंच तैयार करना जहाँ गाँव का व्यक्ति
                    अपनी जरूरत की सेवा आसानी से खोज सके और
                    स्थानीय काम करने वाला व्यक्ति अपनी पहचान
                    और सेवाओं को आगे बढ़ा सके।
                  </p>

                  <div className="mt-9 pt-6 border-t border-white/20">
                    <p className="text-xl sm:text-2xl font-extrabold">
                      काम आपका,
                      <span className="text-green-200"> साथी हमारा!</span>
                    </p>
                    <p className="text-green-100 text-sm mt-2">
                      KaamSaathi – आपके अपने क्षेत्र का साथी।
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TWO AUDIENCES */}
        <section className="bg-[#f8faf9] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-green-700 text-sm font-bold">
                सभी के लिए एक मंच
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900">
                KaamSaathi किसके लिए है?
              </h2>
              <p className="mt-4 text-gray-500 leading-7">
                चाहे आपको काम करवाना हो या अपनी सेवाएँ देनी हों,
                यहाँ से शुरुआत कर सकते हैं।
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Customers */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-50 text-green-700 rounded-2xl flex items-center justify-center">
                    <UserRound size={27} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-gray-900">
                      ग्राहकों के लिए
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      अपनी जरूरत का काम खोजें।
                    </p>
                  </div>
                </div>

                <ul className="mt-7 space-y-4">
                  {customerPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-gray-600 leading-6">
                      <CheckCircle2 size={19} className="text-green-600 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/services"
                  className="mt-8 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition"
                >
                  सर्विस खोजें
                  <ArrowRight size={17} />
                </Link>
              </div>

              {/* Providers */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                    <Wrench size={27} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-gray-900">
                      सर्विस प्रोवाइडर के लिए
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      अपनी सेवाएँ लोगों तक पहुँचाएं।
                    </p>
                  </div>
                </div>

                <ul className="mt-7 space-y-4">
                  {providerPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-gray-600 leading-6">
                      <CheckCircle2 size={19} className="text-green-600 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className="mt-8 inline-flex items-center gap-2 bg-gray-900 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition"
                >
                  प्रोवाइडर बनें
                  <ArrowRight size={17} />
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="relative overflow-hidden bg-green-700 rounded-[28px] px-6 py-12 sm:px-12 sm:py-14 text-center">
              <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full border-[40px] border-white/5" />
              <div className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full border-[40px] border-white/5" />

              <div className="relative max-w-2xl mx-auto">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-white/15 text-white flex items-center justify-center">
                  <Sparkles size={27} />
                </div>

                <h2 className="mt-6 text-3xl sm:text-4xl font-extrabold text-white">
                  आइए, KaamSaathi से जुड़ें!
                </h2>

                <p className="mt-4 text-green-100 leading-7">
                  अपनी जरूरत की सर्विस खोजें या अपनी सेवाएँ
                  लोगों तक पहुँचाएं। आज ही शुरुआत करें।
                </p>

                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 bg-white text-green-700 px-7 py-3.5 rounded-xl font-bold hover:bg-green-50 transition"
                  >
                    सर्विस खोजें
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 border border-green-400 text-white px-7 py-3.5 rounded-xl font-bold hover:bg-green-800 transition"
                  >
                    <Users size={18} />
                    रजिस्टर करें
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default About;
