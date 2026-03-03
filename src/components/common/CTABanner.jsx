// src/components/common/CTABanner.jsx
import Button from "../ui/Button";
import Container from "../ui/Container";

const CTABanner = ({ title, description, buttonText = "Book Now", buttonLink = "/appointment" }) => {
  return (
    <section className="bg-primary text-white py-12 sm:py-16">
      <Container className="flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
          <p className="mt-2 sm:mt-4 text-white/90">{description}</p>
        </div>
        <Button className="mt-4 md:mt-0" onClick={() => window.location.href = buttonLink}>
          {buttonText}
        </Button>
      </Container>
    </section>
  );
};

export default CTABanner;