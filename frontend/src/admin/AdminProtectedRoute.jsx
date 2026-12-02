
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

function AdminProtectedRoute() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("kaamsaathi_admin_token");

      if (!token) {
        setStatus("unauthorized");
        return;
      }

      try {
        const response = await fetch(
          "https://kaamsaathi-17md.onrender.com/api/admin/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success || !data.admin) {
          localStorage.removeItem("kaamsaathi_admin_token");
          localStorage.removeItem("kaamsaathi_admin");
          setStatus("unauthorized");
          return;
        }

        localStorage.setItem(
          "kaamsaathi_admin",
          JSON.stringify(data.admin)
        );

        setStatus("authorized");
      } catch (error) {
        setStatus("error");
      }
    };

    verifyAdmin();
  }, []);

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 font-semibold">
          Verifying Admin Account...
        </p>
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <p className="text-red-600 font-semibold">
          Server से कनेक्शन नहीं हो पाया।
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-[#1B8F55] text-white px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
