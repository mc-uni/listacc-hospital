// src/components/ui/Input.jsx
const Input = ({ label, placeholder, type = "text", className = "", ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      {label && <label className="mb-1 text-gray-700 font-medium">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className={`border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary w-full ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;