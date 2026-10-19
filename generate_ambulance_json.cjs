const fs = require('fs');
const path = require('path');

// Image paths mapped to app-friendly asset references
const LOCAL_AMBULANCE_IMAGES = [
  "assets/Ambulace1set.png",
  "assets/Ambulance2set.png",
  "assets/ambulance3.jpeg",
  "assets/ambulance4.jpg",
  "assets/ambulance5.jpg",
  "assets/ambulance6.jpeg"
];

const AMBULANCE_FLEET_DATA = [
  {
    id: 1,
    nameEn: "Sehaat Saathi App Rapid Rescue #01",
    nameHi: "सेहत साथी ऐप एम्बुलेंस #01",
    image: LOCAL_AMBULANCE_IMAGES[0],
    vehicleModel: "Mahindra Bolero Neo Ambulance",
    plateNo: "BR-32-PA-1001",
    driverName: "Ramesh Kumar Yadav",
    licenseNo: "DL-BR322018009812",
    driverExperienceEn: "12 Years Verified Exp.",
    driverExperienceHi: "12 साल का अनुभव",
    locationEn: "Sankar Chowk, Madhubani",
    locationHi: "संकर चौक, मधुबनी",
    serviceCoverageEn: "Madhubani, Rajnagar, Darbhanga, Patna, Delhi Inter-State",
    serviceCoverageHi: "मधुबनी, राजनगर, दरभंगा, पटना, दिल्ली तक",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "AVAILABLE NOW",
    statusHi: "अभी उपलब्ध है 🟢",
    rating: 4.9,
    reviewsCount: 142,
    category: "ALS",
    categorySimpleEn: "Advanced Cardiac ALS Unit (Oxygen + Nurse)",
    categorySimpleHi: "इमरजेंसी एम्बुलेंस (ऑक्सीजन + नर्स)",
    basePrice: 1199,
    perKm: 32,
    facilitiesEn: [
      "40L High-Capacity Oxygen Cylinder",
      "Multi-Para Cardiac Monitor & ECG",
      "Biphasic AED Defibrillator",
      "Automatic Loading Stretcher & Wheelchair",
      "First Aid & Trauma Hemorrhage Kit",
      "Senior Emergency Paramedic Onboard",
      "Siren & Flasher LED Bar",
      "Live GPS Tracking"
    ],
    facilitiesHi: [
      "बड़ा ऑक्सीजन सिलेंडर 🌬️",
      "दिल की धड़कन की मशीन (ECG/Monitor) 🩺",
      "इमरजेंसी शॉक मशीन (AED) ⚡",
      "आरामदायक स्ट्रेचर और व्हीलचेयर 🛏️",
      "फर्स्ट एड और पट्टी किट 🩹",
      "अनुभवी मेडिकल स्टाफ 👨‍⚕️",
      "साइरन और इमरजेंसी लाइट 🚨",
      "जीपीएस (GPS Live Location) 📡"
    ]
  },
  {
    id: 2,
    nameEn: "Madhubani Express Emergency #02",
    nameHi: "मधुबनी एक्सप्रेस एम्बुलेंस #02",
    image: LOCAL_AMBULANCE_IMAGES[1],
    vehicleModel: "Maruti Suzuki Eeco Ambulance",
    plateNo: "BR-32-PA-1002",
    driverName: "Suresh Prasad Singh",
    licenseNo: "DL-BR322019004561",
    driverExperienceEn: "9 Years Verified Exp.",
    driverExperienceHi: "9 साल का अनुभव",
    locationEn: "Station Road, Madhubani",
    locationHi: "स्टेशन रोड, मधुबनी",
    serviceCoverageEn: "Station Road, Rahika, Bhagwanpur, Darbhanga, Patna",
    serviceCoverageHi: "मधुबनी गाँव और शहर, दरभंगा, पटना",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "AVAILABLE NOW",
    statusHi: "अभी उपलब्ध है 🟢",
    rating: 4.8,
    reviewsCount: 98,
    category: "BLS",
    categorySimpleEn: "Basic Life Support (Oxygen & Stretcher)",
    categorySimpleHi: "साधारण एम्बुलेंस (ऑक्सीजन के साथ)",
    basePrice: 499,
    perKm: 18,
    facilitiesEn: [
      "10L Oxygen Cylinder",
      "Stretcher & Wheelchair",
      "First Aid Emergency Kit",
      "Trained Paramedic Onboard",
      "Emergency Siren Bar"
    ],
    facilitiesHi: [
      "ऑक्सीजन सिलेंडर 🌬️",
      "स्ट्रेचर और व्हीलचेयर 🛏️",
      "फर्स्ट एड किट 🩹",
      "अनुभवी ड्राइवर 👨‍✈️",
      "इमरजेंसी साइरन 🚨"
    ]
  },
  {
    id: 3,
    nameEn: "Mithila Critical Care Unit #03",
    nameHi: "मिथिला आईसीयू एम्बुलेंस #03",
    image: LOCAL_AMBULANCE_IMAGES[2],
    vehicleModel: "Force Traveller Super ICU",
    plateNo: "BR-32-PA-1003",
    driverName: "Amit Kumar Jha",
    licenseNo: "DL-BR322015007890",
    driverExperienceEn: "15 Years Verified Exp.",
    driverExperienceHi: "15 साल का अनुभव",
    locationEn: "Bypass Road, Madhubani",
    locationHi: "बायपास रोड, मधुबनी",
    serviceCoverageEn: "Madhubani, Darbhanga DMCH, Patna PMCH/AIIMS, Delhi AIIMS",
    serviceCoverageHi: "मधुबनी, दरभंगा DMCH, पटना PMCH/AIIMS, दिल्ली AIIMS",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "AVAILABLE NOW",
    statusHi: "अभी उपलब्ध है 🟢",
    rating: 5.0,
    reviewsCount: 210,
    category: "ICU",
    categorySimpleEn: "Invasive ICU Ventilator Unit (Doctor Onboard)",
    categorySimpleHi: "वेंटिलेटर एम्बुलेंस (गंभीर मरीज के लिए)",
    basePrice: 2499,
    perKm: 48,
    facilitiesEn: [
      "Invasive Transport Ventilator Unit",
      "Biphasic Defibrillator & ECG Monitor",
      "Dual 40L Oxygen Backup Tanks",
      "ICU Intensivist Doctor & Nurse",
      "Drug Cold Storage Box",
      "Automatic Stretcher Loader"
    ],
    facilitiesHi: [
      "सांस की मशीन (वेंटिलेटर) 🫁",
      "इमरजेंसी शॉक और हार्ट मॉनिटर ⚡",
      "डबल बड़ा ऑक्सीजन टैंक 🌬️",
      "आईसीयू डॉक्टर और स्पेशल नर्स 👨‍⚕️",
      "दवाई ठंडा रखने वाला बॉक्स 🧊",
      "ऑटोमैटिक मरीज लिफ्ट स्ट्रेचर 🛏️"
    ]
  },
  {
    id: 4,
    nameEn: "Jai Maa Durga Emergency Force #04",
    nameHi: "जय माँ दुर्गा एम्बुलेंस #04",
    image: LOCAL_AMBULANCE_IMAGES[3],
    vehicleModel: "Mahindra Scorpio Classic ALS",
    plateNo: "BR-32-PA-1004",
    driverName: "Vikram Kumar Verma",
    licenseNo: "DL-BR322017003412",
    driverExperienceEn: "11 Years Verified Exp.",
    driverExperienceHi: "11 साल का अनुभव",
    locationEn: "Benipatti, Madhubani",
    locationHi: "बेनीपट्टी, मधुबनी",
    serviceCoverageEn: "Benipatti, Rahika, Ranti, Darbhanga, Patna",
    serviceCoverageHi: "बेनीपट्टी, रहिका, रंटी, दरभंगा, पटना",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "DISPATCH READY",
    statusHi: "कॉल करते ही तैयार ⚡",
    rating: 4.9,
    reviewsCount: 165,
    category: "ALS",
    categorySimpleEn: "Advanced Cardiac ALS Unit (Oxygen + Nurse)",
    categorySimpleHi: "इमरजेंसी एम्बुलेंस (ऑक्सीजन + नर्स)",
    basePrice: 1199,
    perKm: 32,
    facilitiesEn: [
      "Oxygen Tank & Regulator",
      "Cardiac Monitor",
      "AED Defibrillator",
      "Stretcher & Wheelchair",
      "Siren & Flasher"
    ],
    facilitiesHi: [
      "ऑक्सीजन सिलेंडर 🌬️",
      "हार्ट मॉनिटर 🩺",
      "इमरजेंसी शॉक मशीन ⚡",
      "स्ट्रेचर और व्हीलचेयर 🛏️",
      "इमरजेंसी साइरन 🚨"
    ]
  },
  {
    id: 5,
    nameEn: "Shree Ram Neonatal Care #05",
    nameHi: "श्री राम बच्चों की एम्बुलेंस #05",
    image: LOCAL_AMBULANCE_IMAGES[4],
    vehicleModel: "Tata Winger NICU Specialty",
    plateNo: "BR-32-PA-1005",
    driverName: "Deepak Kumar Chaudhary",
    licenseNo: "DL-BR322016001299",
    driverExperienceEn: "13 Years Verified Exp.",
    driverExperienceHi: "13 साल का अनुभव",
    locationEn: "Jhanjharpur, Madhubani",
    locationHi: "झंझारपुर, मधुबनी",
    serviceCoverageEn: "Jhanjharpur, Phulparas, Sakri, Darbhanga, Patna, Delhi",
    serviceCoverageHi: "झंझारपुर, फुलपरास, सकरी, दरभंगा, पटना, दिल्ली",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "AVAILABLE NOW",
    statusHi: "अभी उपलब्ध है 🟢",
    rating: 4.9,
    reviewsCount: 118,
    category: "NICU",
    categorySimpleEn: "Neonatal Incubator & Pediatric Unit",
    categorySimpleHi: "छोटे बच्चों और नवजात शिशु की एम्बुलेंस 👶",
    basePrice: 1899,
    perKm: 38,
    facilitiesEn: [
      "Infant Transport Incubator",
      "Pediatric Micro-Ventilator",
      "Pediatric Oxygen Hood",
      "Specialized Child Nurse Onboard"
    ],
    facilitiesHi: [
      "बच्चों के लिए गर्म पेटी (इनक्यूबेटर) 👶",
      "बच्चों की सांस की मशीन (माइक्रो वेंटिलेटर) 🫁",
      "बच्चों की ऑक्सीजन किट 🌬️",
      "बच्चों की स्पेशल नर्स 👩‍⚕️"
    ]
  },
  {
    id: 6,
    nameEn: "Bharat Shield ICU Response #06",
    nameHi: "भारत शील्ड आईसीयू एम्बुलेंस #06",
    image: LOCAL_AMBULANCE_IMAGES[5],
    vehicleModel: "Force Traveller ALS Cardiac",
    plateNo: "BR-32-PA-1006",
    driverName: "Rajesh Kumar Mishra",
    licenseNo: "DL-BR322014008765",
    driverExperienceEn: "16 Years Verified Exp.",
    driverExperienceHi: "16 साल का अनुभव",
    locationEn: "Phulparas, Madhubani",
    locationHi: "फुलपरास, मधुबनी",
    serviceCoverageEn: "Phulparas, Laukahi, Khajauli, Darbhanga, Patna, Delhi",
    serviceCoverageHi: "फुलपरास, लौकही, खजौली, दरभंगा, पटना, दिल्ली",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: "AVAILABLE NOW",
    statusHi: "अभी उपलब्ध है 🟢",
    rating: 5.0,
    reviewsCount: 240,
    category: "ALS",
    categorySimpleEn: "Advanced Cardiac ALS Unit (Oxygen + Nurse)",
    categorySimpleHi: "इमरजेंसी एम्बुलेंस (ऑक्सीजन + नर्स)",
    basePrice: 1199,
    perKm: 32,
    facilitiesEn: [
      "Cardiac Monitor",
      "AED Defibrillator",
      "40L Oxygen Supply",
      "Emergency Paramedic"
    ],
    facilitiesHi: [
      "हार्ट मॉनिटर 🩺",
      "इमरजेंसी शॉक मशीन ⚡",
      "बड़ा ऑक्सीजन टैंक 🌬️",
      "अनुभवी मेडिकल स्टाफ 👨‍⚕️"
    ]
  }
];

const VEHICLE_MODELS = [
  "Mahindra Bolero Neo Ambulance",
  "Maruti Suzuki Eeco Ambulance",
  "Force Traveller Super ICU",
  "Mahindra Scorpio Classic ALS",
  "Tata Winger ICU Special",
  "Mahindra Supro Mini Ambulance"
];

const LOCATIONS_EN = [
  "Sankar Chowk, Madhubani",
  "Station Road, Madhubani",
  "Bypass Road, Madhubani",
  "Rajnagar, Madhubani",
  "Bhagwanpur, Madhubani",
  "Ranti, Madhubani",
  "Rahika, Madhubani",
  "Khajauli, Madhubani",
  "Jaynagar, Madhubani",
  "Pandaul, Madhubani",
  "Sakri, Madhubani",
  "Benipatti, Madhubani",
  "Jhanjharpur, Madhubani",
  "Phulparas, Madhubani",
  "Darbhanga Sector (DMCH)",
  "Patna Sector (PMCH/AIIMS)",
  "Delhi NCR Inter-State Corridor"
];

const LOCATIONS_HI = [
  "संकर चौक, मधुबनी",
  "स्टेशन रोड, मधुबनी",
  "बायपास रोड, मधुबनी",
  "राजनगर, मधुबनी",
  "भगवानपुर, मधुबनी",
  "रंटी, मधुबनी",
  "रहिका, मधुबनी",
  "खजौली, मधुबनी",
  "जयनगर, मधुबनी",
  "पंडौल, मधुबनी",
  "सकरी, मधुबनी",
  "बेनीपट्टी, मधुबनी",
  "झंझारपुर, मधुबनी",
  "फुलपरास, मधुबनी",
  "दरभंगा (DMCH)",
  "पटना (PMCH / AIIMS)",
  "दिल्ली NCR (AIIMS)"
];

const FIRST_NAMES_EN = ["Ramesh", "Suresh", "Amit", "Vikram", "Deepak", "Rajesh", "Manoj", "Alok", "Sunil", "Pankaj", "Santosh", "Dharmendra", "Subhash", "Vijay", "Anand", "Mukesh", "Rohan", "Sanjay"];
const LAST_NAMES_EN = ["Yadav", "Singh", "Jha", "Verma", "Chaudhary", "Mishra", "Ray", "Dev", "Sah", "Kumar", "Thakur", "Paswan", "Mahto"];

const FIRST_NAMES_HI = ["रमेश", "सुरेश", "अमित", "विक्रम", "दीपक", "राजेश", "मनोज", "आलोक", "सुनील", "पंकज", "संतोष", "धर्मेंद्र", "सुभाष", "विजय", "आनंद", "मुकेश", "रोहन", "संजय"];
const LAST_NAMES_HI = ["यादव", "सिंह", "झा", "वर्मा", "चौधरी", "मिश्रा", "राय", "देव", "साह", "कुमार", "ठाकुर", "पासवान", "महतो"];

for (let i = 7; i <= 52; i++) {
  const modelIndex = (i - 1) % VEHICLE_MODELS.length;
  const locIndex = (i - 1) % LOCATIONS_EN.length;
  const imgIndex = (i - 1) % LOCAL_AMBULANCE_IMAGES.length;
  
  const firstNameEn = FIRST_NAMES_EN[(i - 1) % FIRST_NAMES_EN.length];
  const lastNameEn = LAST_NAMES_EN[(i - 1) % LAST_NAMES_EN.length];
  const firstNameHi = FIRST_NAMES_HI[(i - 1) % FIRST_NAMES_HI.length];
  const lastNameHi = LAST_NAMES_HI[(i - 1) % LAST_NAMES_HI.length];

  const isIcu = modelIndex === 2 || modelIndex === 4;
  const isAls = modelIndex === 0 || modelIndex === 3;

  const category = isIcu ? "ICU" : isAls ? "ALS" : "BLS";
  const categorySimpleEn = isIcu ? "Invasive ICU Ventilator Unit (Doctor Onboard)" : isAls ? "Advanced Cardiac ALS Unit (Oxygen + Nurse)" : "Basic Life Support (Oxygen & Stretcher)";
  const categorySimpleHi = isIcu ? "वेंटिलेटर एम्बुलेंस (गंभीर मरीज के लिए)" : isAls ? "इमरजेंसी एम्बुलेंस (ऑक्सीजन + नर्स)" : "साधारण एम्बुलेंस (ऑक्सीजन के साथ)";
  const basePrice = category === "ICU" ? 2499 : category === "ALS" ? 1199 : 499;
  const perKm = category === "ICU" ? 48 : category === "ALS" ? 32 : 18;

  AMBULANCE_FLEET_DATA.push({
    id: i,
    nameEn: `Sehaat Saathi App Emergency Force #${i < 10 ? '0' + i : i}`,
    nameHi: `सेहत साथी ऐप एम्बुलेंस #${i < 10 ? '0' + i : i}`,
    image: LOCAL_AMBULANCE_IMAGES[imgIndex],
    vehicleModel: VEHICLE_MODELS[modelIndex],
    plateNo: `BR-32-PA-10${i < 10 ? '0' + i : i}`,
    driverName: `${firstNameEn} ${lastNameEn}`,
    licenseNo: `DL-BR3220${15 + (i % 8)}00${2000 + i}`,
    driverExperienceEn: `${6 + (i % 12)} Yrs Verified Exp.`,
    driverExperienceHi: `${6 + (i % 12)} साल का अनुभव`,
    locationEn: LOCATIONS_EN[locIndex],
    locationHi: LOCATIONS_HI[locIndex],
    serviceCoverageEn: "Madhubani, Rajnagar, Bhagwanpur, Ranti, Rahika, Khajauli, Jaynagar, Pandaul, Sakri, Darbhanga, Patna, Delhi",
    serviceCoverageHi: "मधुबनी गाँव और शहर, राजनगर, खजौली, जयनगर, पंडौल, सकरी, दरभंगा, पटना, दिल्ली",
    contactNumbers: ["+91 6200087830", "+91 9934276622"],
    statusEn: i % 4 === 0 ? "ON EMERGENCY DUTY" : i % 3 === 0 ? "DISPATCH READY" : "AVAILABLE NOW",
    statusHi: i % 4 === 0 ? "इमरजेंसी ड्यूटी पर 🔴" : i % 3 === 0 ? "कॉल करते ही तैयार ⚡" : "अभी उपलब्ध है 🟢",
    rating: +(4.6 + (i % 5) * 0.1).toFixed(1),
    reviewsCount: 50 + (i * 4),
    category,
    categorySimpleEn,
    categorySimpleHi,
    basePrice,
    perKm,
    facilitiesEn: category === "ICU" ? [
      "Invasive Transport Ventilator",
      "Multi-Para Cardiac Monitor",
      "AED Defibrillator",
      "40L Oxygen Tank",
      "Syringe Infusion Pump",
      "Trained ICU Nurse Onboard",
      "Automatic Stretcher"
    ] : category === "ALS" ? [
      "Oxygen Cylinder 40L",
      "Cardiac Monitor & ECG",
      "AED Defibrillator",
      "Emergency Trauma Kit",
      "Paramedic Onboard",
      "Emergency Siren"
    ] : [
      "Oxygen Cylinder 10L",
      "Foldable Stretcher",
      "First Aid Kit",
      "Wheelchair",
      "GPS Navigation"
    ],
    facilitiesHi: category === "ICU" ? [
      "सांस की मशीन (वेंटिलेटर) 🫁",
      "दिल की धड़कन की मशीन (ECG) 🩺",
      "इमरजेंसी शॉक मशीन (AED) ⚡",
      "बड़ा ऑक्सीजन सिलेंडर 🌬️",
      "आईसीयू डॉक्टर और नर्स 👨‍⚕️",
      "आरामदायक स्ट्रेचर 🛏️"
    ] : category === "ALS" ? [
      "बड़ा ऑक्सीजन सिलेंडर 🌬️",
      "हार्ट मॉनिटर 🩺",
      "इमरजेंसी शॉक मशीन ⚡",
      "फर्स्ट एड किट 🩹",
      "अनुभवी मेडिकल स्टाफ 👨‍⚕️"
    ] : [
      "ऑक्सीजन सिलेंडर 🌬️",
      "स्ट्रेचर और व्हीलचेयर 🛏️",
      "फर्स्ट एड किट 🩹",
      "इमरजेंसी साइरन 🚨"
    ]
  });
}

const AMBULANCE_TYPES = [
  {
    id: "bls",
    code: "BLS",
    titleEn: "1. Basic Life Support (BLS)",
    titleHi: "1. साधारण एम्बुलेंस (ऑक्सीजन और स्ट्रेचर)",
    taglineEn: "For general non-critical patients & OPD transfers",
    taglineHi: "सामान्य मरीजों और हल्का बीमार होने पर अस्पताल जाने के लिए",
    basePrice: 499,
    perKm: 18,
    etaEn: "4-7 Mins Arrival",
    etaHi: "4-7 मिनट में पहुँचेगी",
    suitableForEn: "OPD transfers, fracture without shock, elderly checkups, post-discharge travel",
    suitableForHi: "ओपीडी चेकअप, हल्का फ्रैक्चर, बुजुर्गों का रूटीन ट्रांसफर"
  },
  {
    id: "als",
    code: "ALS",
    titleEn: "2. Advanced Life Support (ALS Cardiac)",
    titleHi: "2. इमरजेंसी एम्बुलेंस (ऑक्सीजन + नर्स + हार्ट मशीन)",
    taglineEn: "For Cardiac emergency, chest pain, trauma & stroke",
    taglineHi: "हार्ट अटैक, एक्सीडेंट और इमरजेंसी स्थिति के लिए स्पेशल गाड़ियां",
    basePrice: 1199,
    perKm: 32,
    etaEn: "3-5 Mins Arrival",
    etaHi: "3-5 मिनट में पहुँचेगी",
    suitableForEn: "Cardiac arrest, heart attack, head injury, major road accident, stroke",
    suitableForHi: "हार्ट अटैक, सीने में तेज दर्द, गंभीर एक्सीडेंट, पैरालिसिस / स्ट्रोक"
  },
  {
    id: "icu",
    code: "ICU",
    titleEn: "3. ICU Ventilator Ambulance",
    titleHi: "3. वेंटिलेटर एम्बुलेंस (सांस की मशीन + आईसीयू डॉक्टर)",
    taglineEn: "Mobile ICU for critical patients requiring ventilator support",
    taglineHi: "बहुत गंभीर मरीज जिन्हें सांस लेने की मशीन (Ventilator) की जरूरत है",
    basePrice: 2499,
    perKm: 48,
    etaEn: "5-8 Mins Arrival",
    etaHi: "5-8 मिनट में पहुँचेगी",
    suitableForEn: "Comatose patients, acute respiratory distress (ARDS), organ failure, ICU to ICU transfer",
    suitableForHi: "कोमा, सांस न ले पाना, वेंटिलेटर सपोर्ट, आईसीयू से दूसरे बड़े अस्पताल में शिफ्ट"
  },
  {
    id: "nicu",
    code: "NICU",
    titleEn: "4. Neonatal & Pediatric (NICU)",
    titleHi: "4. छोटे बच्चों और नवजात शिशु की एम्बुलेंस (NICU)",
    taglineEn: "Specialized incubator transport for newborns & children",
    taglineHi: "छोटे बच्चों और जन्मजात नवजात शिशुओं के लिए स्पेशल एम्बुलेंस",
    basePrice: 1899,
    perKm: 38,
    etaEn: "6-9 Mins Arrival",
    etaHi: "6-9 मिनट में पहुँचेगी",
    suitableForEn: "Premature newborn transfer, pediatric respiratory issues, jaundice/phototherapy in transit",
    suitableForHi: "कम वजन वाले नवजात शिशु, बच्चों की इमरजेंसी सांस की समस्या"
  },
  {
    id: "air",
    code: "AIR",
    titleEn: "5. Air Ambulance Helicopter Service",
    titleHi: "5. हेलिकॉप्टर एम्बुलेंस सेवा (Air Ambulance)",
    taglineEn: "Inter-City Emergency Airborne Transfer to Patna/Delhi AIIMS",
    taglineHi: "पटना, दिल्ली एम्स (AIIMS) के लिए हवाई इमरजेंसी ट्रांसफर",
    basePrice: 85000,
    perKm: 450,
    etaEn: "30-45 Mins Take-off",
    etaHi: "30-45 मिनट में टेक-ऑफ",
    suitableForEn: "Critical organ transplant transport, ultra-critical express transport to Delhi/Mumbai",
    suitableForHi: "पटना व दिल्ली एम्स के लिए तुरंत एयरलिफ्ट, अति गंभीर केस"
  }
];

const EMERGENCY_TRIAGES = [
  {
    id: "cardiac",
    titleEn: "Cardiac / Chest Pain",
    titleHi: "हार्ट अटैक / सीने में दर्द",
    priorityEn: "CRITICAL 🚨",
    priorityHi: "गंभीर इमरजेंसी 🚨",
    recommendedFleetType: "als",
    descEn: "Severe chest tightness, sweating, breathlessness",
    descHi: "सीने में भारी दर्द, पसीना आना, घबराहट होना"
  },
  {
    id: "accident",
    titleEn: "Accident & Trauma",
    titleHi: "एक्सीडेंट / चोट",
    priorityEn: "HIGH ⚠️",
    priorityHi: "इमरजेंसी ⚠️",
    recommendedFleetType: "als",
    descEn: "Road accident, severe bleeding, fracture",
    descHi: "सड़क दुर्घटना, खून बहना, हड्डी टूटना"
  },
  {
    id: "ventilator",
    titleEn: "ICU Ventilator Patient",
    titleHi: "वेंटीलेटर / आईसीयू मरीज",
    priorityEn: "CRITICAL 🏥",
    priorityHi: "गंभीर आईसीयू 🏥",
    recommendedFleetType: "icu",
    descEn: "Patient requires active ventilator support",
    descHi: "मरीज को सांस की मशीन पर अस्पताल ले जाना है"
  },
  {
    id: "maternity",
    titleEn: "Pregnancy / Labor Emergency",
    titleHi: "प्रसव / गर्भवती महिला",
    priorityEn: "HIGH 👶",
    priorityHi: "इमरजेंसी 👶",
    recommendedFleetType: "bls",
    descEn: "Active labor pains, delivery transfer",
    descHi: "डिलीवरी का समय, गर्भवती महिला को अस्पताल ले जाना"
  },
  {
    id: "general",
    titleEn: "General Hospital Transfer",
    titleHi: "सामान्य मरीज ट्रांसफर",
    priorityEn: "STANDARD 🚑",
    priorityHi: "सामान्य 🚑",
    recommendedFleetType: "bls",
    descEn: "Routine OPD checkup, post-op discharge",
    descHi: "रूटीन चेकअप, डॉक्टर को दिखाना, छुट्टी के बाद घर आना"
  }
];

const HOSPITALS_LIST = [
  {
    id: "medanta-madhubani",
    name: "Medanta Hospital",
    location: "Sankar Chowk, Madhubani",
    district: "Madhubani",
    state: "Bihar",
    icuBeds: 19,
    emergencyBeds: 15,
    liveStatusEn: "🟢 Beds Available",
    liveStatusHi: "🟢 बेड उपलब्ध हैं"
  },
  {
    id: "abhi-hospital-madhubani",
    name: "Abhi Hospital",
    location: "Bypass Road, Madhubani",
    district: "Madhubani",
    state: "Bihar",
    icuBeds: 25,
    emergencyBeds: 12,
    liveStatusEn: "🟢 Beds Available",
    liveStatusHi: "🟢 बेड उपलब्ध हैं"
  },
  {
    id: "dmch-darbhanga",
    name: "DMCH Medical College",
    location: "Darbhanga",
    district: "Darbhanga",
    state: "Bihar",
    icuBeds: 42,
    emergencyBeds: 30,
    liveStatusEn: "🟢 Beds Available",
    liveStatusHi: "🟢 बेड उपलब्ध हैं"
  },
  {
    id: "pmch-patna",
    name: "PMCH Patna Medical College",
    location: "Patna",
    district: "Patna",
    state: "Bihar",
    icuBeds: 85,
    emergencyBeds: 50,
    liveStatusEn: "🟢 Green Corridor Active",
    liveStatusHi: "🟢 ग्रीन कॉरिडोर चालू"
  },
  {
    id: "aiims-delhi",
    name: "AIIMS New Delhi Emergency",
    location: "Ansari Nagar, New Delhi",
    district: "South Delhi",
    state: "Delhi",
    icuBeds: 120,
    emergencyBeds: 80,
    liveStatusEn: "🟢 Express Corridor",
    liveStatusHi: "🟢 डायरेक्ट ट्रांसफर"
  },
  {
    id: "custom-hospital",
    name: "Custom Address / Other Hospital",
    location: "User Specified Hospital Location",
    district: "Any",
    state: "India",
    icuBeds: 0,
    emergencyBeds: 0,
    liveStatusEn: "ℹ️ Manual Entry",
    liveStatusHi: "ℹ️ मैनुअल एंट्री"
  }
];

const COVERED_AREAS = [
  "Madhubani City",
  "Sankar Chowk",
  "Station Road",
  "Bypass Road",
  "Rajnagar",
  "Bhagwanpur",
  "Ranti",
  "Rahika",
  "Khajauli",
  "Jaynagar",
  "Pandaul",
  "Sakri",
  "Benipatti",
  "Jhanjharpur",
  "Phulparas",
  "Kaluahi",
  "Laukahi",
  "Darbhanga (DMCH)",
  "Patna (PMCH/AIIMS)",
  "Delhi (AIIMS)"
];

const SERVICE_CORRIDOR_STEPS = [
  {
    step: 1,
    titleEn: "Step 1: Local Village & Town Network",
    titleHi: "स्टेप 1 (लोकल गाँव व शहर)",
    coverageEn: "Madhubani Sadar, Rajnagar, Bhagwanpur, Ranti, Rahika, Khajauli, Jaynagar, Pandaul, Sakri, Benipatti, Jhanjharpur, Phulparas, Kaluahi, Laukahi",
    coverageHi: "मधुबनी, राजनगर, खजौली, जयनगर, बेनीपट्टी व 21 ब्लॉक",
    responseEta: "10-15 Minutes Doorstep Arrival"
  },
  {
    step: 2,
    titleEn: "Step 2: Regional Medical Hub",
    titleHi: "स्टेप 2 (रीजनल हब)",
    coverageEn: "Darbhanga (DMCH & all private super-specialty hospitals)",
    coverageHi: "दरभंगा (DMCH व सभी अस्पताल)",
    responseEta: "Direct Green Corridor"
  },
  {
    step: 3,
    titleEn: "Step 3: State Capital Emergency Hub",
    titleHi: "स्टेप 3 (स्टेट कैपिटल)",
    coverageEn: "Patna (PMCH / AIIMS Patna / IGIMS / Paras / Medanta)",
    coverageHi: "पटना (PMCH / AIIMS / IGIMS)",
    responseEta: "Non-stop Highway Corridor"
  },
  {
    step: 4,
    titleEn: "Step 4: National Express Corridor",
    titleHi: "स्टेप 4 (नेशनल एक्सप्रेस)",
    coverageEn: "New Delhi (AIIMS Delhi, Safdarjung, Apollo, Medanta Gurugram)",
    coverageHi: "नई दिल्ली (AIIMS - 24/7 आईसीयू)",
    responseEta: "Continuous Advanced ICU Life-Support Transit"
  }
];

const WHY_CHOOSE_US_COMPARISON = [
  {
    id: 1,
    titleEn: "1. Life-Saving In-Built Medical Equipment",
    titleHi: "1. जीवन रक्षक मेडिकल उपकरण (Life-Saving Equipment)",
    badgeEn: "100% Life Support",
    badgeHi: "100% लाइफ-सपोर्ट",
    icon: "🩺",
    sehaatSaathiAdvantageEn: "In-built high-flow oxygen cylinder, multi-para ECG monitor, portable ventilator, automatic loading stretcher, AED defibrillator, and sterile trauma kit.",
    sehaatSaathiAdvantageHi: "इन-बिल्ट ऑक्सीजन सिलेंडर, वेंटिलेटर, स्ट्रेचर, सीपीआर बीपी मॉनिटर व प्राथमिक चिकित्सा किट।",
    localCarDisadvantageEn: "Zero oxygen or medical equipment. Patient condition deteriorates during delays with no respiratory emergency support.",
    localCarDisadvantageHi: "कोई ऑक्सीजन या मेडिकल सपोर्ट नहीं — रास्ते में सांस रुकने या इमरजेंसी होने पर कोई सुरक्षा नहीं।"
  },
  {
    id: 2,
    titleEn: "2. Certified Paramedics & Medical Attendant Onboard",
    titleHi: "2. ट्रेंड पैरामेडिक्स व मेडिकल अटेंडेंट (Medical Staff)",
    badgeEn: "Trained Medical Staff",
    badgeHi: "ट्रेंड मेडिकल स्टाफ",
    icon: "👩‍⚕️",
    sehaatSaathiAdvantageEn: "Trained emergency nurse/paramedic actively monitors pulse, oxygen saturation (SpO2), BP, and vitals every minute during transit.",
    sehaatSaathiAdvantageHi: "रास्ते में ट्रेंड नर्स/पैरामेडिक्स मरीज की धड़कन, बीपी और ऑक्सीजन लेवल को हर पल संभालते हैं।",
    localCarDisadvantageEn: "Only a regular driver. Nobody understands medical vitals or can administer first-aid CPR if patient collapses.",
    localCarDisadvantageHi: "केवल ड्राइवर होता है — रास्ते में मरीज की मेडिकल स्थिति बिगड़ने पर कोई संभालने वाला नहीं।"
  },
  {
    id: 3,
    titleEn: "3. Siren & Traffic Clearance Priority",
    titleHi: "3. सायरन व ट्रैफिक में पहला रास्ता (Traffic Clearance)",
    badgeEn: "Traffic Priority",
    badgeHi: "ट्रैफिक में पहली प्राथमिकता",
    icon: "🚨",
    sehaatSaathiAdvantageEn: "Emergency LED flasher and siren ensure police and motorists clear traffic immediately. Patient reaches ICU without red-light delays.",
    sehaatSaathiAdvantageHi: "लाल बत्ती और सायरन सुनते ही पुलिस व स्थानीय जनता तुरंत रास्ता छोड़ देती है — मरीज बिना समय गंवाए पहुँचता है।",
    localCarDisadvantageEn: "Stuck in regular traffic jams and toll booths, wasting critical golden hour time.",
    localCarDisadvantageHi: "सामान्य ट्रैफिक जाम में फंस जाते हैं — जिससे 1-2 घंटे की बहुमूल्य जीवन रक्षक देरी हो जाती है।"
  },
  {
    id: 4,
    titleEn: "4. Full Flat Hydraulic Stretcher Comfort",
    titleHi: "4. 100% आराम व समतल लेटने की सुविधा (Full Stretcher)",
    badgeEn: "100% Stretcher Comfort",
    badgeHi: "100% स्ट्रेचर आराम",
    icon: "🛌",
    sehaatSaathiAdvantageEn: "Hydraulic shock-absorbing stretcher keeps spinal trauma and cardiac patients lying flat and vibration-free.",
    sehaatSaathiAdvantageHi: "मरीज हाइड्रोलिक स्ट्रेचर पर आराम से लेटकर बिना किसी झटके के अस्पताल पहुंचता है।",
    localCarDisadvantageEn: "Cramped backseat sitting causes immense spinal pain, breathing stress, and posture complications.",
    localCarDisadvantageHi: "संकरी सीट पर बैठने या झटके से मरीज का दर्द व हालत और ज्यादा गंभीर हो जाती है।"
  },
  {
    id: 5,
    titleEn: "5. Transparent Fixed Fare Guarantee (Zero Surge)",
    titleHi: "5. निश्चित पारदर्शी किराया — कोई हिडन चार्ज नहीं (Fixed Fare Guarantee)",
    badgeEn: "Zero Hidden Charges",
    badgeHi: "0% हिडन चार्ज",
    icon: "🏷️",
    sehaatSaathiAdvantageEn: "100% standardized transparent tariff for Darbhanga (DMCH) and Patna (PMCH/AIIMS). Zero extortion during emergency distress.",
    sehaatSaathiAdvantageHi: "100% फिक्स्ड सरकारी रेट कार्ड — दरभंगा व पटना के लिए पहले से निश्चित पारदर्शी किराया।",
    localCarDisadvantageEn: "Private cabs exploit emergency vulnerability and demand ₹5,000 to ₹10,000 arbitrary surge charges.",
    localCarDisadvantageHi: "इमरजेंसी लाचारी का फायदा उठाकर ₹5,000 से ₹10,000 तक मनमाना किराया वसूलते हैं।"
  }
];

const EMERGENCY_HELPLINES = {
  founderDirect: {
    titleEn: "Founder Direct Emergency Line",
    titleHi: "संस्थापक हॉटलाइन",
    person: "Abhishek Kumar (Founder & CEO)",
    phone: "+91 6200087830",
    telLink: "tel:+916200087830",
    whatsappLink: "https://api.whatsapp.com/send?phone=916200087830&text=Hello%20Sehaat%20Saathi%2C%20I%20need%20Emergency%20Ambulance%20Booking%20Support!"
  },
  supportHelpline: {
    titleEn: "24/7 Rapid Ambulance Support",
    titleHi: "इमरजेंसी सपोर्ट",
    phone: "+91 9934276622",
    telLink: "tel:+919934276622",
    whatsappLink: "https://api.whatsapp.com/send?phone=919934276622&text=Hello%20Sehaat%20Saathi%2C%20I%20need%20Emergency%20Ambulance%20Booking%20Support!"
  },
  careDesk: {
    titleEn: "24/7 Care Desk",
    titleHi: "24/7 केयर डेस्क",
    phone: "+91 7667352632",
    telLink: "tel:+917667352632",
    whatsappLink: "https://api.whatsapp.com/send?phone=917667352632&text=Hello%20Sehaat%20Saathi%2C%20I%20need%20Emergency%20Ambulance%20Booking%20Support!"
  },
  seniorCoordinator: {
    titleEn: "Senior Transit Coordinator",
    titleHi: "वरिष्ठ कॉर्डिनेटर",
    phone: "+91 7827180077",
    telLink: "tel:+917827180077",
    whatsappLink: "https://api.whatsapp.com/send?phone=917827180077&text=Hello%20Sehaat%20Saathi%2C%20I%20need%20Emergency%20Ambulance%20Booking%20Support!"
  },
  nationalEmergencySOS: "108"
};

const SMART_HUB_CARD_INTEGRATION = {
  route: "/ambulance-booking",
  aliasRoutes: ["/ambulance"],
  featureTitle: "Sehaat Saathi Ambulance Booking Services",
  smartHubSection: "SMART HUB Portal",
  tag: "24/7 Emergency 🚑",
  color: "red",
  isOutstanding: true,
  shortDescription: "Instant 2-Minute Emergency Ambulance Dispatch. Book BLS, ALS Cardiac, Portable ICU Ventilator, & Neonatal Ambulances with live GPS tracking and emergency hospital bed sync.",
  interactiveSimulation: {
    samplePatientQuery: "Need an Urgent ICU Ventilator Ambulance in Madhubani for cardiac emergency.",
    sampleAIResponse: "Dispatched ALS Ambulance (BR-32-PA-108). Driver Ramesh (4 mins away). Live GPS tracking & hospital ICU bed pre-booked."
  }
};

const COMPLETE_DATA = {
  metadata: {
    appName: "Sehaat Saathi App",
    appNameHindi: "सेहत साथी ऐप",
    serviceName: "Emergency Ambulance Booking Services",
    serviceNameHindi: "इमरजेंसी एम्बुलेंस बुकिंग सर्विसेज",
    founder: "Abhishek Kumar",
    founderTitle: "AI/ML Engineer, Multiple Startup Founder & Entrepreneur",
    founderPortfolio: "https://abhi-yadav.vercel.app/",
    officialWebsite: "https://sehaatsaathi.com",
    serviceUrl: "https://sehaatsaathi.com/ambulance-booking",
    headquarters: "Bara Bazar, Madhubani, Bihar 847211, India",
    operationalStatus: "Active 24/7/365",
    totalFleetCount: AMBULANCE_FLEET_DATA.length,
    responseWindow: "10-15 Minutes Doorstep Arrival",
    lastUpdated: "October 2026",
    version: "2.4.0"
  },
  smartHubCard: SMART_HUB_CARD_INTEGRATION,
  emergencyHelplines: EMERGENCY_HELPLINES,
  serviceCorridorSteps: SERVICE_CORRIDOR_STEPS,
  ambulanceCategories: AMBULANCE_TYPES,
  emergencyTriages: EMERGENCY_TRIAGES,
  hospitalIcuSync: HOSPITALS_LIST,
  coveredAreas: COVERED_AREAS,
  whyChooseUsComparison: WHY_CHOOSE_US_COMPARISON,
  fleetDirectory: AMBULANCE_FLEET_DATA
};

// Write files
const exportPathPublic = path.join(__dirname, 'frontend', 'public', 'data', 'sehaat_saathi_ambulance_booking_data.json');
const exportPathAssets = path.join(__dirname, 'frontend', 'src', 'assets', 'sehaat_saathi_ambulance_booking_data.json');
const exportPathRoot = path.join(__dirname, 'sehaat_saathi_ambulance_booking_data.json');

// Ensure directories exist
fs.mkdirSync(path.dirname(exportPathPublic), { recursive: true });
fs.mkdirSync(path.dirname(exportPathAssets), { recursive: true });

const jsonContent = JSON.stringify(COMPLETE_DATA, null, 2);

fs.writeFileSync(exportPathPublic, jsonContent, 'utf-8');
fs.writeFileSync(exportPathAssets, jsonContent, 'utf-8');
fs.writeFileSync(exportPathRoot, jsonContent, 'utf-8');

console.log(`✅ Successfully generated complete Ambulance Booking data JSON!`);
console.log(`Total Vehicles: ${AMBULANCE_FLEET_DATA.length}`);
console.log(`Saved to:\n 1. ${exportPathPublic}\n 2. ${exportPathAssets}\n 3. ${exportPathRoot}`);
