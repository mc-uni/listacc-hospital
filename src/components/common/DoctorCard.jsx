// src/components/common/DoctorCard.jsx
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const DoctorCard = ({ name, specialty, experience, image }) => {
  return (
    <Card className="flex flex-col items-center text-center">
      <img src={image} alt={name} className="w-32 h-32 rounded-full object-cover mb-4" />
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-gray-500 text-sm">{specialty}</p>
      <Badge text={`${experience} yrs`} className="mt-2" />
      <Button className="mt-4">Book Appointment</Button>
    </Card>
  );
};

export default DoctorCard;