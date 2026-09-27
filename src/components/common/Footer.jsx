// src/components/common/Footer.jsx
const Footer = ({ brand, copyright, year }) => {
  return (
    <footer className="w-full bg-gray-100 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-gray-500">
        © {year} {brand}. {copyright}
      </div>
    </footer>
  );
};

export default Footer;