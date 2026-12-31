// Page titles and descriptions for search engines and link previews.
// Used by the React pages (src/components/SEO.tsx) and by the server-side
// renderer (api/render.js), so the same text is in the HTML Google first sees.
// Edit the text here, not in the page files.

export const SITE_URL = "https://www.technovizautomation.com";
export const SITE_NAME = "Technoviz Automation";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
/** Fixed IDs for the company and the website in structured data, so every page refers to the
 *  same company (the Organization block itself is in index.html, on every page) */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// The server-side renderer can be pointed at a local backend with the BLOG_API_URL variable
export const BLOG_API_URL =
  (typeof process !== "undefined" && process.env.BLOG_API_URL) ||
  "https://websitebackend.pythonanywhere.com/api/blogs";

const BRAND = " | Technoviz Automation";

/** Adds the brand name to a title when it still fits in Google's ~60 character limit. */
export const withBrand = (title) =>
  title.length + BRAND.length <= 60 ? title + BRAND : title;

/** Joins sentences into a description, stopping before Google's ~160 character cut-off. */
export const fitDescription = (...parts) =>
  parts.filter(Boolean).reduce((acc, part) => {
    if (!acc) return part;
    const joined = `${acc} ${part}`;
    return joined.length <= 160 ? joined : acc;
  }, "");

/** The next masterclass. Update this before every batch: the page and Google's
 * event listing both read it, and the listing hides itself once endDate has passed. */
export const MASTERCLASS_EVENT = {
  dateLabel: "Sat, 9 Jan 2027",
  startDate: "2027-01-09T10:00:00+05:30",
  endDate: "2027-01-09T17:30:00+05:30",
  priceLabel: "₹4,999",
  totalLabel: "₹5,898.82",
  price: 5898.82, // total including GST, in INR
};

/** Fixed pages, keyed by their canonical path */
export const PAGE_SEO = {
  "/": {
    "title": "Technoviz Automation | Industry 4.0 & IIoT Solutions India",
    "description": "Technoviz Automation helps manufacturers go digital with Industry 4.0, IIoT, OEE dashboards, energy management, Vision AI and industrial automation."
  },
  "/services": {
    "title": "Industrial Automation & Industry 4.0 Services | Technoviz",
    "description": "Digitization, IIoT, industrial communication, cybersecurity, automation and AI in manufacturing services that help factories cut downtime and boost efficiency."
  },
  "/products": {
    "title": "Industry 4.0 Products: OEE, EMS & Vision AI | Technoviz",
    "description": "Explore Technoviz products: OEE Dashboard, SmartEMS energy management, Utility360, Digital Checksheet, VisionAI inspection and Immersix AR/VR training."
  },
  "/blogs": {
    "title": "Industry 4.0 & Smart Manufacturing Blog | Technoviz",
    "description": "Practical articles on Industry 4.0, IIoT, OEE, real-time monitoring, energy management and smart manufacturing from the Technoviz Automation team."
  },
  "/case-studies": {
    "title": "Industry 4.0 Case Studies | Technoviz Automation",
    "description": "See how Technoviz Automation delivered ERP transformation, ammonia refrigeration automation, OPC UA integration and wireless optimization for industry."
  },
  "/company": {
    "title": "About Us | Technoviz Automation",
    "description": "Learn about Technoviz Automation, a Gurgaon-based Industry 4.0 company delivering IIoT, automation, cybersecurity and cloud solutions for manufacturers."
  },
  "/contact": {
    "title": "Contact Us | Technoviz Automation",
    "description": "Talk to Technoviz Automation about your Industry 4.0, IIoT or automation project. Call +91-9999765380 or send us a message from our Gurgaon office."
  },
  "/book": {
    "title": "Technology Integration: Industry 4.0 & IIoT Book | Technoviz",
    "description": "Technology Integration helps you navigate the digital revolution and master Industry 4.0 and Industrial IoT with expert insights and practical strategies."
  },
  "/coe": {
    "title": "Centre of Excellence in Industry 4.0 | Technoviz Automation",
    "description": "The Technoviz Centre of Excellence advances industrial automation through Industry 4.0, IoT and digital transformation learning and innovation."
  },
  "/learning": {
    "title": "Industry 4.0 Learning Resources | Technoviz Automation",
    "description": "Learning resources and expert insights on Python, React, Azure, networking, MySQL, Android and other technologies that power Industry 4.0."
  },
  "/python": {
    "title": "Python: Features, Uses & Learning Guide | Technoviz",
    "description": "Discover the power of Python: its features, real-world uses in automation, data and AI, and how to start learning it. A Technoviz learning resource."
  },
  "/react": {
    "title": "React: Features, Tools & Learning Guide | Technoviz",
    "description": "React is a JavaScript library for building fast, interactive and scalable user interfaces. Learn its features, ecosystem tools and real-world uses."
  },
  "/azure": {
    "title": "Microsoft Azure: Services & Use Cases | Technoviz",
    "description": "Discover the power of Microsoft Azure: cloud services for every business need, why organizations choose Azure and how it powers industries."
  },
  "/network": {
    "title": "Industrial Networking: TCP/IP, OPC UA & CCNA | Technoviz",
    "description": "Networking is the backbone of modern communication. Learn how TCP/IP, OPC UA and CCNA skills enable secure, seamless industrial data transfer."
  },
  "/mysql": {
    "title": "MySQL: Features, Uses & Learning Guide | Technoviz",
    "description": "Discover the power of MySQL, the popular open-source database: its features, real-world uses and how it supports data-driven applications."
  },
  "/android": {
    "title": "Android Development: Features & Learning Guide | Technoviz",
    "description": "Discover the power of Android development: tools, languages, app types and how to build modern mobile apps. A Technoviz learning resource."
  },
  "/Webinar-Registration": {
    "title": "Smart Manufacturing Webinar: IIoT & Industry 4.0 | Technoviz",
    "description": "Register for our Smart Manufacturing webinar: real-world IIoT and Industry 4.0 use cases, OEE monitoring and machine vision for automated inspection."
  },
  "/Ideathon": {
    "title": "Ideathon 2026: Smart Manufacturing & AI | Technoviz",
    "description": "Have an innovative idea for smart manufacturing, IIoT or AI? Register for Ideathon 2026 by Technoviz Automation and Aurex Ventures and pitch it."
  },
  "/Aurex-Webinar-Registration": {
    "title": "Deal Smart Webinar Registration | Technoviz Automation",
    "description": "Register for the Deal Smart webinar. Secure your seat with quick online registration and payment."
  },
  "/Smart-Manufacturing-AI-Masterclass": {
    "title": "AI in Manufacturing Masterclass – Live Online | Technoviz",
    "description": "Live 1-day AI masterclass for manufacturing: predictive AI to reduce downtime, Generative AI & RAG, AI agents and PLC/SCADA data. Live demos + certificate."
  },
  "/siri": {
    "title": "Smart Industry Readiness Index (SIRI) | Technoviz Automation",
    "description": "Assess, benchmark, and accelerate your Industry 4.0 transformation journey."
  },
  "/verify-certificate": {
    "title": "Verify a Certificate | Technoviz Automation",
    "description": "Check a Smart Manufacturing & AI Masterclass certificate issued by Technoviz Automation. Enter the Certificate ID or scan the QR code on the certificate."
  },
  "/Live-Production": {
    "title": "Live Production Dashboard | Technoviz Automation",
    "description": "Live production monitoring dashboard.",
    "noindex": true
  },
  "/masterportal": {
    "title": "Masterclass Portal | Technoviz Automation",
    "description": "Participant portal for the Smart Manufacturing & AI Masterclass: evaluations, results and certificate.",
    "noindex": true
  }
};

/** /services/:slug */
export const SERVICE_SEO = {
  "digitization": {
    "title": "Digitization Solutions | Technoviz Automation",
    "description": "Revolutionising industries with digitization solutions that replace paperwork, streamline workflows, and enhance efficiency."
  },
  "iiot": {
    "title": "Industrial IoT Services | Technoviz Automation",
    "description": "Industrial IoT services that connect machines and sensors to the cloud, with mobile access, real-time data and dashboards for predictive maintenance."
  },
  "industrial-communication": {
    "title": "Industrial Communication Solutions | Technoviz Automation",
    "description": "Reliable and secure communication networks tailored for industrial environments. Secure and scalable industrial communication services for modern factories."
  },
  "cybersecurity": {
    "title": "Industrial Cybersecurity | Technoviz Automation",
    "description": "Safeguard your IIoT and automation systems from evolving cyber threats. Comprehensive cybersecurity services for protecting industrial operations."
  },
  "automation-services": {
    "title": "Industrial Automation Services | Technoviz Automation",
    "description": "Streamline the future with advanced automation systems. Next-gen automation services for industrial plants and enterprises."
  },
  "ai-manufacturing": {
    "title": "AI in Manufacturing Solutions | Technoviz Automation",
    "description": "AI solutions for manufacturing, including predictive maintenance, computer vision quality inspection and AI-driven dashboards that track OEE and KPIs."
  },
  "smart-industry-readiness-index": {
    "title": "Smart Industry Readiness Index (SIRI) | Technoviz Automation",
    "description": "Assess your factory's Industry 4.0 maturity with a Smart Industry Readiness Index (SIRI) assessment, benchmark against industry and get a clear roadmap."
  }
};

/** /products/:slug */
export const PRODUCT_SEO = {
  "immersix": {
    "title": "Immersix – AR/VR Training Software for Manufacturing",
    "description": "Train operators with VR simulations and AR step-by-step guidance on Meta Quest, HoloLens, phones and tablets. Ready-made or custom modules, plus remote experts."
  },
  "utility360": {
    "title": "Utility360 – Utility Monitoring & Control for Factories",
    "description": "Monitor and control factory utilities from one dashboard: lighting by area, motors, pumps, compressors, chillers and HVAC, with scheduling and instant alerts."
  },
  "digital-checksheet": {
    "title": "Digital Checksheets – Paperless Quality Inspection Software",
    "description": "Replace paper check sheets with digital checklists on tablets, phones or PCs, even offline. Read machine values, add defect photos, export Excel/PDF reports."
  },
  "smart-ems": {
    "title": "SmartEMS – Industrial Energy Monitoring & Management System",
    "description": "Monitor kWh, kVA, power factor and maximum demand live. SmartEMS connects to energy meters, PLCs and IoT gateways via Modbus, with alerts and CO₂ reports."
  },
  "oee-dashboard": {
    "title": "OEE Dashboard Software – Real-Time OEE Monitoring",
    "description": "Real-time OEE dashboard software that connects to any PLC, sensor or IoT gateway to track availability, performance, quality and downtime. Cloud or on-premise."
  },
  "vision-ai": {
    "title": "VisionAI – AI Visual Inspection & Safety Monitoring",
    "description": "AI vision for factories: detect defects, PPE violations and unauthorised entry using your existing CCTV or IP cameras, with email, SMS and siren alerts."
  }
};

/** Older blog posts kept in the frontend code (src/data/singlepageblogdata.ts) */
export const LOCAL_BLOG_SEO = {
  "industrial-communication-skills": {
    "title": "Industrial Communication Skills",
    "seoTitle": "Industrial Communication Skills | Technoviz Automation",
    "description": "Why clear, precise communication matters in industrial operations, the key skills involved, and how better communication improves safety and efficiency.",
    "date": "2024-07-04",
    "author": "Kapil Khurana",
    "tags": ["Industrial", "Communication", "Skills"]
  },
  "industrial-iot-business-models": {
    "title": "Industrial IoT Business Models: A Journey into Innovation",
    "seoTitle": "Industrial IoT Business Models: A Journey into Innovation",
    "description": "How Industrial IoT enables new business models such as product-as-a-service and outcome-based pricing, plus the IIoT reference architecture behind them.",
    "date": "2024-05-08",
    "author": "Kapil Khurana",
    "tags": ["IIoT", "Business", "Innovation"]
  },
  "smart-alarm-management-scada": {
    "title": "Enhance Operational Efficiency and Safety with Smart Alarm Management in SCADA Systems",
    "seoTitle": "Smart Alarm Management in SCADA Systems",
    "description": "How smart alarm management in SCADA cuts alarm floods and operator fatigue, prioritises critical alarms and uses analytics to improve plant safety.",
    "date": "2023-08-08",
    "author": "Kapil Khurana",
    "tags": ["SCADA", "Safety", "Efficiency"]
  },
  "iiot-amplified-lighting-control": {
    "title": "How Using IIoT Has Amplified the Lighting Control",
    "seoTitle": "How IIoT Amplifies Lighting Control | Technoviz Automation",
    "description": "How IIoT improves industrial lightning protection with real-time monitoring, strike prediction, remote surge control and facility system integration.",
    "date": "2023-08-04",
    "author": "Kapil Khurana",
    "tags": ["IIoT", "Lighting Control", "Automation"]
  },
  "energy-management-system-efficiency": {
    "title": "Industrial Energy Management System: A Complete Guide to Energy Monitoring",
    "seoTitle": "Industrial Energy Management System: Complete Guide",
    "description": "What an industrial energy management system is, which energy KPIs to track, how it connects to meters and PLCs, and how energy monitoring cuts factory costs.",
    "date": "2024-02-20",
    "author": "Kapil Khurana",
    "tags": ["Energy", "Efficiency", "Sustainability"]
  },
  "challenges-in-industry-4-0": {
    "title": "Challenges in Implementing Industry 4.0",
    "seoTitle": "Challenges in Implementing Industry 4.0",
    "description": "Key challenges of implementing Industry 4.0 in India, from infrastructure and costs to skill gaps, cybersecurity and legacy systems, and how to overcome them.",
    "date": "2024-02-25",
    "author": "Kapil Khurana",
    "tags": ["Industry 4.0", "Challenges", "Automation"]
  },
  "transformation-industry-3-to-4": {
    "title": "Transformation Industry 3.0 to Industry 4.0",
    "seoTitle": "Transformation from Industry 3.0 to 4.0",
    "description": "How manufacturers move from Industry 3.0 automation to connected Industry 4.0, with the key drivers, five practical steps and benefits of the transition.",
    "date": "2024-03-01",
    "author": "Kapil Khurana",
    "tags": ["Industry 3.0", "Industry 4.0", "Transformation"]
  },
  "industry-4-0": {
    "title": "Industry 4.0",
    "seoTitle": "Industry 4.0 Overview | Technoviz Automation",
    "description": "An overview of Industry 4.0, its core technologies like IIoT, AI and robotics, its impact on industries and the benefits for manufacturers adopting it.",
    "date": "2024-03-05",
    "author": "Kapil Khurana",
    "tags": ["Industry 4.0", "Automation", "Technology"]
  },
  "future-of-iiot-in-india": {
    "title": "Future of IIoT in India",
    "seoTitle": "Future of IIoT in India | Technoviz Automation",
    "description": "The future of IIoT in India, covering growth drivers like Make in India and 5G, trends such as edge computing and AI, and key opportunities and challenges.",
    "date": "2024-03-10",
    "author": "Kapil Khurana",
    "tags": ["IIoT", "Future", "India"]
  }
};
