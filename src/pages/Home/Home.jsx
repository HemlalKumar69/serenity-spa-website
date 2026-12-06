
import SEO from "../../components/common/SEO";

import Hero from "../../components/home/Hero";
import Intro from "../../components/home/Intro";
import FeaturedServices from "../../components/home/FeaturedServices";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import Stats from "../../components/home/Stats";
import TherapistsPreview from "../../components/home/TherapistsPreview";
import Testimonials from "../../components/home/Testimonials";
import GalleryPreview from "../../components/home/GalleryPreview";
import CTA from "../../components/home/CTA";

import LocationMap from "../../components/common/LocationMap";

const Home = () => {
  return (
    <>
      <SEO
        title="Simran Day/Night Spa in Digha | Massage & Wellness"
        description="Visit Simran Day/Night Spa in New Digha for Swedish massage, deep tissue massage, aromatherapy, hot stone therapy, body spa and facial treatments. Explore our wellness services and booking information."
        canonical="/"
      />

      <Hero />

      <Intro />

      <FeaturedServices />

      <WhyChooseUs />

      <Stats />

      <TherapistsPreview />

      <Testimonials />

      <GalleryPreview />

      <CTA />

      <LocationMap />
    </>
  );
};

export default Home;
