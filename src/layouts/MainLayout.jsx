// src/layouts/MainLayout.jsx
import React from "react";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import { siteConfig } from "../config.js";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        brand={siteConfig.brand} 
        navItems={siteConfig.navItems} 
      />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer 
        brand={siteConfig.brand} 
        copyright={siteConfig.footer.copyright} 
        year={siteConfig.footer.year} 
      />
    </div>
  );
};

export default MainLayout;