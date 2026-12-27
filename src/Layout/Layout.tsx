import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Toaster } from "sonner";

const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#FFFFFF",
            color: "#111111",
            border: "1px solid #E5E5E5",
            borderRadius: "0px",
            fontSize: "12px",
            letterSpacing: "0.04em",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.08)",
          },
        }}
      />
    </div>
  );
};

export default Layout;
