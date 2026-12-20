import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaAmbulance,
  FaTint,
  FaBed,
  FaPills,
  FaVideo,
  FaHospital,
  FaRobot,
  FaHome,
  FaSearch,
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaGlobe,
  FaPhoneAlt,
  FaChevronDown,
  FaRocket,
  FaGooglePlay,
} from "react-icons/fa";
import { BsStars, BsArrowRight, BsPatchCheckFill } from "react-icons/bs";

const SERVICE_GIGS = [
  {
    id: "ambulance",
    title: "24/7 Emergency Ambulance Booking",
    hindiTitle: "इमरजेंसी एम्बुलेंस बुकिंग (10-15 मिनट)",
    route: "/ambulance-booking",
    badge: "50+ Verified Fleet",
    color: "from-rose-600 to-red-600",
    border: "border-rose-200 hover:border-rose-400",
    iconBg: "bg-rose-50 text-rose-600",
    icon: <FaAmbulance />,
    desc: "Book BLS, ALS Cardiac, Portable ICU Ventilator, Neonatal NICU & Air Ambulance across Madhubani, Darbhanga DMCH, Patna PMCH/AIIMS & Delhi.",
    tags: [
      "ambulance booking bihar",
      "icu ventilator ambulance madhubani",
      "24/7 ambulance near me",
      "emergency ambulance number 6200087830",
      "oxygen ambulance darbhanga patna",
      "sehat sathi ambulance",
    ],
  },
  {
    id: "blood-bank",
    title: "Emergency Blood Bank & Donor Hub",
    hindiTitle: "ब्लड बैंक व वॉलंटियर डोनर नेटवर्क",
    route: "/blood-bank-hub",
    badge: "All 8 Blood Groups",
    color: "from-red-600 to-rose-700",
    border: "border-red-200 hover:border-red-400",
    iconBg: "bg-red-50 text-red-600",
    icon: <FaTint />,
    desc: "Live blood coordination for O-, O+, A+, A-, B+, B-, AB+, AB-, Platelets (SDP/RDP), PRBC & Plasma across Sadar Hospital, Red Cross & DMCH.",
    tags: [
      "blood bank madhubani",
      "emergency blood near me",
      "o negative blood donor bihar",
      "dengue platelets sdp rdp",
      "red cross blood bank darbhanga",
      "sehat sathi blood bank",
    ],
  },
  {
    id: "bed-availability",
    title: "Live Hospital Bed & ICU Availability",
    hindiTitle: "लाइव अस्पताल ICU और बेड ट्रैकर",
    route: "/hospital-availability",
    badge: "Real-Time Sync",
    color: "from-cyan-600 to-blue-600",
    border: "border-cyan-200 hover:border-cyan-400",
    iconBg: "bg-cyan-50 text-cyan-600",
    icon: <FaBed />,
    desc: "Check live ICU beds, Oxygen beds, Ventilators, NICU & emergency casualty beds before leaving home — zero hospital-hopping stress.",
    tags: [
      "icu bed availability bihar",
      "hospital bed tracker madhubani",
      "ventilator bed near me",
      "dmch pmch aiims bed status",
      "emergency hospital admission",
      "sehaat saathi hospital beds",
    ],
  },
  {
    id: "pharmacy",
    title: "Pharmacy Hub & Medicine Order Booking",
    hindiTitle: "ऑनलाइन दवाई ऑर्डर व प्राइस कम्पेयर",
    route: "/pharmacy-hub",
    badge: "Save Up to 70%",
    color: "from-emerald-600 to-teal-600",
    border: "border-emerald-200 hover:border-emerald-400",
    iconBg: "bg-emerald-50 text-emerald-600",
    icon: <FaPills />,
    desc: "Order 10,000+ genuine medicines, surgical kits & wellness essentials with 45-min express delivery + branded vs generic price comparison.",
    tags: [
      "online medicine order bihar",
      "pharmacy hub madhubani",
      "medicine price compare india",
      "generic medicine finder",
      "express medicine delivery",
      "sehat sathi pharmacy",
    ],
  },
  {
    id: "video-call",
    title: "Video Calling Doctor Booking",
    hindiTitle: "वीडियो कॉल डॉक्टर अपॉइंटमेंट",
    route: "/online-video-booking",
    badge: "Instant 5-Min Consult",
    color: "from-indigo-600 to-violet-600",
    border: "border-indigo-200 hover:border-indigo-400",
    iconBg: "bg-indigo-50 text-indigo-600",
    icon: <FaVideo />,
    desc: "Book scheduled or instant video call consultations with verified Cardiologists, Dermatologists, Gynecologists & Pediatricians with e-prescription.",
    tags: [
      "video calling doctor booking",
      "online doctor video call india",
      "lady doctor video consultation",
      "telemedicine app bihar",
      "doctor consultation at home",
      "sehat sathi video doctor",
    ],
  },
  {
    id: "opd-token",
    title: "Doctor Booking & Digital OPD Token Pass",
    hindiTitle: "ऑफलाइन डॉक्टर व OPD टोकन पास",
    route: "/offline-consultation",
    badge: "Zero Waiting Queue",
    color: "from-amber-500 to-orange-600",
    border: "border-amber-200 hover:border-amber-400",
    iconBg: "bg-amber-50 text-amber-600",
    icon: <FaHospital />,
    desc: "Book offline hospital & clinic appointments in Madhubani, Darbhanga & Patna with instant digital OPD Token Pass — skip 3-hour queues.",
    tags: [
      "doctor booking app",
      "sehat sathi app madhubani",
      "opd token booking bihar",
      "hospital appointment app",
      "find best doctor madhubani",
      "sehaat saathi doctor booking",
    ],
  },
  {
    id: "ai-doctor",
    title: "AI Doctor & Symptom Checker",
    hindiTitle: "AI डॉक्टर और लक्षण जांच",
    route: "/doctor-ai",
    badge: "24/7 Free AI",
    color: "from-purple-600 to-fuchsia-600",
    border: "border-purple-200 hover:border-purple-400",
    iconBg: "bg-purple-50 text-purple-600",
    icon: <FaRobot />,
    desc: "Multilingual AI Health Assistant (Hindi & English) for instant symptom analysis, lab report interpretation, and smart specialist routing.",
    tags: [
      "ai doctor free india",
      "symptom checker hindi",
      "health report interpreter ai",
      "virtual health assistant",
      "sehat sathi ai doctor",
      "medical chatbot bihar",
    ],
  },
  {
    id: "home-care",
    title: "Home Healthcare & Nursing Visits",
    hindiTitle: "घर पर नर्सिंग और फिजियोथेरेपी",
    route: "/home-healthcare",
    badge: "Verified Nurses",
    color: "from-teal-600 to-cyan-700",
    border: "border-teal-200 hover:border-teal-400",
    iconBg: "bg-teal-50 text-teal-600",
    icon: <FaHome />,
    desc: "Book certified home nurses, elderly care attendants, IV/injection care, post-surgery dressing, physiotherapy & doorstep lab sample collection.",
    tags: [
      "home nursing care madhubani",
      "physiotherapy at home bihar",
      "elderly care attendant",
      "lab test at home madhubani",
      "post surgery home nurse",
      "sehat sathi home care",
    ],
  },
];

const AI_MODE_FAQS = [
  {
    q: "What is Sehaat Saathi App (Sehat Sathi / सेहत साथी ऐप)?",
    a: "Sehaat Saathi App (also searched as Sehat Sathi, Sehaat Sathi, or Sehat Sathi App) is India & Bihar's #1 AI-powered healthcare platform founded by Abhishek Kumar (AI/ML Engineer & Serial Entrepreneur). Live on Google Play Store and accessible at www.sehaatsaathi.com, it connects patients to offline OPD token passes, video calling doctor consultations, 24/7 emergency ambulances, live blood bank coordination, hospital ICU bed availability, and pharmacy medicine ordering.",
  },
  {
    q: "How to book Doctor Appointment or Video Calling Doctor on Sehaat Saathi App?",
    a: "Visit www.sehaatsaathi.com or open the Sehaat Saathi App from Google Play Store. Choose 'Offline Consultation' for instant hospital OPD Token Passes in Madhubani, Darbhanga, or Patna, or select 'Online Video Booking' to consult specialist doctors via Google Meet/Zoom/video call within minutes with digital prescriptions.",
  },
  {
    q: "How to book 24/7 Emergency Ambulance & check Hospital ICU Beds in Madhubani / Bihar?",
    a: "Open /ambulance-booking to dispatch BLS, ALS Cardiac, Portable ICU Ventilator, or Neonatal NICU ambulances from our 50+ verified fleet within 10–15 minutes, or call our 24/7 emergency helplines (+91 6200087830, +91 9934276622, +91 7667352632). Use /hospital-availability to check live ICU and emergency beds.",
  },
  {
    q: "How do Blood Bank & Pharmacy Medicine Order services work?",
    a: "On /blood-bank-hub, submit an urgent blood request for A+, A-, B+, B-, O+, O-, AB+, AB-, Platelets (SDP/RDP) or Plasma — our Madhubani & Bihar ground team coordinates directly with Sadar Hospital, DMCH, Red Cross, and 1,250+ voluntary donors. On /pharmacy-hub and /medicine-price-compare, order medicines online and compare generic vs branded prices to save up to 70%.",
  },
  {
    q: "Who is the Founder of Sehaat Saathi App & what are his other ventures?",
    a: "Sehaat Saathi App was founded by Abhishek Kumar, an AI/ML Engineer and HealthTech & EduTech Serial Entrepreneur from Bara Bazar, Madhubani, Bihar. He is also the Founder of TechSeva IT Solutions (https://techseva-it-solutions.vercel.app), EduSchool Saathi Company, and Bihar News Media House.",
  },
];

const DISTRICTS_QUICK = [
  "Madhubani",
  "Darbhanga",
  "Patna",
  "Muzaffarpur",
  "Samastipur",
  "Sitamarhi",
  "Bhagalpur",
  "Gaya",
  "Purnia",
  "Delhi AIIMS",
];

const InteractiveSEOHub = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [selectedCity, setSelectedCity] = useState("Madhubani");

  // Inject dynamic FAQPage JSON-LD for Google Search & AI Mode rich snippets
  useEffect(() => {
    const scriptId = "home-ai-mode-faq-jsonld";
    let scriptTag = document.getElementById(scriptId);
    if (!scriptTag) {
      scriptTag = document.createElement("script");
      scriptTag.id = scriptId;
      scriptTag.type = "application/ld+json";
      scriptTag.innerHTML = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: AI_MODE_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      });
      document.head.appendChild(scriptTag);
    }
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, []);

  const filteredGigs = SERVICE_GIGS.filter((gig) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      gig.title.toLowerCase().includes(q) ||
      gig.hindiTitle.toLowerCase().includes(q) ||
      gig.desc.toLowerCase().includes(q) ||
      gig.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-emerald-50/40 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10 space-y-16">
        {/* 1. Header + Interactive Search Explorer */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FF9933]/15 via-white to-[#138808]/15 border border-emerald-200 text-emerald-800 text-xs font-black uppercase tracking-widest shadow-sm">
            <BsStars className="text-[#FF9933] animate-pulse" />
            <span>Now Live on Google Play Store · www.sehaatsaathi.com</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Explore All <span className="text-[#FF9933]">Sehaat</span>{" "}
            <span className="text-[#138808]">Saathi App</span> Healthcare Services
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            Whether you search <strong>Sehaat Saathi</strong>, <strong>Sehat Sathi</strong>,{" "}
            <strong>Doctor Booking App</strong>, <strong>Video Calling Doctor</strong>,{" "}
            <strong>Ambulance</strong>, <strong>Blood Bank</strong>, <strong>ICU Beds</strong>, or{" "}
            <strong>Pharmacy Hub</strong> — find your service in one click.
          </p>

          {/* Interactive Search Bar */}
          <div className="max-w-xl mx-auto relative pt-2">
            <FaSearch className="absolute left-5 top-[56%] -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search service or tag (e.g. ambulance, blood, video call, madhubani, medicine)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border-2 border-slate-200 focus:border-[#138808] focus:outline-none text-sm font-medium text-slate-800 shadow-lg transition-all"
            />
          </div>

          {/* Interactive City / District Coverage Selector (Local SEO + WOW UX) */}
          <div className="pt-3 space-y-2.5">
            <div className="flex flex-wrap justify-center gap-2">
              {DISTRICTS_QUICK.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    selectedCity === city
                      ? "bg-[#138808] text-white shadow-md scale-105"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-400"
                  }`}
                >
                  📍 {city}
                </button>
              ))}
            </div>
            <p className="ai-answer-summary text-xs text-slate-600 font-semibold">
              Showing 24/7 Active Services in <strong className="text-[#138808]">{selectedCity}</strong>: Offline OPD Token Pass · Video Doctor Call · 10-15 Min Ambulance · Blood Bank · Live ICU Beds · 45-Min Pharmacy
            </p>
          </div>
        </div>

        {/* 2. Interactive Service Gigs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredGigs.map((gig) => (
            <div
              key={gig.id}
              className={`bg-white rounded-3xl p-5 border ${gig.border} shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl ${gig.iconBg} flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform`}
                  >
                    {gig.icon}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white bg-gradient-to-r ${gig.color}`}
                  >
                    {gig.badge}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-900 leading-snug">
                  {gig.title}
                </h3>
                <p className="text-xs font-bold text-[#138808] mt-0.5">{gig.hindiTitle}</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{gig.desc}</p>

                {/* Clickable Gig Search Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {gig.tags.slice(0, 3).map((tag, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSearchTerm(tag.split(" ")[0])}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-emerald-800 transition-colors"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <Link
                  to={gig.route}
                  className="inline-flex items-center justify-between w-full text-xs font-black text-slate-800 hover:text-[#138808] transition-colors"
                >
                  <span>Open Service Now</span>
                  <BsArrowRight className="text-base group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Google AI Mode Interactive Q&A + Knowledge Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#138808]">
              <BsPatchCheckFill className="text-base" />
              <span>Sehaat Saathi App · Complete Guide &amp; Instant Answers</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              Frequently Asked Questions (Bihar &amp; India Healthcare)
            </h3>

            <div className="space-y-3 pt-2">
              {AI_MODE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? "border-emerald-400 bg-emerald-50/40 shadow-sm"
                        : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-black text-slate-900">{faq.q}</span>
                      <FaChevronDown
                        className={`text-slate-500 text-xs shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#138808]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Founder & Sehaat Saathi App Official Social Media Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-[#0B132B] to-emerald-950 rounded-[2rem] p-6 sm:p-8 text-white shadow-2xl border border-emerald-500/30 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-widest">
                <FaGooglePlay /> Official Brand &amp; Founder Network
              </span>
              <h3 className="text-2xl font-black tracking-tight">
                <span className="text-[#FF9933]">Sehaat</span>{" "}
                <span className="text-[#138808]">Saathi</span> App &amp; Founder Connect
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Founded by <strong>Abhishek Kumar</strong> — AI/ML Engineer &amp; HealthTech /
                EduTech Serial Entrepreneur (Founder: <strong>Sehaat Saathi App</strong>,{" "}
                <strong>TechSeva IT Solutions</strong>, <strong>EduSchool Saathi</strong> &amp;{" "}
                <strong>Bihar News Media House</strong>).
              </p>
            </div>

            {/* Company Social Media */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                Sehaat Saathi App Official Channels
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.sehaatsaathi.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-xs font-bold transition-all"
                >
                  <FaGlobe /> www.sehaatsaathi.com
                </a>
                <a
                  href="https://www.instagram.com/sehaatsaathi_app"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white text-xs font-bold transition-all"
                >
                  <FaInstagram /> @sehaatsaathi_app
                </a>
                <a
                  href="https://youtube.com/@sehaatsaathiapp?si=bJ58d3PuLbuLB-bQ"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-200 hover:text-white text-xs font-bold transition-all"
                >
                  <FaYoutube /> YouTube Channel
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61592724564675"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-200 hover:text-white text-xs font-bold transition-all"
                >
                  <FaFacebook /> Facebook Page
                </a>
                <a
                  href="https://maps.app.goo.gl/vfUc5tFCFVEwVFu16"
                  target="_blank"
                  rel="noreferrer"
                  className="col-span-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-200 hover:text-white text-xs font-bold transition-all"
                >
                  <FaMapMarkerAlt /> Google Map · Bara Bazar, Madhubani, Bihar
                </a>
              </div>
            </div>

            {/* Founder Social Media */}
            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <p className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                Founder (Abhishek Kumar) Profiles &amp; TechSeva
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://www.linkedin.com/in/abhishek-kumar-807853375?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600/25 hover:bg-blue-600 text-xs font-bold transition-all"
                >
                  <FaLinkedin /> LinkedIn
                </a>
                <a
                  href="https://github.com/abhishekkumar62000"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-slate-700 text-xs font-bold transition-all"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href="https://www.instagram.com/developer__abhiii"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-600/25 hover:bg-pink-600 text-xs font-bold transition-all"
                >
                  <FaInstagram /> @developer__abhiii
                </a>
                <a
                  href="https://techseva-it-solutions.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600/25 hover:bg-teal-600 text-xs font-bold transition-all"
                >
                  <FaRocket /> TechSeva IT
                </a>
              </div>
            </div>

            {/* 24/7 Support Strip */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <FaPhoneAlt className="text-emerald-400" /> 24/7 Support:
              </span>
              <span className="font-mono font-black text-amber-300">
                +91 6200087830 · 9934276622 · 7667352632
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveSEOHub;
