import Forthsec from "../components/Forthsec";
import InnerHeader from "../components/InnerHeader";
import Navbar from "../components/Navbar";
import MissionSection from "../components/MissionSection";
import StorySection from "../components/StorySection";
import ValuesSection from "../components/Valuesection";
import TechSection from "../components/TechSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export const metadata = {
  title: "About Us | WebTechnality",
  description: "Learn about WebTechnality, our mission, vision, and the team behind our premium web design and development services.",
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <InnerHeader
        title="About"
        subtitle="We are a team of passionate designers and developers"
      />
      <MissionSection />
      <Forthsec />
      <StorySection />
      <TechSection />
      {/* <ValuesSection /> */}
      <CTASection />
      <Footer />
    </>
  );
}
