
import {
  Home,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Heart,
} from "lucide-react";

function Footer() {
  const services = [
    "इलेक्ट्रिशियन",
    "प्लंबर",
    "बढ़ई",
    "पेंटर",
    "एसी मैकेनिक",
    "कृषि सेवाएँ",
  ];

  const quickLinks = [
    ["होम", "#home"],
    ["हमारे बारे में", "#about"],
    ["सर्विस प्रोवाइडर", "#providers"],
    ["कैसे काम करता है", "#how-it-works"],
    ["संपर्क करें", "#contact"],
    ["प्राइवेसी पॉलिसी", "#privacy"],
  ];

  return (
    <footer className="bg-gray-950 text-gray-300">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-3 rounded-xl text-white">
                <Home size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-white">
                  Kaam<span className="text-orange-500">Saathi</span>
                </h2>

                <p className="text-xs text-gray-400">
                  काम आपका, साथी हमारा!
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-7 mt-6">
              KaamSaathi एक ऐसा प्लेटफॉर्म है जो गाँव और शहर के
              लोगों को उनके आसपास के सर्विस प्रोवाइडर से जोड़ने
              का प्रयास करता है।
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="bg-gray-800 w-11 h-11 rounded-lg flex items-center justify-center font-bold text-xl text-white hover:bg-green-600 transition"
              >
                f
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="bg-gray-800 w-11 h-11 rounded-lg flex items-center justify-center font-bold text-xl text-white hover:bg-green-600 transition"
              >
                ◎
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="bg-gray-800 w-11 h-11 rounded-lg flex items-center justify-center font-bold text-lg text-white hover:bg-green-600 transition"
              >
                ▶
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">
              हमारी सेवाएँ
            </h3>

            <ul className="space-y-4 text-sm">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="hover:text-green-400 transition"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">
              जरूरी लिंक
            </h3>

            <ul className="space-y-4 text-sm">
              {quickLinks.map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="hover:text-green-400 transition"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">
              संपर्क करें
            </h3>

            <div className="space-y-5 text-sm">

              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="text-orange-500 shrink-0"
                />

                <p className="text-gray-400">
                  बमीठा, मध्य प्रदेश, भारत
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={19}
                  className="text-orange-500 shrink-0"
                />

                <p className="text-gray-400">
                  संपर्क नंबर जल्द उपलब्ध होगा
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={19}
                  className="text-orange-500 shrink-0"
                />

                <p className="text-gray-400 break-all">
                  support@kaamsaathi.in
                </p>
              </div>

            </div>

            {/* Provider Registration */}
            <div className="mt-7">
              <h4 className="font-bold text-white mb-3">
                हमारे साथ जुड़ें
              </h4>

              <button
                onClick={() =>
                  alert("Provider Registration जल्द शुरू होगा।")
                }
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition"
              >
                प्रोवाइडर बनें
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} KaamSaathi. All Rights Reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with
            <Heart
              size={15}
              className="text-red-500 fill-red-500"
            />
            in India
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
