"use client";
import Navbar from "../components/Navbar";
import InnerHeader from "../components/InnerHeader";
import DetailedServicesList from "../components/DetailedServicesList";
import ServiceFeatureSection from "../components/ServiceFeatureSection";
import TechSection from "../components/TechSection";
import ServiceConceptSection from "../components/ServiceConceptSection";
import TestimonialCarousel from "../components/Testimonial";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import TestimonialHome from "../components/TestimonialHome";

export default function Services() {
  return (
    <main className="bg-[#FDFCFF] min-h-screen">
      <Navbar />

      <InnerHeader
        title="Our Services"
        subtitle="Transforming ideas into powerful digital solutions"
      />

      <DetailedServicesList />

      <ServiceFeatureSection />

      <TechSection />

      <ServiceConceptSection />
      <TestimonialHome />
      {/* <TestimonialCarousel /> */}

      <CTASection />

      <Footer />
    </main>
  );
}
