// src/components/common/ServiceCard.jsx
import Card from "../ui/Card";

const ServiceCard = ({ title, description, icon }) => {
  return (
    <Card className="flex flex-col items-center text-center">
      <img src={icon} alt={title} className="w-16 h-16 mb-4" />
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{description}</p>
    </Card>
  );
};

export default ServiceCard;