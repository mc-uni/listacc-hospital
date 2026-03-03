// src/components/common/TestimonialCard.jsx
import Card from "../ui/Card";

const TestimonialCard = ({ name, feedback, image }) => {
  return (
    <Card className="flex flex-col items-center text-center">
      <img src={image} alt={name} className="w-16 h-16 rounded-full mb-3" />
      <p className="text-gray-700 italic">"{feedback}"</p>
      <h4 className="font-semibold mt-2">{name}</h4>
    </Card>
  );
};

export default TestimonialCard;