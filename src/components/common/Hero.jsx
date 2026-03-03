// src/components/common/Hero.jsx
import Button from "../ui/Button";
import Container from "../ui/Container";

const Hero = () => {
  return (
    <section className="bg-blue-50 py-16 sm:py-20">
      <Container className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Fast, Reliable Hospital Care
        </h1>
        <p className="text-gray-700 mb-6 sm:mb-8">
          Book appointments or emergency treatment before you arrive.
        </p>
        <Button>Book Now</Button>
      </Container>
    </section>
  );
};

export default Hero;