// src/pages/Home.jsx
import Hero from "../components/common/Hero";
import Container from "../components/ui/Container";
import ServiceCard from "../components/common/ServiceCard";
import DoctorCard from "../components/common/DoctorCard";
import TestimonialCard from "../components/common/TestimonialCard";
import CTABanner from "../components/common/CTABanner";

 const service1 = "src/assets/cardiology.png";
 const service2 = "src/assets/neurology.png";
 const service3 = "src/assets/urology.png";

 const doctor1 = "src/assets/doctor1.png";
 const doctor2 = "src/assets/doctor2.png";
 const doctor3 = "src/assets/doctor3.png";

// import testimonial1 from "../assets/testimonial1.jpg";
// import testimonial2 from "../assets/testimonial2.jpg";
//icon={service}
const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <Hero />

      {/* Services */}
      <section className="py-12">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <ServiceCard title="Cardiology" description="Heart care services"  icon={service1}/>
            <ServiceCard title="Neurology" description="Brain & nervous system care"  icon={service2}/>
            <ServiceCard title="Pediatrics" description="Child health services"  icon={service3}/>
          </div>
        </Container>
      </section>

      {/* Doctors */}
      <section className="py-12 bg-gray-50">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Meet Our Doctors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <DoctorCard  name="Dr. Jane Doe" specialty="Cardiologist" experience={12} image={doctor1} />
            <DoctorCard name="Dr. John Smith" specialty="Neurologist" experience={15}  image={doctor2}/>
            <DoctorCard name="Dr. Alice Brown" specialty="Pediatrician" experience={10}  image={doctor3}/>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-12">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">What Patients Say</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <TestimonialCard name="Mary Johnson" feedback="Excellent care, very professional!"  />
            <TestimonialCard name="Paul Williams" feedback="Fast service and friendly staff."  />
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Need Urgent Care?"
        description="Book an emergency appointment before you arrive at the hospital."
        buttonText="Book Now"
        buttonLink="/appointment"
      />
    </div>
  );
};

export default Home;