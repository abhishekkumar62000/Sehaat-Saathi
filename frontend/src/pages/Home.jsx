import { lazy, Suspense } from "react";
import HeroSection from "../components/Home/HeroSection";
import InfiniteScrollBar from "../components/Home/InfiniteScrollBar";
import OurSpecialService from "../components/Home/OurSpecialService";
import MetaHead from "../components/SEO/MetaHead";
import SEOKeywordIsland from "../components/SEO/SEOKeywordIsland";

// Lazy-load below-the-fold sections for instant first paint & zero hang on mobile/desktop
const AboutSection = lazy(() => import("../components/Home/AboutSection"));
const BestCard = lazy(() => import("../components/Home/BestCard"));
const OurServices = lazy(() => import("../components/Home/Services/OurServices"));
const Countdown = lazy(() => import("../components/Home/Countdown"));
const WhyChooseUs = lazy(() => import("../components/Home/WhyChooseUs"));
const BestMedicalServices = lazy(() => import("../components/Home/BestMedicalServices"));
const FaqSection = lazy(() => import("../components/Home/FaqSection"));
const HealthCalculators = lazy(() => import("../components/Home/Calculators/HealthCalculators"));
const WebsiteShowcase = lazy(() => import("../components/Home/WebsiteShowcase"));
const DownloadApp = lazy(() => import("../components/Home/DownloadApp"));
const Articles = lazy(() => import("../components/Home/Articles"));
const InteractiveSEOHub = lazy(() => import("../components/Home/InteractiveSEOHub"));
const CallToActionBanner = lazy(() => import("../components/Home/CallToActionBanner"));
const Testimonial = lazy(() => import("../components/Home/Testimonial"));
const OurLocation = lazy(() => import("../components/Home/OurLocation"));
const ContactSection = lazy(() => import("../components/Home/ContactSection"));

const SectionFallback = () => (
  <div className="py-12 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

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

      <Suspense fallback={<SectionFallback />}>
        <div className="perf-section"><AboutSection /></div>
        <div className="perf-section"><BestCard /></div>
        <div className="perf-section"><OurServices /></div>
        <div className="perf-section"><Countdown /></div>
        <div className="perf-section"><WhyChooseUs /></div>
        <div className="perf-section"><BestMedicalServices /></div>
        <div className="perf-section"><FaqSection /></div>
        <div className="perf-section"><HealthCalculators /></div>
        <div className="perf-section"><WebsiteShowcase /></div>
        <div className="perf-section"><DownloadApp /></div>
        <div className="perf-section"><Articles /></div>
        <div className="perf-section"><InteractiveSEOHub /></div>
        <div className="perf-section"><CallToActionBanner /></div>
        <div className="perf-section"><Testimonial /></div>
        <div className="perf-section"><OurLocation /></div>
        <div className="perf-section"><ContactSection /></div>
      </Suspense>
    </>
  );
};

export default Home;
