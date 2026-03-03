// src/pages/About.jsx
import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import CTABanner from "../components/common/CTABanner";

//import aboutImg from "src/assets/doctor.webp";

const aboutImg = "src/assets/doctor.webp"

const About = () => {
  return (
    <div className="space-y-16">
      
      {/* Page Intro */}
      <section className="bg-blue-50 py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold">About Our Hospital</h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We provide fast, reliable, and patient-centered healthcare with modern technology
            to reduce waiting time and improve treatment outcomes.
          </p>
        </Container>
      </section>

      {/* Hospital Story */}
      <section className="py-12">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <img
            src={aboutImg}
            alt="Hospital"
            className="w-full h-auto rounded-lg shadow-md"
          />
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Our hospital was founded to transform healthcare delivery by making treatment
              faster and more accessible. Through digital appointment booking and emergency
              preparation systems, patients can receive care immediately upon arrival.
            </p>
            <p className="text-gray-600">
              We combine experienced professionals with advanced medical technology to ensure
              safe, efficient, and compassionate care for every patient.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 bg-gray-50">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To provide fast, efficient, and high-quality healthcare services while reducing
              waiting time through innovative digital solutions.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To become a leading smart healthcare provider where patients can access treatment
              seamlessly anytime and anywhere.
            </p>
          </Card>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-12">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Card>
              <h4 className="font-semibold mb-2">Fast Appointment</h4>
              <p className="text-gray-600 text-sm">
                Book your slot before arrival and avoid long queues.
              </p>
            </Card>

            <Card>
              <h4 className="font-semibold mb-2">Expert Doctors</h4>
              <p className="text-gray-600 text-sm">
                Our specialists deliver world-class treatment and care.
              </p>
            </Card>

            <Card>
              <h4 className="font-semibold mb-2">Emergency Ready</h4>
              <p className="text-gray-600 text-sm">
                We prepare for emergencies before patients arrive at the hospital.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Experience Smart Healthcare Today"
        description="Book an appointment now and receive treatment without delay."
        buttonText="Book Appointment"
        buttonLink="/appointment"
      />
    </div>
  );
};

export default About;