import BestCard from "../components/Home/BestCard";
import BestMedicalServices from "../components/Home/BestMedicalServices";
import HealthCalculators from "../components/Home/Calculators/HealthCalculators";
import CallToActionBanner from "../components/Home/CallToActionBanner";
import ContactSection from "../components/Home/ContactSection";
import Countdown from "../components/Home/Countdown";
import DownloadApp from "../components/Home/DownloadApp";
import FaqSection from "../components/Home/FaqSection";
import HeroSection from "../components/Home/HeroSection";
import InfiniteScrollBar from "../components/Home/InfiniteScrollBar";
import OurLocation from "../components/Home/OurLocation";
import OurServices from "../components/Home/Services/OurServices";
import OurSpecialService from "../components/Home/OurSpecialService";
import AboutSection from "../components/Home/AboutSection";
import WebsiteShowcase from "../components/Home/WebsiteShowcase";
import Testimonial from "../components/Home/Testimonial";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import Articles from "../components/Home/Articles";
import MetaHead from "../components/SEO/MetaHead";
import SEOKeywordIsland from "../components/SEO/SEOKeywordIsland";
import InteractiveSEOHub from "../components/Home/InteractiveSEOHub";

const Home = () => {
  return (
    <>
      <MetaHead
        title="Sehaat Saathi App | India's #1 AI Healthcare Platform & Instant OPD Booking"
        description="Sehaat Saathi App (Sehat Sathi) is India's premier AI-powered healthcare platform. Book instant hospital OPD token passes, consult top specialist doctors, track live bed availability, book emergency 24/7 ambulances, and receive AI-driven diagnosis across India. Founded by Abhishek Kumar."
        keywords="Sehaat Saathi App, Sehat Sathi, Sehaat Sathi, Sehat Saathi, SehaatSaathi, SehatSathi, Sehhat Sathi, Sehhat Saathi, Sehaat Saathi App, Sehat Sathi App, Sehaat Saathi App Healthcare Platform, Sehaat Saathi App HealthCarePlatform, Sehaat Saathi App Bihar, Sehaat Saathi App India, Sehaat Saathi App Founder, Abhishek Kumar Sehaat Saathi App, Sehaat Saathi App OPD Booking, Sehaat Saathi App Doctor Booking, Sehaat Saathi App Hospital, Sehaat Saathi App Ambulance, Sehaat Saathi App Blood Bank, Sehaat Saathi App Gigs, Online Doctor Consultation India, Best Health App India, AI Doctor Assistant, Digital OPD Pass Bihar, TechSeva IT Solutions"
        canonicalUrl="https://sehaatsaathi.com/"
      />
      <SEOKeywordIsland />
      <InfiniteScrollBar />
      <HeroSection />
      <OurSpecialService />
      <AboutSection />
      <BestCard />

      <OurServices />
      <Countdown />

      <WhyChooseUs />
      <BestMedicalServices />
      <FaqSection />

      <HealthCalculators />

      <WebsiteShowcase />
      <DownloadApp />
      <Articles />
      <InteractiveSEOHub />

      <CallToActionBanner />
      <Testimonial />
      <OurLocation />
      <ContactSection />
    </>
  );
};

export default Home;
