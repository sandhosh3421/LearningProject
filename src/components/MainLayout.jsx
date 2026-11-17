import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const MainLayout = () => (
  <div className="app-layout">
    <Header />
    <div className="app-content container py-4">
      <Outlet />
    </div>
    <Footer />
  </div>
);

export default MainLayout;
