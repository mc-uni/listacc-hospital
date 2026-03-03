// src/components/ui/Select.jsx
const Select = ({ label, options = [], className = "", ...props }) => {
  return (
    <div className="flex flex-col mb-4 w-full">
      {label && <label className="mb-1 text-gray-700 font-medium">{label}</label>}
      <select
        className={`border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary w-full ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;