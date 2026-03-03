// src/components/common/Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>© {new Date().getFullYear()} HealthCare Hospital. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;