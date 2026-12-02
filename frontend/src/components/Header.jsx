
import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Home,
  Menu,
  X,
  UserRound,
  BriefcaseBusiness,
  ArrowRight,
  MapPin,
  ChevronRight,
} from "lucide-react";

function Header({ onLogin, onRegister }) {
  const [mobileMenu, setMobileMenu] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMobileMenu(false);

  const navLinks = [
    {
      label: "होम",
      href: "/#home",
      type: "home",
    },
    {
      label: "सेवाएँ",
      href: "/services",
      type: "services",
    },
    {
      label: "सर्विस प्रोवाइडर",
      href: "/#providers",
      type: "providers",
    },
    {
      label: "हमारे बारे में",
      href: "/about",
      type: "about",
    },
  ];

  const isActive = (type) => {
    if (type === "about") {
      return location.pathname === "/about";
    }

    if (type === "services") {
      return location.pathname === "/services";
    }

    if (type === "providers" || type === "home") {
      return location.pathname === "/" &&
        location.hash === `#${type}`;
    }

    return false;
  };

  const handleNavigation = (event, link) => {
    closeMenu();

    if (link.type === "home" || link.type === "providers") {
      event.preventDefault();

      const targetId = link.type === "home" ? "home" : "providers";

      if (location.pathname !== "/") {
        navigate("/");

        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 150);
      } else {
        window.history.replaceState(
          null,
          "",
          link.href
        );

        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  const handleLogin = () => {
    closeMenu();

    if (onLogin) {
      onLogin();
    } else {
      navigate("/login");
    }
  };

  const handleRegister = () => {
    closeMenu();

    if (onRegister) {
      onRegister();
    } else {
      navigate("/register");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-sm">

      {/* Top Information Bar */}
      <div className="hidden lg:block bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">

          <p className="text-xs font-medium text-green-50">
            काम आपका, साथी हमारा! आपका अपना लोकल सर्विस प्लेटफॉर्म।
          </p>

          <div className="flex items-center gap-2 text-xs text-green-100">
            <MapPin size={14} />
            <span>अपने गाँव की सेवाएँ, एक ही जगह</span>
          </div>

        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-[72px] flex items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/#home"
            onClick={(e) =>
              handleNavigation(e, {
                type: "home",
                href: "/#home",
              })
            }
            className="flex items-center gap-2.5 shrink-0 group"
          >

            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-green-500 to-green-700 text-white flex items-center justify-center shadow-md shadow-green-100 group-hover:scale-105 transition-transform duration-300">
              <Home size={25} strokeWidth={2.4} />
            </div>

            <div>
              <h1 className="text-[21px] sm:text-2xl font-extrabold tracking-tight leading-none text-green-800">
                Kaam<span className="text-orange-500">Saathi</span>
              </h1>

              <p className="text-[10px] sm:text-xs text-gray-500 mt-1 font-medium">
                काम आपका, साथी हमारा!
              </p>
            </div>

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">

            {navLinks.map((link) => (
              <Link
                key={link.type}
                to={link.href}
                onClick={(e) => handleNavigation(e, link)}
                className={`relative px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive(link.type)
                    ? "bg-green-50 text-green-700"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {link.label}

                {isActive(link.type) && (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-green-600 rounded-full" />
                )}

              </Link>
            ))}

          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">

            <button
              onClick={handleLogin}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-green-200 text-green-700 text-sm font-bold hover:bg-green-50 hover:border-green-400 transition-all"
            >
              <UserRound size={17} />
              Login
            </button>

            <button
              onClick={handleRegister}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 shadow-md shadow-green-100 hover:shadow-lg transition-all"
            >
              Register
              <ArrowRight size={16} />
            </button>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden w-11 h-11 rounded-xl bg-green-50 text-green-800 flex items-center justify-center hover:bg-green-100 transition"
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl">

          <div className="px-4 pt-5 pb-6">

            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider px-3 mb-3">
              मुख्य मेन्यू
            </p>

            {/* Mobile Links */}
            <nav className="space-y-1">

              {navLinks.map((link) => (
                <Link
                  key={link.type}
                  to={link.href}
                  onClick={(e) => handleNavigation(e, link)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive(link.type)
                      ? "bg-green-50 text-green-700"
                      : "text-gray-700 hover:bg-green-50 hover:text-green-700"
                  }`}
                >

                  <span>{link.label}</span>

                  <ChevronRight
                    size={18}
                    className="text-gray-400"
                  />

                </Link>
              ))}

            </nav>

            {/* Mobile Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-gray-100">

              <button
                onClick={handleLogin}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-green-200 text-green-700 font-bold text-sm hover:bg-green-50 transition"
              >
                <UserRound size={17} />
                Login
              </button>

              <button
                onClick={handleRegister}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition"
              >
                <BriefcaseBusiness size={17} />
                Register
              </button>

            </div>

            {/* Mobile Footer */}
            <div className="mt-5 bg-green-50 rounded-xl p-4 text-center">
              <p className="text-sm font-bold text-green-800">
                KaamSaathi
              </p>

              <p className="text-xs text-gray-500 mt-1">
                काम आपका, साथी हमारा!
              </p>
            </div>

          </div>

        </div>
      )}

    </header>
  );
}

export default Header;
