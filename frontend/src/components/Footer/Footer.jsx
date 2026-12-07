import {
  AiFillGithub,
  AiOutlineInstagram,
} from "react-icons/ai";
import { RiLinkedinBoxFill, RiBriefcase4Fill, RiGlobalLine } from "react-icons/ri";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaYoutube, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

const aboutLinks = [
  { path: "/", display: "Home" },
  { path: "/about", display: "About Us" },
  { path: "/blog", display: "Our Blog" },
  { path: "/terms", display: "Terms & Conditions" },
  { path: "/privacy", display: "Privacy Policy" },
  { path: "/account-deletion", display: "Account Deletion" },
];

const serviceLinks = [
  { path: "/doctors", display: "Find Doctors" },
  { path: "/services", display: "Our Services" },
  { path: "/smarthub", display: "Smart Hub Portal" },
  { path: "/contact", display: "Contact Us" },
  { path: "/account-deletion", display: "Delete My Account" },
];

export const socialLinks = [
  {
    id: "01",
    label: "Sehaat Saathi Instagram",
    path: "https://www.instagram.com/sehaatsaathi_app",
    icon: <AiOutlineInstagram className="group-hover:text-pink-600 w-7 h-7" />,
  },
  {
    id: "02",
    label: "Sehaat Saathi YouTube",
    path: "https://youtube.com/@sehaatsaathiapp?si=bJ58d3PuLbuLB-bQ",
    icon: <FaYoutube className="group-hover:text-red-600 w-7 h-7" />,
  },
  {
    id: "03",
    label: "Sehaat Saathi Facebook",
    path: "https://www.facebook.com/profile.php?id=61592724564675",
    icon: <FaFacebook className="group-hover:text-blue-600 w-6 h-6" />,
  },
  {
    id: "04",
    label: "Founder Portfolio",
    path: "https://abhi-yadav.vercel.app/",
    icon: <RiBriefcase4Fill className="group-hover:text-amber-600 w-6 h-6" />,
  },
  {
    id: "05",
    label: "TechSeva IT Solutions",
    path: "https://techseva-it-solutions.vercel.app",
    icon: <RiGlobalLine className="group-hover:text-blue-500 w-6 h-6" />,
  },
  {
    id: "06",
    label: "Founder GitHub",
    path: "https://github.com/abhishekkumar62000",
    icon: <AiFillGithub className="group-hover:text-black w-6 h-6" />,
  },
  {
    id: "07",
    label: "Founder LinkedIn",
    path: "https://www.linkedin.com/in/abhishek-kumar-807853375?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: <RiLinkedinBoxFill className="group-hover:text-blue-600 w-7 h-7" />,
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-white pt-24 pb-12 overflow-hidden">
      {/* Premium SVG Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-[#f8fafc]"
          ></path>
        </svg>
      </div>

      {/* Animated Flag Mesh Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-[#f8fafc]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FF9933]/10 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#138808]/10 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full blur-[150px] animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating Medical-Themed Decorative Shapes */}
      <div className="absolute top-20 left-10 opacity-10 animate-float">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-[#FF9933]">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
      </div>
      <div className="absolute bottom-40 right-20 opacity-10 animate-float-delayed">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" className="text-[#138808]">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand & Mission with Shine Effect */}
          <div className="flex flex-col group">
            <h2 className="text-4xl sm:text-5xl font-black mb-6 flex items-center tracking-tighter transition-all duration-700 group-hover:tracking-normal group-hover:scale-105 origin-left">
              <span className="text-[#FF9933] relative overflow-hidden">
                Sehaat
                <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shine"></span>
              </span>
              <span className="text-[#138808] ml-1.5">Saathi</span>
              <span className="text-orange-600 ml-2 text-xl sm:text-2xl font-black uppercase bg-orange-100/80 px-2.5 py-0.5 rounded-lg border border-orange-200">App</span>
            </h2>

            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50/80 via-white to-emerald-50/80 border-l-4 border-[#FF9933] shadow-md space-y-2">
                <h3 className="text-slate-900 font-black text-sm sm:text-base flex items-center gap-2">
                  <span>🏥</span>
                  <span>भारत का अपना 24/7 डिजिटल हेल्थकेयर नेटवर्क</span>
                </h3>
                <p className="text-slate-800 font-bold text-xs sm:text-sm leading-relaxed">
                  सेहत साथी ऐप का एक ही लक्ष्य — <strong className="text-rose-600 font-black">इमरजेंसी एम्बुलेंस 🚑</strong>, <strong className="text-red-600 font-black">आपातकालीन ब्लड बैंक 🩸</strong>, <strong className="text-emerald-700 font-black">घर पर नर्सिंग व बुजुर्ग केयर 🩺</strong>, और <strong className="text-cyan-700 font-black">विशेषज्ञ डॉक्टर अपॉइंटमेंट 👨‍⚕️</strong> की सेवा 24 घंटे सीधे आपके घर तक पहुंचाना।
                </p>
              </div>

              <p className="text-slate-600 text-xs font-bold leading-relaxed px-1">
                "India's 1st Smart Healthcare Platform uniting emergency blood coordination, 50+ ambulance dispatch, home nursing care & doctor bookings under one roof."
              </p>
            </div>

            <div className="relative group/tagline tri-glass p-4 sm:p-5 rounded-2xl transition-all duration-500 hover:-translate-y-1 border border-emerald-500/30 shadow-lg bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white">
              <p className="leading-snug text-xs sm:text-sm font-black flex items-center gap-2.5">
                <span className="text-2xl animate-bounce">🇮🇳</span>
                <span>स्वस्थ भारत, सुरक्षित भारत! <span className="text-emerald-400">हर मरीज की जान बचाना ही हमारा संकल्प है।</span></span>
              </p>
            </div>
          </div>

          {/* About Us Links with Advanced Hover */}
          <div className="lg:pl-10">
            <h3 className="text-2xl font-black mb-10 text-gray-800 relative group/title inline-block">
              About Us
              <span className="absolute -bottom-3 left-0 w-16 h-1.5 bg-gradient-to-r from-[#2eb8a6] to-transparent rounded-full transition-all duration-500 group-hover/title:w-full"></span>
            </h3>
            <ul className="space-y-5">
              {aboutLinks.map((link) => (
                <li key={link.display}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-[16px] font-black text-gray-400 hover:text-[#138808] transition-all duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF9933] mr-0 opacity-0 transition-all duration-300 group-hover:mr-4 group-hover:opacity-100 group-hover:scale-125"></div>
                    <span className="relative overflow-hidden uppercase tracking-tighter">
                      {link.display}
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#138808] -translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links with Advanced Hover */}
          <div className="lg:pl-10">
            <h3 className="text-2xl font-black mb-10 text-gray-800 relative group/title inline-block">
              Services
              <span className="absolute -bottom-3 left-0 w-16 h-1.5 bg-gradient-to-r from-[#FF9933] to-transparent rounded-full transition-all duration-500 group-hover/title:w-full"></span>
            </h3>
            <ul className="space-y-5">
              {serviceLinks.map((link) => (
                <li key={link.display}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-[16px] font-black text-gray-400 hover:text-[#138808] transition-all duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF9933] mr-0 opacity-0 transition-all duration-300 group-hover:mr-4 group-hover:opacity-100 group-hover:scale-125"></div>
                    <span className="relative overflow-hidden uppercase tracking-tighter">
                      {link.display}
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#138808] -translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enhanced Contact Cluster */}
          <div>
            <h3 className="text-2xl font-black mb-10 text-gray-800 relative group/title inline-block">
              Connect
              <span className="absolute -bottom-3 left-0 w-16 h-1.5 bg-gradient-to-r from-[#2eb8a6] to-transparent rounded-full transition-all duration-500 group-hover/title:w-full"></span>
            </h3>
            <ul className="space-y-8">
              <li className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-white border border-teal-100 flex items-center justify-center shadow-lg group-hover:from-[#2eb8a6] group-hover:to-[#1d7a6e] group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                  <FaMapMarkerAlt className="shrink-0 text-xl" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] uppercase tracking-widest text-[#FF9933] font-black">Location</span>
                  <a href="https://maps.app.goo.gl/vfUc5tFCFVEwVFu16" target="_blank" rel="noreferrer" className="text-[15px] font-black text-gray-800 hover:text-[#138808] tracking-tighter">Bara Bazar Madhubani, Bihar</a>
                </div>
              </li>
              <li className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-white border border-teal-100 flex items-center justify-center shadow-lg group-hover:from-[#2eb8a6] group-hover:to-[#1d7a6e] group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                  <FaEnvelope className="shrink-0 text-xl" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] uppercase tracking-widest text-[#2eb8a6] font-bold">Email Us</span>
                  <a href="mailto:sehaatsaathi@gmail.com" className="text-[15px] font-bold text-gray-700 group-hover:text-[#2eb8a6]">sehaatsaathi@gmail.com</a>
                </div>
              </li>
              <li className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-white border border-teal-100 flex items-center justify-center shadow-lg group-hover:from-[#2eb8a6] group-hover:to-[#1d7a6e] group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                  <FaPhoneAlt className="shrink-0 text-xl" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] uppercase tracking-widest text-[#2eb8a6] font-bold">Support 24/7</span>
                  <div className="text-[15px] font-bold text-gray-700">
                    <a href="tel:+916200087830" className="group-hover:text-[#2eb8a6] block">+91 6200087830</a>
                    <a href="tel:+919934276622" className="group-hover:text-[#2eb8a6] block">+91 9934276622 · 7667352632</a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic Socials & Glass Bottom */}
        <div className="pt-12 border-t border-teal-200/40 flex flex-col md:flex-row justify-between items-center gap-8 bg-white/20 backdrop-blur-sm p-8 rounded-[40px] shadow-inner mb-4">
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5">
            {socialLinks.map((socialLink) => (
              <a
                key={socialLink.id}
                href={socialLink.path}
                target="_blank"
                rel="noreferrer"
                title={socialLink.label}
                aria-label={socialLink.label}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl tri-glass flex items-center justify-center text-gray-500 transition-all duration-500 hover:-translate-y-2 hover:scale-110 group relative"
              >
                <span className="transition-transform duration-500 group-hover:rotate-[360deg] group-hover:text-orange-600">
                  {socialLink.icon}
                </span>
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex gap-10 mb-3">
              <Link
                to="/privacy"
                className="text-[14px] font-bold text-teal-800 hover:text-[#fca311] cursor-pointer transition-colors relative group/link"
              >
                Privacy Policy
                <span className="absolute bottom-[-2px] left-0 w-0 h-0.5 bg-[#fca311] transition-all group-hover/link:w-full"></span>
              </Link>
              <Link
                to="/terms"
                className="text-[14px] font-bold text-teal-800 hover:text-[#fca311] cursor-pointer transition-colors relative group/link"
              >
                Terms & Conditions
                <span className="absolute bottom-[-2px] left-0 w-0 h-0.5 bg-[#fca311] transition-all group-hover/link:w-full"></span>
              </Link>
            </div>
            <p className="text-gray-500 text-[14px] font-medium tracking-wide">
              &copy; {new Date().getFullYear()} <span className="font-black"><span style={{ color: "#FF9933" }}>Sehaat</span> <span style={{ color: "#138808" }}>Saathi</span> <span className="text-orange-600">App</span></span>. Crafted with Excellence.
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
