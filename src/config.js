// src/config.js
// Configuración neutra y centralizada para cualquier SPA.
// Edita aquí: marca, nav, footer, SEO — sin tocar componentes.

export const siteConfig = {
  title: "Mi SPA",
  tagline: "Una aplicación de una sola página",
  brand: "MiSPA",

  navItems: [
    { label: "Inicio", href: "#home" },
    { label: "Características", href: "#features" },
    { label: "Contacto", href: "#contacto" },
  ],

  footer: {
    copyright: "Todos los derechos reservados",
    year: new Date().getFullYear(),
  },

  seo: {
    description: "SPA construida con React, Vite y Tailwind CSS",
  },
};
