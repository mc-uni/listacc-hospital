// src/components/ui/Badge.jsx
const Badge = ({ text, className = "" }) => {
  return (
    <span className={`bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full ${className}`}>
      {text}
    </span>
  );
};

export default Badge;