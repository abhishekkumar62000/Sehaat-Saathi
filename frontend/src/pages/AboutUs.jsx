import { useState } from "react";
import { FaCheckCircle, FaGlobe, FaInstagram, FaFacebook, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import aboutUsHero from "../assets/images/About.png";
import bgImg from "../assets/images/bgImg.png";
import AboutChairman from "../components/AboutUs/AboutChairman";
import AboutDC from "../components/AboutUs/AboutDC";
import AboutManagementTeam from "../components/AboutUs/AboutManagementTeam";
import AboutMD from "../components/AboutUs/AboutMD";
import MetaHead from "../components/SEO/MetaHead";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState("aboutChairman");

  const features = [
    "AI-Powered Virtual Doctor Chatbot",
    "AI Symptom Checker & Instant Diagnosis",
    "Medicine Suggestions & First-Aid Guidance",
    "Emergency Ambulance Booking",
    "Instant Video Call Doctor Consultation",
    "Offline Doctor Slot Booking (All Specialties)",
    "Medicine Ordering & Lab Test Booking",
    "Health Records & Reminders",
  ];

  const tabs = [
    { id: "aboutChairman", label: "Founder & CEO (Abhishek Kumar)" },
    { id: "aboutDC", label: "Diagnostic Center" },
    { id: "aboutMD", label: "MD's Message" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "aboutDC": return <AboutDC />;
      case "aboutChairman": return <AboutChairman />;
      case "aboutMD": return <AboutMD />;
      default: return <AboutDC />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-24">
      <MetaHead
        title="About Sehaat Saathi App | Bihar's #1 AI Healthcare Platform Founded by Abhishek Kumar"
        description="Learn about Sehaat Saathi App (Sehat Sathi), India and Bihar's premier AI-powered healthcare platform. Founded by Abhishek Kumar (AI/ML Engineer & Entrepreneur). Our mission: accessible, affordable healthcare for every Indian family."
        keywords="About Sehaat Saathi App, Sehaat Saathi App Founder, Abhishek Kumar Sehaat Saathi App, Sehaat Saathi App Healthcare Platform Bihar India, Sehat Sathi About, Sehaat Saathi App Mission Vision"
        canonicalUrl="https://sehaatsaathi.com/about"
      />
      {/* Premium Hero Section */}
      <section className="container mx-auto px-6 lg:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div>
              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-8 tracking-tighter">
                Discover <span style={{ color: "#FF9933" }}>Sehaat</span> <span style={{ color: "#138808" }}>Saathi</span>
              </h1>
              <p className="text-gray-600 text-xl leading-relaxed">
                <span style={{ color: "#FF9933", fontWeight: "bold" }}>Sehaat</span><span style={{ color: "#138808", fontWeight: "bold" }}>saathi</span> is an AI-powered virtual health assistant designed for remote consultations, emergency healthcare, and personalized treatment.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-xl border border-teal-100 p-8 rounded-[40px] shadow-sm">
              <p className="text-[#1d7a6e] font-black text-2xl mb-6">Our Mission</p>
              <p className="text-gray-700 font-medium text-lg leading-relaxed">
                To provide quality, affordable, and accessible healthcare services to every individual through cutting-edge AI technology and compassionate care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <FaCheckCircle className="text-[#2eb8a6] text-xl flex-shrink-0" />
                  <span className="text-gray-700 font-bold text-sm tracking-tight">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group animate-in fade-in slide-in-from-right duration-700">
            <div className="absolute -inset-6 bg-teal-100/50 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
            <div className="relative rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-gray-100">
              <img src={aboutUsHero} alt="About Sehaat Saathi App" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000"  loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Modern Tabs Section */}
      <section className="container mx-auto px-6 lg:px-16 mt-12">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[60px] p-8 lg:p-14 shadow-2xl border border-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: `url(${bgImg})` }}></div>

          <div className="flex flex-wrap justify-center gap-4 mb-16 relative z-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-500 shadow-sm ${activeTab === tab.id
                  ? "bg-gradient-to-r from-[#2eb8a6] to-[#1d7a6e] text-white shadow-teal-200 scale-105"
                  : "bg-white text-gray-400 border border-gray-100 hover:border-teal-200 hover:text-teal-600"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative z-10 animate-in fade-in zoom-in-95 duration-500 min-h-[400px]">
            {renderTabContent()}
          </div>
        </div>
      </section>

      {/* Official Sehaat Saathi App Business & Social Connect Section */}
      <section className="container mx-auto px-6 lg:px-16 mt-12">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 rounded-[40px] p-8 lg:p-12 text-white shadow-2xl border border-emerald-500/20">
          <div className="flex flex-col lg:flex-row justify-between gap-8 items-start lg:items-center">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-black uppercase tracking-widest">
                Official Business &amp; Support Hub
              </span>
              <h2 className="text-2xl lg:text-3xl font-black tracking-tight">
                <span className="text-[#FF9933]">Sehaat</span> <span className="text-[#138808]">Saathi</span> App — Verified Contacts &amp; Socials
              </h2>
              <p className="text-slate-300 text-sm flex items-center gap-2">
                <FaMapMarkerAlt className="text-rose-400 shrink-0" />
                <span><strong>Business Address:</strong> Bara Bazar, Madhubani, Bihar, India</span>
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-200 pt-1">
                <a href="tel:+916200087830" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                  <FaPhoneAlt className="text-emerald-400" /> +91 6200087830
                </a>
                <a href="tel:+919934276622" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                  <FaPhoneAlt className="text-emerald-400" /> +91 9934276622
                </a>
                <a href="tel:+917667352632" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                  <FaPhoneAlt className="text-emerald-400" /> +91 7667352632
                </a>
                <a href="mailto:sehaatsaathi@gmail.com" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
                  <FaEnvelope className="text-amber-400" /> sehaatsaathi@gmail.com
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a href="https://www.sehaatsaathi.com" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-xs font-bold flex items-center gap-2 transition-all">
                <FaGlobe /> Website
              </a>
              <a href="https://www.instagram.com/sehaatsaathi_app" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white text-xs font-bold flex items-center gap-2 transition-all">
                <FaInstagram /> Instagram
              </a>
              <a href="https://youtube.com/@sehaatsaathiapp?si=bJ58d3PuLbuLB-bQ" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-200 hover:text-white text-xs font-bold flex items-center gap-2 transition-all">
                <FaYoutube /> YouTube
              </a>
              <a href="https://www.facebook.com/profile.php?id=61592724564675" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-200 hover:text-white text-xs font-bold flex items-center gap-2 transition-all">
                <FaFacebook /> Facebook
              </a>
              <a href="https://maps.app.goo.gl/vfUc5tFCFVEwVFu16" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-200 hover:text-white text-xs font-bold flex items-center gap-2 transition-all">
                <FaMapMarkerAlt /> Google Map
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
