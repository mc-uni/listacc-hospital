// src/pages/Services.jsx
import Container from "../components/ui/Container";
import ServiceCard from "../components/common/ServiceCard";
import CTABanner from "../components/common/CTABanner";

const service1 = "src/assets/cardiology.png";
const service2 = "src/assets/neurology.png";
const service3 = "src/assets/urology.png";
const service4 = "src/assets/dental care.png";
const service5 = "src/assets/plastic surgery.png";
const service6 = "src/assets/eye care.png";

const Services = () => {
  return (
    <div className="space-y-16">
      
      {/* Page Intro */}
      <section className="bg-blue-50 py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold">Our Medical Services</h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive healthcare services designed to provide fast, accurate,
            and compassionate treatment for every patient.
          </p>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <ServiceCard title="Cardiology" description="Diagnosis and treatment of heart conditions." icon={service1} />
            <ServiceCard title="Neurology" description="Care for brain and nervous system disorders." icon={service2} />
            <ServiceCard title="Pediatrics" description="Healthcare services for infants and children." icon={service3} />
            <ServiceCard title="Orthopedics" description="Bone, joint, and muscle treatment." icon={service4} />
            <ServiceCard title="Laboratory" description="Advanced diagnostic and lab testing." icon={service5} />
            <ServiceCard title="Emergency Care" description="Immediate care for urgent medical situations." icon={service6} />
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Need Medical Attention?"
        description="Book your appointment now and receive care without waiting."
        buttonText="Book Appointment"
        buttonLink="/appointment"
      />
    </div>
  );
};

export default Services;