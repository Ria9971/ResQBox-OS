import {
  MedicalSupply,
  OfflineResource,
  QuizQuestion,
  ShelterZone,
} from "@/lib/types";

export const OFFLINE_RESOURCES: OfflineResource[] = [
  // EMERGENCY
  {
    id: "emg-flood-sop",
    title: "Flash Flood Rapid Evacuation & Safe-Zone Protocol",
    category: "emergency",
    subcategory: "Flood Response",
    summary:
      "Step-by-step SOP for citizens and ward volunteers when water levels rise above danger mark.",
    content: [
      "Disconnect main electrical breakers and gas valves immediately before water enters ground-floor rooms.",
      "Move vulnerable elders, infants, and emergency go-bags to elevated concrete floors or designated Sector Relief Shelters.",
      "Never walk or drive through moving floodwater deeper than 15 cm (6 inches); hidden manholes and live downed lines pose lethal risks.",
      "Tune local device Wi-Fi to ResQBox-Emergency-5G (192.168.4.1) for shelter occupancy updates and SOS dispatch.",
    ],
    checklist: [
      "Shut off mains power & LPG regulator",
      "Pack 3L potable water per person + waterproof ID pouch",
      "Log headcount on ResQBox SOS Shelter Board",
      "Keep whistle & solar torch accessible",
    ],
    fileSize: "4.2 MB",
    readTime: "4 min read",
    priority: "critical",
    offlinePack: "NDMA-Flood-Pack-v3.zim",
    updatedAt: "Local Mirror · Verified",
    views: 412,
  },
  {
    id: "emg-quake-sop",
    title: "Earthquake Survival: Drop, Cover, Hold & Aftershock Triage",
    category: "emergency",
    subcategory: "Seismic Safety",
    summary:
      "Immediate structural survival steps during seismic tremors and post-quake gas/building inspection.",
    content: [
      "DROP onto hands and knees immediately before shaking knocks you down; COVER head and neck beneath a sturdy table or interior load-bearing wall.",
      "HOLD ON until all shaking stops for at least 60 seconds. Do NOT use elevators or run into exterior stairwells mid-tremor.",
      "After shaking subsides, inspect for gas odor (hissing sound), structural cracks wider than 5 mm, and arcing wires before re-entering.",
      "Conserve mobile battery by switching to Airplane Mode + Wi-Fi only to stay connected to the Raspberry Pi local intranet.",
    ],
    checklist: [
      "Stay clear of glass windows & heavy bookshelves",
      "Wear sturdy shoes after tremor to avoid broken glass injuries",
      "Check neighbors needing mobility assistance",
    ],
    fileSize: "3.1 MB",
    readTime: "3 min read",
    priority: "critical",
    offlinePack: "Seismic-SOP-Pack-v2.zim",
    updatedAt: "Local Mirror · Verified",
    views: 289,
  },
  {
    id: "emg-cyclone-prep",
    title: "Cyclone & High-Wind Shelter Fortification Manual",
    category: "emergency",
    subcategory: "Cyclone & Storm",
    summary:
      "Pre-landfall window bracing, storm-surge timing, and eye-of-the-storm safety warnings.",
    content: [
      "Do NOT go outside during the sudden calm of the cyclone eye; destructive reverse-direction winds return within 15–45 minutes.",
      "Secure loose tin sheets, water tanks, and rooftop solar panels with heavy nylon lashing prior to wind speeds exceeding 60 km/h.",
      "Store drinking water in sanitized covered drums and keep oral rehydration packets sealed in zip-lock pouches.",
    ],
    checklist: [
      "Board vulnerable glass panes",
      "Charge power banks & Pi UPS cells to 100%",
      "Confirm nearest concrete cyclone shelter route",
    ],
    fileSize: "5.8 MB",
    readTime: "5 min read",
    priority: "high",
    offlinePack: "Coastal-Cyclone-v4.zim",
    updatedAt: "Local Mirror · Verified",
    views: 196,
  },

  // HEALTHCARE
  {
    id: "med-bleeding-cpr",
    title: "Trauma First Aid: Severe Bleeding Control & Adult CPR",
    category: "healthcare",
    subcategory: "Emergency Trauma",
    summary:
      "WHO-aligned offline field guide for hemorrhagic control, tourniquet placement, and 30:2 CPR compressions.",
    content: [
      "Apply firm, continuous direct pressure over the bleeding wound using sterile gauze or clean folded cloth for at least 10 minutes without lifting.",
      "If arterial limb bleeding does not stop with direct pressure, apply a wide tourniquet 5–7 cm above the wound (never over a joint) and record application time on the patient's skin.",
      "For unresponsive non-breathing adults: place hands center of chest, push hard and fast 5–6 cm deep at 100–120 compressions/min (30 compressions : 2 rescue breaths).",
    ],
    checklist: [
      "Ensure scene safety & wear nitrile gloves if available",
      "Note exact tourniquet timestamp",
      "Submit Medical SOS ticket for paramedic dispatch",
    ],
    fileSize: "7.4 MB",
    readTime: "6 min read",
    priority: "critical",
    offlinePack: "WHO-FieldMed-Core.zim",
    updatedAt: "Local Mirror · Verified",
    views: 534,
  },
  {
    id: "med-waterborne",
    title: "Waterborne Disease Prevention, Boiling & ORS Formulation",
    category: "healthcare",
    subcategory: "Public Health",
    summary:
      "Field water purification ratios, cholera/diarrhea rehydration protocol, and fever red flags.",
    content: [
      "Filter turbid floodwater through clean layered cotton cloth first, then bring to a rolling boil for at least 1 full minute (3 minutes above 2,000 m elevation).",
      "Emergency Homemade ORS when packets are out: Mix 1 liter safe boiled-and-cooled water + 6 level teaspoons sugar + 1/2 level teaspoon salt. Stir until completely dissolved.",
      "Seek urgent medical camp triage if patient shows sunken eyes, inability to drink, persistent vomiting, or blood in stool.",
    ],
    checklist: [
      "Discard homemade ORS after 24 hours",
      "Separate drinking vessels from flood-contaminated utensils",
      "Chlorinate community tanks with 2 drops unscented bleach per liter (wait 30 min)",
    ],
    fileSize: "2.9 MB",
    readTime: "4 min read",
    priority: "high",
    offlinePack: "Sanitation-ORS-Guide.zim",
    updatedAt: "Local Mirror · Verified",
    views: 378,
  },
  {
    id: "med-snakebite",
    title: "Snakebite & Envenomation Emergency Immobilization",
    category: "healthcare",
    subcategory: "Field Toxicology",
    summary:
      "Evidence-based immobilization rules during flood displacement when snake encounters spike.",
    content: [
      "Keep the patient calm and completely still; physical movement accelerates venom spread through the lymphatic system.",
      "Immobilize the bitten limb with a padded splint below heart level. Remove rings, watches, and tight clothing before swelling starts.",
      "NEVER cut the wound, suck out venom, apply ice, or tie a tight arterial tourniquet — these cause severe tissue necrosis.",
    ],
    checklist: [
      "Photograph snake from safe distance ONLY if safe (never chase)",
      "Transport immediately to Sector Medical Tent with anti-venom stock",
    ],
    fileSize: "3.6 MB",
    readTime: "3 min read",
    priority: "high",
    offlinePack: "WHO-FieldMed-Core.zim",
    updatedAt: "Local Mirror · Verified",
    views: 245,
  },

  // AGRICULTURE
  {
    id: "agr-flood-soil",
    title: "Post-Flood Soil Reclamation & Salt-Silt Crop Recovery",
    category: "agriculture",
    subcategory: "Crop Rescue",
    summary:
      "Actionable agronomic steps to drain waterlogged paddy fields, restore soil aeration, and prevent root rot.",
    content: [
      "Open perimeter drainage bunds within 48 hours of flood recession to prevent prolonged anaerobic root suffocation.",
      "Apply gypsum (250 kg/acre) on silt-crusted or coastal saline plots once standing water clears to displace sodium ions and rebuild soil crumb structure.",
      "For partially submerged rice paddies, spray 2% Urea + 1% KCl foliar nutrient boost after leaves are washed clean of mud.",
    ],
    checklist: [
      "Clear drainage channels first",
      "Inspect seed stocks for fungal moisture spoilage",
      "Switch delayed plots to short-duration 90-day pulse varieties",
    ],
    fileSize: "6.1 MB",
    readTime: "5 min read",
    priority: "high",
    offlinePack: "KVK-AgriOffline-2026.zim",
    updatedAt: "Local Mirror · Verified",
    views: 214,
  },
  {
    id: "agr-pest-blight",
    title: "Rapid Field ID: Bacterial Leaf Blight & Stem Borer Control",
    category: "agriculture",
    subcategory: "Pest Advisory",
    summary:
      "Low-input organic & integrated pest management (IPM) recipes for post-storm humidity outbreaks.",
    content: [
      "High post-cyclone humidity triggers Bacterial Leaf Blight (yellow wavy leaf margins). Immediately drain excess standing water and pause nitrogen top-dressing.",
      "Prepare Neem Seed Kernel Extract (NSKE 5%) locally: soak 5 kg crushed neem kernels in 10L water overnight, strain through cloth, and dilute to 100L for spraying.",
      "Use pheromone traps (5 per acre) to monitor yellow stem borer moth surges before spraying.",
    ],
    checklist: [
      "Inspect lower leaf undersides at dawn",
      "Isolate infected nursery seedlings",
      "Coordinate shared sprayers via Sector 3 Agro Hub",
    ],
    fileSize: "8.3 MB",
    readTime: "6 min read",
    priority: "standard",
    offlinePack: "KVK-AgriOffline-2026.zim",
    updatedAt: "Local Mirror · Verified",
    views: 163,
  },
  {
    id: "agr-livestock",
    title: "Emergency Livestock Shelter, Fodder & Foot-Rot Prevention",
    category: "agriculture",
    subcategory: "Animal Husbandry",
    summary:
      "Protecting cattle, goats, and poultry during prolonged outages and wet-floor contamination.",
    content: [
      "Relocate livestock to dry raised bedding (straw, dry husk, or wooden pallets) to prevent hoof rot and mastitis.",
      "Ensure clean drinking water (at least 40–50L/day for dairy cattle); never allow animals to drink stagnant floodwater contaminated with fuel or sewage.",
      "Enrich dry straw fodder with 1% urea-molasses mineral blocks when green forage supply chains are disrupted.",
    ],
    checklist: [
      "Wash hooves with mild potassium permanganate solution",
      "Log veterinary supply needs on ResQBox dashboard",
    ],
    fileSize: "4.5 MB",
    readTime: "4 min read",
    priority: "standard",
    offlinePack: "Livestock-Care-v2.zim",
    updatedAt: "Local Mirror · Verified",
    views: 149,
  },

  // EDUCATION
  {
    id: "edu-physics-circuits",
    title: "Class 10–12 STEM: DC Circuits, Solar Microgrids & Ohm's Law",
    category: "education",
    subcategory: "Physics & Energy",
    summary:
      "Interactive offline textbook module explaining voltage, current, battery sizing, and emergency solar setups.",
    content: [
      "Ohm's Law relates voltage (V), current (I), and resistance (R): V = I × R. In a 12V DC solar microgrid powering a 24W Raspberry Pi + router load, current draw is I = P / V = 24W / 12V = 2A.",
      "Series vs. Parallel Cells: Connecting two 12V 50Ah batteries in parallel maintains 12V while doubling capacity to 100Ah (1,200 Wh usable energy).",
      "Practical Disaster Application: A 100W solar panel producing ~450 Wh/day can continuously power a Raspberry Pi 5 offline intranet node (12W avg) for 24+ hours.",
    ],
    checklist: [
      "Complete 3-question offline mastery quiz below",
      "Download full NCERT/Kiwix Physics PDF bundle",
    ],
    fileSize: "14.2 MB",
    readTime: "8 min read",
    priority: "standard",
    offlinePack: "Kiwix-STEM-NCERT.zim",
    updatedAt: "Local Mirror · Verified",
    views: 318,
  },
  {
    id: "edu-mesh-networking",
    title: "Computer Networks: How Offline Intranet & Captive DNS Work",
    category: "education",
    subcategory: "Computer Science",
    summary:
      "Technical architecture guide explaining Raspberry Pi AP mode (hostapd), dnsmasq captive portal, and local Edge caching.",
    content: [
      "hostapd configures the Raspberry Pi Wi-Fi interface (wlan0) into an IEEE 802.11ac Access Point broadcasting the local SSID without upstream ISP routing.",
      "dnsmasq acts as both local DHCP server (assigning 192.168.4.x IPs) and wildcard DNS responder, redirecting captive portal probes directly to 192.168.4.1.",
      "Next.js + SQLite/JSON runs locally on port 80/3000 via Nginx reverse proxy, serving pre-indexed Kiwix ZIM archives, medical manuals, and live SOS queues in <15ms LAN latency.",
    ],
    checklist: [
      "Review system architecture diagram in Pi Node Telemetry",
      "Test offline search & SOS persistence",
    ],
    fileSize: "9.8 MB",
    readTime: "7 min read",
    priority: "high",
    offlinePack: "CSE-ResQBox-Docs.zim",
    updatedAt: "Local Mirror · Verified",
    views: 405,
  },
  {
    id: "edu-disaster-literacy",
    title: "Community Disaster Literacy & Youth Volunteer Readiness",
    category: "education",
    subcategory: "Civic Training",
    summary:
      "Illustrated school & college training module on emergency triage, map reading, and radio/Wi-Fi relay discipline.",
    content: [
      "Every neighborhood student volunteer team should maintain a 3-role split: Triage Recorder, Supply Runner, and Local Node Operator.",
      "Learn standard phonetic alphabet & concise SOS reporting: Who, Where (Sector + landmark), Headcount, Immediate Hazard.",
      "Practice zero-internet communication drills using local intranet boards and battery-saving low-brightness modes.",
    ],
    checklist: [
      "Memorize local shelter grid coordinates",
      "Take the Community Readiness Quiz",
    ],
    fileSize: "11.0 MB",
    readTime: "5 min read",
    priority: "standard",
    offlinePack: "Civic-Prep-Academy.zim",
    updatedAt: "Local Mirror · Verified",
    views: 267,
  },
];

export const INITIAL_SHELTERS: ShelterZone[] = [
  {
    id: "sh-1",
    name: "Govt. Engineering College Hall A",
    sector: "Sector 1 (North Ridge)",
    capacity: 250,
    occupied: 174,
    powerBackup: "15 kVA Solar + Diesel",
    waterStatus: "Sufficient",
    medicalUnit: true,
  },
  {
    id: "sh-2",
    name: "Central Community Auditorium",
    sector: "Sector 2 (Market Square)",
    capacity: 180,
    occupied: 162,
    powerBackup: "8 kW LiFePO4 Bank",
    waterStatus: "Low",
    medicalUnit: true,
  },
  {
    id: "sh-3",
    name: "Krishi Vigyan Kendra Barn",
    sector: "Sector 3 (Agro Belt)",
    capacity: 140,
    occupied: 68,
    powerBackup: "5 kW Solar Microgrid",
    waterStatus: "Sufficient",
    medicalUnit: false,
  },
  {
    id: "sh-4",
    name: "High School Block C",
    sector: "Sector 4 (Riverbank)",
    capacity: 200,
    occupied: 189,
    powerBackup: "Portable Generator",
    waterStatus: "Critical",
    medicalUnit: true,
  },
];

export const INITIAL_MEDICAL_SUPPLIES: MedicalSupply[] = [
  {
    id: "med-1",
    name: "WHO Oral Rehydration Salts (ORS)",
    category: "Hydration",
    quantity: 640,
    unit: "packets",
    minThreshold: 200,
    coldChain: false,
  },
  {
    id: "med-2",
    name: "Sterile Compression Bandages",
    category: "Trauma",
    quantity: 185,
    unit: "rolls",
    minThreshold: 100,
    coldChain: false,
  },
  {
    id: "med-3",
    name: "Polyvalent Anti-Snake Venom",
    category: "Toxicology",
    quantity: 14,
    unit: "vials",
    minThreshold: 12,
    coldChain: true,
  },
  {
    id: "med-4",
    name: "Chlorine Water Purification Tablets",
    category: "Sanitation",
    quantity: 1450,
    unit: "tablets",
    minThreshold: 500,
    coldChain: false,
  },
  {
    id: "med-5",
    name: "Insulin & Tetanus Cold Pack",
    category: "Essential Rx",
    quantity: 32,
    unit: "vials",
    minThreshold: 25,
    coldChain: true,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-1",
    moduleId: "edu-physics-circuits",
    question:
      "A Raspberry Pi 5 offline server + Wi-Fi AP draws 18W from a 12V solar battery. What is the continuous current draw?",
    options: ["0.67 A", "1.50 A", "3.00 A", "12.0 A"],
    correctIndex: 1,
    explanation:
      "Using P = V × I, current I = P / V = 18W / 12V = 1.50 A.",
  },
  {
    id: "q-2",
    moduleId: "edu-mesh-networking",
    question:
      "Which service on the Raspberry Pi assigns local IP addresses and redirects captive-portal DNS queries offline?",
    options: ["systemd-timesyncd", "dnsmasq", "OpenSSH", "cron"],
    correctIndex: 1,
    explanation:
      "dnsmasq provides lightweight DHCP and wildcard DNS resolution so any URL or portal check resolves locally to 192.168.4.1.",
  },
  {
    id: "q-3",
    moduleId: "edu-disaster-literacy",
    question:
      "What is the safe minimum depth/rule for walking through fast-moving floodwater?",
    options: [
      "Up to knee height if wearing boots",
      "Never walk through moving water above 15 cm (6 in)",
      "Safe up to 1 meter if holding a rope",
      "Always safe during daytime",
    ],
    correctIndex: 1,
    explanation:
      "Just 15 cm of fast-moving water can sweep an adult off their feet and hide open drains or downed power lines.",
  },
  {
    id: "q-4",
    moduleId: "edu-physics-circuits",
    question:
      "Why are Kiwix .ZIM archives ideal for a Raspberry Pi Disaster Intranet?",
    options: [
      "They require live cloud API keys",
      "They compress full encyclopedias & textbooks for ultra-fast offline indexed search",
      "They only work over 5G cellular towers",
      "They delete old articles after 24 hours",
    ],
    correctIndex: 1,
    explanation:
      "ZIM files store highly compressed static web content with built-in full-text search indexes that run completely offline on low-power ARM boards.",
  },
];
