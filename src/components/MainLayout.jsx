import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";

const MainLayout = () => (
  <>
    <Header />
    <main className="container py-4">
      <Outlet />
    </main>
  </>
);

export default MainLayout;
