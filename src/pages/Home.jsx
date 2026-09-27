// src/pages/Home.jsx
import React from "react";
import Header from "../components/layout/Header.jsx";
import SectionWrapper from "../components/layout/SectionWrapper.jsx";
import HeroBanner from "../components/ui/HeroBanner.jsx";
import Card from "../components/ui/Card.jsx";
import { siteConfig } from "../config.js";
import { buildSections } from "../data/sections.js";

const Home = () => {
  const sections = buildSections(siteConfig);
  
  const getSection = (id) => sections.find((s) => s.id === id) || {};

  const home = getSection("home");
  const features = getSection("features");
  const contact = getSection("contact");

  return (
    <>
      <Header
        title={home.title}
        subtitle={home.subtitle}
      />

      <SectionWrapper id="features">
        <HeroBanner
          title={features.title}
          description={features.subtitle}
        />
        <div className="grid mt-8 gap-4 md:grid-cols-3">
          <Card
            title="SPA lista"
            body="Diseño de una sola página sin recargas completas, impulsada por React y Vite."
          />
          <Card
            title="Estructura escalable"
            body="Componentes, layouts y páginas están separados para crecer de forma segura."
          />
          <Card
            title="Estilo moderno"
            body="Las utilidades de Tailwind mantienen el diseño consistente y fácil de cambiar."
          />
        </div>
      </SectionWrapper>

      <SectionWrapper id="contact">
        <h2 className="text-xl font-semibold mb-2">
          {contact.title}
        </h2>
        <p className="text-gray-600">
          {contact.subtitle}
        </p>
      </SectionWrapper>
    </>
  );
};

export default Home;