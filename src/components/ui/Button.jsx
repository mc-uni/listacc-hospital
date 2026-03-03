// src/components/ui/Button.jsx
const Button = ({ children, type = "button", className = "", onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full md:w-auto px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-700 transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;