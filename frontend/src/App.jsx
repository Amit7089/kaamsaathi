
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Home Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProviderSection from "./components/ProviderSection";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import About from "./pages/About";

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Main Pages
import Services from "./pages/Services";
import ProviderProfile from "./pages/ProviderProfile";
import Booking from "./pages/Booking";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";

// Protected Routes
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./admin/AdminProtectedRoute";

// Admin Pages
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import UsersPage from "./admin/pages/Users";
import Providers from "./admin/pages/Providers";
import Bookings from "./admin/pages/Bookings";
import CategoriesPage from "./admin/pages/Categories";
import SettingsPage from "./admin/pages/Settings";

// ================= HOME PAGE =================
function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      <Header
        onLogin={() => (window.location.href = "/login")}
        onRegister={() => (window.location.href = "/register")}
      />

      <main>

        {/* Hero Section */}
        <section id="home" className="scroll-mt-24">
          <Hero />
        </section>

        {/* Categories Section */}
        <section id="home-categories" className="scroll-mt-24">
          <Categories />
        </section>

        {/* Provider Section */}
        <section id="providers" className="scroll-mt-24">
          <ProviderSection />
        </section>

        {/* How It Works */}
        <HowItWorks />

        {/* Testimonials */}
        <Testimonials />

      </main>

      <Footer />

    </div>
  );
}

// ================= MAIN APP =================
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PUBLIC PAGES */}
        <Route path="/services" element={<Services />} />

        <Route
          path="/provider/:id"
          element={<ProviderProfile />}
        />

        <Route
          path="/booking/:id"
          element={<Booking />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        {/* CUSTOMER PROTECTED ROUTES */}
        <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
          <Route
            path="/customer-dashboard"
            element={<CustomerDashboard />}
          />
        </Route>

        {/* PROVIDER PROTECTED ROUTES */}
        <Route element={<ProtectedRoute allowedRoles={["provider"]} />}>
          <Route
            path="/provider-dashboard"
            element={<ProviderDashboard />}
          />
        </Route>

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* ADMIN PROTECTED ROUTES */}
        <Route element={<AdminProtectedRoute />}>

          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/users"
            element={<UsersPage />}
          />

          <Route
            path="/admin/providers"
            element={<Providers />}
          />

          <Route
            path="/admin/bookings"
            element={<Bookings />}
          />

          <Route
            path="/admin/categories"
            element={<CategoriesPage />}
          />

          <Route
            path="/admin/settings"
            element={<SettingsPage />}
          />

        </Route>

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
              <div className="text-center">

                <h1 className="text-6xl font-extrabold text-green-700">
                  404
                </h1>

                <h2 className="text-xl font-bold text-gray-800 mt-3">
                  पेज नहीं मिला!
                </h2>

                <p className="text-gray-500 mt-2">
                  माफ कीजिए, आप जिस पेज को खोज रहे हैं वह उपलब्ध नहीं है।
                </p>

                <Link
                  to="/"
                  className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition"
                >
                  होम पेज पर जाएँ
                </Link>

              </div>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
