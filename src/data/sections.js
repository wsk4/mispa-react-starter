// src/data/sections.js
// Datos de secciones reutilizable. Puede recibir config para personalizar contenido por SPA.

export const buildSections = (cfg) => [
  {
    id: "home",
    title: cfg?.brand ?? "Bienvenido",
    subtitle: cfg?.tagline ?? "Esta es tu aplicación de una sola página.",
  },
  {
    id: "features",
    title: "Características",
    subtitle: "Componentes modulares, diseño limpio y herramientas modernas.",
  },
  {
    id: "contact",
    title: "Contacto",
    subtitle: "Preparada para conectarse con APIs y formularios.",
  },
];
