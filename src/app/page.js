
import Navbar from "./components/Navbar";
import Secondsec from "./components/Secondsec";
import Forthsec from "./components/Forthsec";
import Recentworksec from "./components/Recentworksec";
import Sixthsec from "./components/Sixthsec";
import TestimonialHome from "./components/TestimonialHome";
import Tenthsec from "./components/Tenthsec";
import AwardsSection from "./components/Awardsec";
import Eleventhsec from "./components/Eleventhsec";
import LogoCarousel from "./components/Twelvethsec";
import Fourteensec from "./components/Fourteensec";
import FaqSection from "./components/Fifteensec";
import Footer from "./components/Footer";
import CTASection from "./components/CTASection";
import BlogSection from "./components/BlogSection";


import RatingsMarquee from "./components/RatingsMarquee";


export const metadata = {
  title: "Creative Web Design & Development Agency | WebTechnality",
  description: "WebTechnality is a creative agency offering web design, development, digital marketing, and app services to help your business grow online.",
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  const homeFaqs = [
    {
      q: "What Services Does Webtechnality Offer?",
      a: "At Webtechnality, we provide a range of services such as web development, UI/UX design, branding, SEO and e-commerce solutions along with marketing. Basically, you get a full package for your needs, from web design to website traffic, everything’s under our control."
    },
    {
      q: "How Can Webtechnality Help My Business Grow Online?",
      a: "We can absolutely make your business grow by providing you with all the services, such as building websites, apps fast and can optimise them for different search engines. We can create digital strategies that will attract, engage and convert customers."
    },
    {
      q: "Do You Offer Ongoing Support And Maintenance For Websites And Apps?",
      a: "We provide continuous support, maintenance, security and updates. With our help, you can keep your website app running. Apart from that, we also provide your website’s maintenance for almost three months after launch. This way, we can ensure that you encounter any problem."
    },
    {
      q: "What Is The Process For Getting Started With Webtechnality?",
      a: "You can always reach out with just an idea; the rest is upon us. We will take up the high road, following the discussion of your goals, creating a roadmap accordingly and then beginning the design and development. At last, with our support, you will be able to launch your project."
    }
  ];

  const homeCtaTitle = "Why Choose Webtechnality?";
  const homeCtaDesc = "You do not choose web technality just for the name, but instead, at Webtechnality, we focus on quality, transparency, and communications. Our services are top-notch, and we believe in the premium quality. We deliver results that can help your business grow.";

  return (
    <>
      <Navbar />
      <Secondsec />
      <RatingsMarquee />
      <Forthsec />
      <Sixthsec />
      <Recentworksec />
      <Tenthsec />
      <AwardsSection />
      {/* <Seventhsec /> */}
      {/* <Eightsec /> */}
      {/* <Ninethsec /> */}
      <TestimonialHome />

      <Eleventhsec />
      <LogoCarousel />
      <Fourteensec />
      <FaqSection items={homeFaqs} />
      <BlogSection />
      <CTASection title={homeCtaTitle} description={homeCtaDesc} />
      <Footer />

    </>
  );
}
