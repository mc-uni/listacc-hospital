// src/components/ui/Card.jsx
const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-white shadow-md rounded-lg p-4 sm:p-6 md:p-8 ${className}`}>
      {children}
    </div>
  );
};

export default Card;