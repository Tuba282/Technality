import Navbar from "../components/Navbar";
import InnerHeader from "../components/InnerHeader";
import PricingSection from "../components/PricingSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import Tenthsec from "../components/Tenthsec";
import TestimonialHome from "../components/TestimonialHome";
import AwardsSection from "../components/Awardsec";

export const metadata = {
    title: "Pricing | WebTechnality",
    description: "Transparent pricing for our web design and development packages. Choose the plan that fits your business goals.",
    alternates: {
        canonical: '/pricing',
    },
};

export default function PricingPage() {
    return (
        <>
            <Navbar />
            <InnerHeader
                title="Pricing"
                subtitle="Choose the perfect package for your business needs"
            />
            <PricingSection />
            <Tenthsec />
            <AwardsSection />
            <TestimonialHome />
            <CTASection />
            <Footer />
        </>
    );
}
