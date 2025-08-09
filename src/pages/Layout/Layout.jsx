import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
const Layout = () => {
  const location = useLocation();
  const bgComponents = {
    "/": "#1ABC9C",
    "/about": "#1ABC9C",
    "/contact": "#ffff",
    "/portfolio": "#ffff",
  };
  const bgColors = bgComponents[location.pathname];
  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-between"
      style={{ background: bgColors }}
    >
      <Navbar />
      <div className="flex-grow-1 mt-5">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
