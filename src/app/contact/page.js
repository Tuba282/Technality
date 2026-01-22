"use client";
import Navbar from "../components/Navbar";
import InnerHeader from "../components/InnerHeader";
import ContactFormSection from "../components/ContactFormSection";
import FAQSection from "../components/FAQSection";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";
import Container from "../components/Container";

export default function Contact() {
  return (
    <main className="bg-[#FDFCFF] min-h-screen">
      <Navbar />
      <InnerHeader title="Contact Us" subtitle="Let's Create Together" />

      <section className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col md:flex-row gap-12 md:gap-0">
            {/* Left Column: Form */}
            <div className="w-full md:w-1/2 md:pr-12 border-r-0 md:border-r border-gray-100">
              <ContactFormSection />
            </div>

            {/* Right Column: FAQ */}
            <div className="w-full md:w-1/2">
              <FAQSection />
            </div>
          </div>

          {/* Bottom Section: Contact Info */}
          <ContactInfo />
        </Container>
      </section>

      <Footer />
    </main>
  );
}
