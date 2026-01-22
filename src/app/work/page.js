import InnerHeader from "../components/InnerHeader";
import Navbar from "../components/Navbar";
import FeaturedProject from "../components/FeaturedProject";
import PortfolioGrid from "../components/PortfolioGrid";
import TestimonialMarquee from "../components/TestimonialMarquee";
import ProcessFlow from "../components/ProcessFlow";
import AwardsSection from "../components/AwardsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import TestimonialHome from "../components/TestimonialHome";

export const metadata = {
  title: "Our Work | WebTechnality",
  description: "Explore our portfolio of successful web design and development projects. See how we help businesses grow online.",
  alternates: {
    canonical: '/work',
  },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <InnerHeader
        title="Our Work"
        subtitle="Explore our portfolio of successful projects"
      />
      <FeaturedProject />
      <AwardsSection />
      <PortfolioGrid />
      <ProcessFlow />
      {/* <TestimonialMarquee /> */}
      <TestimonialHome />
      <CTASection />
      <Footer />
    </>
  );
}
