import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Download,
  FileBarChart,
  Gauge,
  Layers,
  LineChart,
  Map,
  Presentation,
  Scale,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  Flag,
  Compass,
  HandCoins,
  Signpost,
  Rocket,
  Split,
  Factory,
  UsersRound,
  Warehouse,
  Handshake,
  MessageCircleQuestion,
  Phone,
  Mail,
  Plus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SEO from "../components/SEO";
import { SERVICE_SEO } from "../seo/pages.js";
import siriLogo from "../public/siri.jpg";
import kapilPhoto from "../public/kapil-khurana-cutout.webp";
const siriPdf = "/brochures/siri-brochure.pdf"; // file lives in public/brochures (fixed URL)
import "./SiriPage.css";

/* ---------------- Content ---------------- */

const SLUG = "smart-industry-readiness-index";

type Card = { icon: LucideIcon; title: string; text: string };

const buildingBlocks: Card[] = [
  {
    icon: Settings,
    title: "Process",
    text: "How well your operations, supply chain and product lifecycle are connected and running on data.",
  },
  {
    icon: Cpu,
    title: "Technology",
    text: "How automated, connected and intelligent your machines, systems and IT/OT infrastructure are.",
  },
  {
    icon: Users,
    title: "Organisation",
    text: "How ready your people, skills, leadership and structure are to drive and sustain the change.",
  },
];

const whyAdopt: Card[] = [
  {
    icon: Target,
    title: "Spend where it matters most",
    text: "Prioritise the projects with the highest impact for your plant instead of spreading budget thin.",
  },
  {
    icon: Scale,
    title: "Know where you really stand",
    text: "Replace guesswork with an objective, structured view of your current digital maturity.",
  },
  {
    icon: Map,
    title: "A step-by-step roadmap",
    text: "Turn a big, vague goal into clear, achievable steps that the whole team can follow.",
  },
  {
    icon: Users,
    title: "One shared language",
    text: "Give leadership, IT and the shop floor the same picture of where you are and where you are going.",
  },
  {
    icon: TrendingUp,
    title: "Stay competitive",
    text: "Customers and global supply chains increasingly expect smart, data-driven manufacturing partners.",
  },
  {
    icon: LineChart,
    title: "Measure your progress",
    text: "Re-assess over time to see how far you have moved and prove the value of your transformation.",
  },
];

// Masks that keep only the top-right / bottom-left corner of a gold border
const CORNER_TR = "linear-gradient(to bottom left, #000 30%, transparent 30%)";
const CORNER_BL = "linear-gradient(to top right, #000 30%, transparent 30%)";

const signs: { icon: LucideIcon; lead: string; rest: string }[] = [
  { icon: Factory, lead: "You are planning Industry 4.0,", rest: "automation or digital investments." },
  { icon: TrendingUp, lead: "You have run pilots", rest: "that did not scale across the plant." },
  { icon: UsersRound, lead: "Different teams have different ideas", rest: "about what 'smart factory' means." },
  { icon: Warehouse, lead: "You run multiple plants", rest: "and want to compare them on one common scale." },
  { icon: Handshake, lead: "Customers or group management", rest: "are asking about your digital readiness." },
  { icon: Target, lead: "You want a clear, prioritised plan", rest: "before spending more." },
];

const deliverables: Card[] = [
  { icon: FileBarChart, title: "Readiness scorecard", text: "A clear view of your current maturity across every area assessed." },
  { icon: Search, title: "Gap analysis", text: "Where you are today versus where your business needs you to be." },
  { icon: Layers, title: "Priority matrix", text: "Initiatives ranked by impact and effort, so you know what to do first." },
  { icon: Map, title: "Transformation roadmap", text: "A phased, practical plan with clear next steps for your plant." },
  { icon: Presentation, title: "Leadership presentation", text: "Results presented to your management team to align decisions." },
];

const kapilCredentials: { icon: LucideIcon; title: string; text: string; tint: string }[] = [
  { icon: Award, title: "SIRI Certified Assessor (CSA)", text: "Certified through IIT Delhi", tint: "bg-[#ddaf26]/15 text-[#a8820f]" },
  { icon: Briefcase, title: "25+ Years of Experience", text: "Industrial automation & smart manufacturing", tint: "bg-[#203f78]/10 text-[#203f78]" },
  { icon: BookOpen, title: "Published Author", text: "\u201cDigital Revolution: Industry 4.0 & IIoT\u201d", tint: "bg-sky-100 text-[#2c5a9e]" },
  { icon: Building2, title: "Founder & Director", text: "Technoviz Automation", tint: "bg-[#203f78]/10 text-[#203f78]" },
];

const kapilHighlights = [
  "Leading digital transformation initiatives",
  "Driving Industry 4.0 adoption strategies",
  "Expertise in smart manufacturing excellence",
];

const faqs = [
  {
    q: "Is SIRI only for large companies?",
    a: "No. SIRI is useful for plants of any size. Smaller manufacturers often benefit the most, because a clear roadmap helps them put limited budgets where they will have the biggest impact.",
  },
  {
    q: "Do we need Industry 4.0 technology already in place?",
    a: "Not at all. The assessment starts from wherever your plant is today, whether you are just beginning or already running connected systems.",
  },
  {
    q: "Who from our team needs to be involved?",
    a: "Usually plant leadership along with people from operations, maintenance, quality and IT. We share what is needed at the kick-off.",
  },
  {
    q: "What happens after the assessment?",
    a: "You receive the scorecard, gap analysis and a prioritised roadmap. If you wish, our team can also support you in implementing the recommended initiatives.",
  },
  {
    q: "Can you assess more than one plant?",
    a: "Yes. Each plant is assessed on the same structure, so you can compare plants and share best practices across your organisation.",
  },
];

/* ---------------- Small building blocks ---------------- */

function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-10">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#ddaf26]">{eyebrow}</p>
      <h2 className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold ${light ? "text-white" : "text-[#203f78]"}`}>{title}</h2>
      {text && <p className={`mt-3 text-sm sm:text-base leading-relaxed ${light ? "text-white/75" : "text-gray-600"}`}>{text}</p>}
    </div>
  );
}

/* ---------- "What You Get" card illustrations (navy scenes, drawn in SVG) ---------- */
function DeliverableArt({ index }: { index: number }) {
  const G = "#ddaf26";
  const W = "rgba(255,255,255,0.92)";
  const S = "rgba(255,255,255,0.35)";
  const scenes = [
    /* 0 Readiness scorecard: gauge + bar chart */
    <g key="0">
      <path d="M40 104 A42 42 0 0 1 124 104" fill="none" stroke={S} strokeWidth="9" strokeLinecap="round" />
      <path d="M40 104 A42 42 0 0 1 108 70" fill="none" stroke={G} strokeWidth="9" strokeLinecap="round" />
      <line x1="82" y1="104" x2="104" y2="80" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <circle cx="82" cy="104" r="5" fill={W} />
      {[34, 52, 44, 66, 78].map((h, i) => (
        <rect key={i} x={146 + i * 14} y={110 - h} width="9" height={h} rx="2" fill={i === 4 ? G : W} opacity={i === 4 ? 1 : 0.55 + i * 0.08} />
      ))}
      <line x1="140" y1="112" x2="216" y2="112" stroke={S} strokeWidth="2" />
    </g>,
    /* 1 Gap analysis: today vs target with a gap arrow + magnifier */
    <g key="1">
      <rect x="44" y="70" width="34" height="44" rx="4" fill={W} opacity="0.7" />
      <rect x="100" y="34" width="34" height="80" rx="4" fill={G} />
      <line x1="38" y1="116" x2="146" y2="116" stroke={S} strokeWidth="2" />
      <path d="M61 62 L61 40 L92 40" fill="none" stroke={W} strokeWidth="2.5" strokeDasharray="4 4" />
      <path d="M88 35 L95 40 L88 45" fill="none" stroke={W} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="184" cy="68" r="24" fill="none" stroke={W} strokeWidth="5" />
      <line x1="201" y1="86" x2="216" y2="102" stroke={W} strokeWidth="7" strokeLinecap="round" />
      <path d="M172 74 L180 64 L188 70 L196 58" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>,
    /* 2 Priority matrix: 2x2 grid with ranked dots */
    <g key="2">
      <rect x="70" y="22" width="100" height="96" rx="6" fill="none" stroke={S} strokeWidth="2" />
      <line x1="120" y1="22" x2="120" y2="118" stroke={S} strokeWidth="2" />
      <line x1="70" y1="70" x2="170" y2="70" stroke={S} strokeWidth="2" />
      <rect x="122" y="24" width="46" height="44" rx="4" fill={G} opacity="0.25" />
      <circle cx="146" cy="44" r="9" fill={G} />
      <circle cx="98" cy="48" r="6" fill={W} />
      <circle cx="150" cy="94" r="6" fill={W} opacity="0.75" />
      <circle cx="92" cy="96" r="5" fill={W} opacity="0.5" />
      <path d="M60 118 L60 26" stroke={W} strokeWidth="2" />
      <path d="M56 31 L60 24 L64 31" fill="none" stroke={W} strokeWidth="2" />
      <path d="M70 128 L176 128" stroke={W} strokeWidth="2" />
      <path d="M171 124 L178 128 L171 132" fill="none" stroke={W} strokeWidth="2" />
    </g>,
    /* 3 Transformation roadmap: winding road with milestones and a flag */
    <g key="3">
      <path d="M20 126 C 70 126, 60 92, 110 92 S 150 58, 200 54" fill="none" stroke={S} strokeWidth="16" strokeLinecap="round" />
      <path d="M20 126 C 70 126, 60 92, 110 92 S 150 58, 200 54" fill="none" stroke={W} strokeWidth="2" strokeDasharray="7 7" />
      {[[52, 120], [110, 92], [160, 66]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill={i === 2 ? G : W} />
          <circle cx={x} cy={y} r="3" fill="#203f78" />
        </g>
      ))}
      <line x1="204" y1="54" x2="204" y2="18" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <path d="M205 19 L226 26 L205 34 Z" fill={G} />
    </g>,
    /* 4 Leadership presentation: screen with chart and an audience */
    <g key="4">
      <rect x="62" y="16" width="116" height="72" rx="6" fill="none" stroke={W} strokeWidth="3" />
      <path d="M76 72 L98 54 L114 62 L138 40 L162 48" fill="none" stroke={G} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="120" y1="88" x2="120" y2="100" stroke={W} strokeWidth="3" />
      {[70, 100, 140, 170].map((x, i) => (
        <g key={i} opacity={0.6 + i * 0.1}>
          <circle cx={x} cy={112} r="7" fill={W} />
          <path d={`M${x - 12} 136 Q ${x} 116 ${x + 12} 136 Z`} fill={W} />
        </g>
      ))}
    </g>,
  ];
  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`del-bg-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16305f" />
          <stop offset="60%" stopColor="#203f78" />
          <stop offset="100%" stopColor="#2c5a9e" />
        </linearGradient>
        <pattern id={`del-grid-${index}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0 L0 0 0 16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="240" height="140" fill={`url(#del-bg-${index})`} />
      <rect width="240" height="140" fill={`url(#del-grid-${index})`} />
      <circle cx="210" cy="10" r="60" fill="rgba(221,175,38,0.10)" />
      {scenes[index % scenes.length]}
    </svg>
  );
}

function downloadBrochure() {
  const link = document.createElement("a");
  link.href = siriPdf;
  link.download = "SIRI_Brochure.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/* ---------------- Hero: SIRI readiness ring ---------------- */

const heroCards: { icon: LucideIcon; title: string; text: string; accent: string }[] = [
  { icon: Gauge, title: "Readiness Score", text: "Where you stand today", accent: "#ddaf26" },
  { icon: Search, title: "Gap Analysis", text: "What holds you back", accent: "#5b93e6" },
  { icon: Map, title: "Clear Roadmap", text: "What to do next", accent: "#a9c8f5" },
];

const C = 200; // ring centre (viewBox 0 0 400 400)

/** Point on a circle; 0 deg = top, clockwise */
function pt(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)] as const;
}

function arcPath(r: number, from: number, to: number) {
  const [x1, y1] = pt(r, from);
  const [x2, y2] = pt(r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

const ringArcs = [
  { label: "Process", from: -48, to: 62, color: "#ddaf26", labelAt: 7 },
  { label: "Technology", from: 74, to: 184, color: "#5b93e6", labelAt: 158 },
  { label: "Organisation", from: 196, to: 300, color: "#a9c8f5", labelAt: 296 },
];

const orbitDots = [
  { deg: 18, r: 186, color: "#ddaf26", size: 5 },
  { deg: 40, r: 186, color: "#5b93e6", size: 3.5 },
  { deg: 150, r: 186, color: "#5b93e6", size: 4.5 },
  { deg: 165, r: 186, color: "#a9c8f5", size: 3 },
  { deg: 210, r: 186, color: "#ddaf26", size: 4 },
  { deg: 232, r: 186, color: "#ddaf26", size: 3 },
  { deg: 318, r: 186, color: "#a9c8f5", size: 4 },
  { deg: 336, r: 186, color: "#ddaf26", size: 3.5 },
];

function SiriRing() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="SIRI readiness ring: Process, Technology and Organisation"
      className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] lg:mr-36 xl:mr-40 overflow-visible"
    >
      <defs>
        <radialGradient id="siriCore" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#24498a" />
          <stop offset="100%" stopColor="#0d1f44" />
        </radialGradient>
        <radialGradient id="siriGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b93e6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#5b93e6" stopOpacity="0" />
        </radialGradient>
        <filter id="siriSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Outer rotating rings */}
      <g className="siri-spin">
        <circle cx={C} cy={C} r={186} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        {orbitDots.map((d, i) => {
          const [x, y] = pt(d.r, d.deg);
          return <circle key={i} cx={x} cy={y} r={d.size} fill={d.color} opacity={0.9} />;
        })}
      </g>
      <g className="siri-spin-rev">
        <circle cx={C} cy={C} r={168} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
      </g>

      {/* Glow */}
      <circle className="siri-pulse" cx={C} cy={C} r={120} fill="url(#siriGlow)" />

      {/* Track */}
      <circle cx={C} cy={C} r={132} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="26" />

      {/* Arcs: soft glow copy + main stroke */}
      {ringArcs.map((a, i) => (
        <g key={a.label}>
          <path d={arcPath(132, a.from, a.to)} fill="none" stroke={a.color} strokeWidth="26" strokeLinecap="round" opacity="0.35" filter="url(#siriSoft)" pathLength={1} className={`siri-arc siri-arc-${i + 1}`} />
          <path d={arcPath(132, a.from, a.to)} fill="none" stroke={a.color} strokeWidth="24" strokeLinecap="round" pathLength={1} className={`siri-arc siri-arc-${i + 1}`} />
        </g>
      ))}

      {/* Inner rings */}
      <circle cx={C} cy={C} r={104} fill="none" stroke="rgba(169,200,245,0.25)" strokeWidth="1.5" />
      <circle cx={C} cy={C} r={94} fill="url(#siriCore)" stroke="rgba(221,175,38,0.35)" strokeWidth="1.5" />

      {/* Centre text */}
      <text x={C} y={C - 2} textAnchor="middle" fill="#ffffff" fontSize="46" fontWeight="800" letterSpacing="1">
        SIRI
      </text>
      <text x={C} y={C + 26} textAnchor="middle" fill="#a9c8f5" fontSize="10.5" fontWeight="600" letterSpacing="3.5">
        SMART INDUSTRY
      </text>
      <text x={C} y={C + 42} textAnchor="middle" fill="#a9c8f5" fontSize="10.5" fontWeight="600" letterSpacing="3.5">
        READINESS INDEX
      </text>

      {/* Arc labels */}
      {ringArcs.map((a) => {
        const [x, y] = pt(166, a.labelAt);
        return (
          <g key={`l-${a.label}`}>
            <rect x={x - a.label.length * 4.6 - 10} y={y - 11} width={a.label.length * 9.2 + 20} height={22} rx={11} fill="#0d1f44" stroke={a.color} strokeOpacity="0.6" />
            <text x={x} y={y + 4} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700" letterSpacing="1.8">
              {a.label.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- SIRI framework ---------------- */

type Pillar = { name: string; dims: [number, string][] };
type Block = { name: string; head: string; pillar: string; cell: string; cellText: string; num: string; pillars: Pillar[] };

const frameworkBlocks: Block[] = [
  {
    name: "Process",
    head: "bg-gradient-to-r from-[#16305f] to-[#203f78] text-white",
    pillar: "bg-[#203f78] text-white",
    cell: "bg-[#e3e9f4] hover:bg-[#d2dcee]",
    cellText: "text-[#16305f]",
    num: "bg-[#203f78] text-white",
    pillars: [
      { name: "Operations", dims: [[1, "Vertical Integration"]] },
      { name: "Supply Chain", dims: [[2, "Horizontal Integration"]] },
      { name: "Product Lifecycle", dims: [[3, "Integrated Product Lifecycle"]] },
    ],
  },
  {
    name: "Technology",
    head: "bg-gradient-to-r from-[#c99b17] to-[#ddaf26] text-[#0d1f44]",
    pillar: "bg-[#ddaf26] text-[#0d1f44]",
    cell: "bg-[#fbf1d2] hover:bg-[#f6e3a8]",
    cellText: "text-[#5c4508]",
    num: "bg-[#c99b17] text-white",
    pillars: [
      { name: "Automation", dims: [[4, "Shopfloor"], [5, "Enterprise"], [6, "Facility"]] },
      { name: "Connectivity", dims: [[7, "Shopfloor"], [8, "Enterprise"], [9, "Facility"]] },
      { name: "Intelligence", dims: [[10, "Shopfloor"], [11, "Enterprise"], [12, "Facility"]] },
    ],
  },
  {
    name: "Organisation",
    head: "bg-gradient-to-r from-[#2c5a9e] to-[#4a7bc8] text-white",
    pillar: "bg-[#3d6db8] text-white",
    cell: "bg-[#e2ecfa] hover:bg-[#cddff7]",
    cellText: "text-[#1d3f75]",
    num: "bg-[#3d6db8] text-white",
    pillars: [
      { name: "Talent Readiness", dims: [[13, "Workforce Learning & Development"], [14, "Leadership Competency"]] },
      { name: "Structure & Management", dims: [[15, "Inter- & Intra-Company Collaboration"], [16, "Strategy & Governance"]] },
    ],
  },
];

/** Full name + description of each SIRI dimension, shown in the hover popup */
const dimensionInfo: Record<number, { name: string; text: string }> = {
  1: { name: "Vertical Integration", text: "Integration of processes and systems across all hierarchical levels of the automation pyramid within a facility, to establish a connected, end-to-end data thread." },
  2: { name: "Horizontal Integration", text: "Integration of enterprise processes across the organisation and with stakeholders along the value chain." },
  3: { name: "Integrated Product Lifecycle", text: "Integration of people, processes and systems along the entire product lifecycle, encompassing the stages of design and development, engineering, production, customer use, service, and disposal." },
  4: { name: "Shopfloor Automation", text: "Application of technology to monitor, control and execute the production and delivery of products and services, within the location where the production and management of goods is carried out." },
  5: { name: "Enterprise Automation", text: "Application of technology to monitor, control and execute processes, within the location where the administrative work is carried out. These include, but are not limited to, sales and marketing, demand planning, procurement, and human resource management and planning." },
  6: { name: "Facility Automation", text: "Application of technology to monitor, control and execute processes within the physical building and/or premises where the production area is located. These include, but are not limited to, the management of HVAC, chiller, security, and lighting systems." },
  7: { name: "Shopfloor Connectivity", text: "Interconnection of equipment, machines and computer-based systems, to enable communication and seamless data exchange, within the location where the production and management of goods is carried out." },
  8: { name: "Enterprise Connectivity", text: "Interconnection of equipment, machines and computer-based systems, to enable communication and seamless data exchange, within the location where the administrative work is carried out." },
  9: { name: "Facility Connectivity", text: "Interconnection of equipment, machines and computer-based systems, to enable communication and seamless data exchange, within the physical building and/or land plot where the production area is located." },
  10: { name: "Shopfloor Intelligence", text: "Processing and analysis of data to optimise existing processes and create new applications, products, and services, within the location where the production and management of goods is carried out." },
  11: { name: "Enterprise Intelligence", text: "Processing and analysis of data to optimise existing administrative processes and create new applications, products and services." },
  12: { name: "Facility Intelligence", text: "Processing and analysis of data to optimise existing processes and create new applications, products and services, within the physical building and premises where the production area is located." },
  13: { name: "Workforce Learning & Development", text: "A system of processes and programmes that aims to develop the workforce's capabilities, skills and competencies to achieve organisational excellence." },
  14: { name: "Leadership Competency", text: "Readiness of the management core to leverage the latest trends and technologies for the continued relevance and competitiveness of the organisation." },
  15: { name: "Inter- and Intra-Company Collaboration", text: "Process of working together, through cross-functional teams and with external partners, to achieve a shared vision and purpose." },
  16: { name: "Strategy & Governance", text: "Design and execution of a plan of action to achieve a set of long-term goals. It includes identifying priorities, formulating a roadmap, and developing a system of rules, practices and processes to translate a vision into business value." },
};

const TIP_W = 300; // popup width in px

function SiriFramework() {
  // Hovered (or tapped) dimension and where to draw its popup
  const [tip, setTip] = useState<{ n: number; x: number; y: number } | null>(null);

  function place(n: number, clientX: number, clientY: number) {
    const pad = 12;
    // Below-right of the cursor; flip left / up when near the screen edge
    let x = clientX + 16;
    if (x + TIP_W + pad > window.innerWidth) x = Math.max(pad, clientX - TIP_W - 16);
    let y = clientY + 18;
    if (y + 200 > window.innerHeight) y = Math.max(pad, clientY - 210);
    setTip({ n, x, y });
  }

  // Hide the popup when the page scrolls (the cell moves away from the cursor)
  useEffect(() => {
    if (!tip) return;
    const hide = () => setTip(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, [tip]);

  const info = tip ? dimensionInfo[tip.n] : null;

  return (
    <>
      <div className="pb-2 lg:overflow-x-auto" onScroll={() => setTip(null)}>
        <div className="lg:min-w-[860px]">
          {/* Title bar */}
          <div className="rounded-xl bg-gradient-to-r from-[#0d1f44] via-[#203f78] to-[#2c5a9e] px-4 py-4 text-center text-lg sm:text-xl font-bold text-white shadow-md">
            Smart Industry Readiness Index
          </div>

          {/* Building blocks -> pillars -> dimensions */}
          {/* Phones: blocks stacked one under another. Desktop: one 8-column table */}
          <div className="mt-2 grid grid-cols-1 gap-3 lg:grid-cols-8 lg:gap-2">
            {frameworkBlocks.map((b) => (
              <div
                key={b.name}
                className={`flex flex-col gap-2 ${b.pillars.length === 3 ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div className={`rounded-lg py-3 text-center text-sm font-bold tracking-wide shadow-sm ${b.head}`}>{b.name}</div>
                <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${b.pillars.length}, minmax(0, 1fr))` }}>
                  {b.pillars.map((p) => (
                    <div key={p.name} className="flex flex-col gap-2">
                      <div className={`flex h-12 items-center justify-center rounded-lg px-2 text-center text-xs font-semibold leading-tight ${b.pillar}`}>
                        {p.name}
                      </div>
                      <div className="flex flex-col gap-2 lg:h-[260px]">
                        {p.dims.map(([n, label]) => {
                          const on = tip?.n === n;
                          return (
                            <button
                              key={n}
                              type="button"
                              aria-label={`${dimensionInfo[n].name}: ${dimensionInfo[n].text}`}
                              onMouseEnter={(e) => place(n, e.clientX, e.clientY)}
                              onMouseMove={(e) => place(n, e.clientX, e.clientY)}
                              onMouseLeave={() => setTip(null)}
                              onClick={(e) => (on ? setTip(null) : place(n, e.clientX, e.clientY))}
                              onBlur={() => setTip(null)}
                              className={`relative flex min-h-[68px] flex-1 cursor-pointer items-center justify-center rounded-lg px-2 pb-2.5 pt-6 text-center text-xs font-semibold leading-snug transition-all duration-200 lg:min-h-0 lg:py-2 hover:-translate-y-0.5 hover:shadow-md ${b.cell} ${b.cellText} ${
                                on ? "-translate-y-0.5 shadow-md ring-2 ring-[#203f78]/40" : ""
                              }`}
                            >
                              <span className={`absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ring-2 ring-white ${b.num}`}>
                                {n}
                              </span>
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dimension popup (follows the cursor) */}
      {tip && info && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 rounded-xl bg-[#0d1f44]/95 p-4 text-left shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur"
          style={{ left: tip.x, top: tip.y, width: TIP_W }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ddaf26]">Assessment Area {tip.n}</p>
          <p className="mt-1.5 text-[15px] font-bold text-white">{info.name}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-white/75">{info.text}</p>
        </div>
      )}
    </>
  );
}

/* ---------------- The Challenge ---------------- */

/** Pointy-top hexagon with rounded corners (viewBox 0 0 100 100) */
const HEX_PATH = (() => {
  const pts: [number, number][] = [[50, 0], [100, 17], [100, 83], [50, 100], [0, 83], [0, 17]];
  const r = 7; // corner radius in viewBox units
  const n = pts.length;
  let d = "";
  pts.forEach(([x, y], i) => {
    const [px, py] = pts[(i - 1 + n) % n];
    const [nx, ny] = pts[(i + 1) % n];
    const toward = (tx: number, ty: number) => {
      const len = Math.hypot(tx - x, ty - y);
      return [x + ((tx - x) / len) * r, y + ((ty - y) / len) * r].map((v) => v.toFixed(2)).join(" ");
    };
    d += `${i === 0 ? "M" : "L"} ${toward(px, py)} Q ${x} ${y} ${toward(nx, ny)} `;
  });
  return d + "Z";
})();

const challengeColors = [
  { from: "#203f78", to: "#203f78" },
  { from: "#ddaf26", to: "#ddaf26" },
  { from: "#203f78", to: "#203f78" },
  { from: "#ddaf26", to: "#ddaf26" },
];

const problems: Card[] = [
  {
    icon: HandCoins,
    title: "Investing without a map",
    text: "Money goes into sensors, software and robots because they are trending, not because the plant needs them most.",
  },
  {
    icon: Signpost,
    title: "No clear starting point",
    text: "Teams know they must 'go digital' but cannot say where they stand today or what to fix first.",
  },
  {
    icon: Rocket,
    title: "Pilots that never scale",
    text: "Proof-of-concepts work on one line, then stall because processes, people and systems were not ready.",
  },
  {
    icon: Split,
    title: "Leaders and shop floor not aligned",
    text: "Management, IT and operations each have a different picture of 'Industry 4.0', so efforts pull in different directions.",
  },
];

/* ---------------- 4-step transformation journey (wheel) ---------------- */

type JourneyStep = { icon: LucideIcon; title: string; text: string; color: string; from: number; to: number };

// Quadrants clockwise from the top-left: steps 1-4 (0 deg = top)
const journeySteps: JourneyStep[] = [
  { icon: Flag, title: "Kick-off & scoping", text: "We understand your business goals, products and plant, and agree on the scope of the assessment.", color: "#16305f", from: 270, to: 360 },
  { icon: ClipboardCheck, title: "On-site assessment", text: "Structured walk-throughs and workshops with your management, operations, maintenance and IT teams.", color: "#c99b17", from: 0, to: 90 },
  { icon: Gauge, title: "Scoring & benchmarking", text: "Your plant is scored across Process, Technology and Organisation to show strengths and gaps.", color: "#2c5a9e", from: 90, to: 180 },
  { icon: Compass, title: "Roadmap & priorities", text: "We translate the results into a prioritised, practical roadmap aligned with your business goals.", color: "#ddaf26", from: 180, to: 270 },
];

/** Donut slice between two radii and two angles */
function slicePath(r1: number, r2: number, from: number, to: number) {
  const [ax, ay] = pt(r2, from);
  const [bx, by] = pt(r2, to);
  const [cx, cy] = pt(r1, to);
  const [dx, dy] = pt(r1, from);
  return `M ${ax} ${ay} A ${r2} ${r2} 0 0 1 ${bx} ${by} L ${cx} ${cy} A ${r1} ${r1} 0 0 0 ${dx} ${dy} Z`;
}

function JourneyStepText({ step, index, align, active, onHover }: {
  step: JourneyStep; index: number; align: "left" | "right"; active: boolean; onHover: (i: number | null) => void;
}) {
  const right = align === "right";
  return (
    <motion.div
      initial={{ opacity: 0, x: right ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      className={`cursor-default ${right ? "lg:text-right" : ""}`}
    >
      <div className={`flex items-center gap-3 ${right ? "lg:flex-row-reverse" : ""}`}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow" style={{ backgroundColor: step.color }}>
          {index + 1}
        </span>
        <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide" style={{ color: step.color }}>
          {step.title}
        </h3>
      </div>
      <span
        className={`mt-2 block h-[3px] rounded-full transition-all duration-300 ${right ? "lg:ml-auto" : ""} ${active ? "w-28" : "w-16"}`}
        style={{ backgroundColor: step.color }}
      />
      <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed text-gray-600 lg:max-w-xs ${right ? "lg:ml-auto" : ""}`}>{step.text}</p>
    </motion.div>
  );
}

function JourneyWheel() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
      {/* Left (desktop): Learn (top) + Deliver (bottom) */}
      <div className="hidden lg:grid gap-16">
        <JourneyStepText step={journeySteps[0]} index={0} align="right" active={active === 0} onHover={setActive} />
        <JourneyStepText step={journeySteps[3]} index={3} align="right" active={active === 3} onHover={setActive} />
      </div>

      {/* Wheel */}
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:w-[340px] lg:max-w-none xl:w-[360px]">
        <motion.svg
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          viewBox="0 0 400 400"
          className="w-full overflow-visible drop-shadow-[0_18px_30px_rgba(13,31,68,0.18)]"
          role="img" aria-label="4-step SIRI assessment: Kick-off & scoping, On-site assessment, Scoring & benchmarking, Roadmap & priorities">
          {journeySteps.map((s, i) => {
            const on = active === i;
            const mid = (s.from + s.to) / 2;
            const [ox, oy] = pt(8, mid); // nudge outwards when active
            return (
              <motion.g
                key={s.title}
                variants={{
                  hidden: { opacity: 0, scale: 0.6 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" } },
                }}
                style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="cursor-default"
              >
                <path
                  d={slicePath(104, 196, s.from, s.to)}
                  fill={s.color}
                  stroke="#ffffff"
                  strokeWidth="4"
                  style={{
                    transform: on ? `translate(${ox - 200}px, ${oy - 200}px)` : "translate(0, 0)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </motion.g>
            );
          })}
          {/* Centre */}
          <circle cx={200} cy={200} r={100} fill="#ffffff" />
          <circle cx={200} cy={200} r={92} fill="none" stroke="#203f78" strokeOpacity="0.08" strokeWidth="1.5" />
        </motion.svg>

        {/* Icons on each slice (HTML so lucide icons render crisply) */}
        {journeySteps.map((s, i) => {
          const [x, y] = pt(150, (s.from + s.to) / 2);
          const Icon = s.icon;
          return (
            <span
              key={s.title}
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-white transition-transform duration-300"
              style={{ left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%`, transform: `translate(-50%, -50%) scale(${active === i ? 1.15 : 1})` }}
            >
              <Icon className="h-8 w-8 sm:h-9 sm:w-9 lg:h-8 lg:w-8" strokeWidth={1.6} />
            </span>
          );
        })}

        {/* Centre label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="flex items-end leading-none">
            <span className="text-5xl sm:text-6xl lg:text-5xl font-black text-[#203f78]">4</span>
            <span className="mb-1 text-sm sm:text-base font-extrabold text-[#203f78]">-STEP</span>
          </div>
          <p className="mt-1 text-[11px] sm:text-[13px] font-extrabold uppercase leading-tight tracking-wide text-[#203f78]">
            Transformation
            <br />
            Journey
          </p>
        </div>
      </div>

      {/* Right (desktop): Evaluate (top) + Architect (bottom) */}
      <div className="hidden lg:grid gap-16">
        <JourneyStepText step={journeySteps[1]} index={1} align="left" active={active === 1} onHover={setActive} />
        <JourneyStepText step={journeySteps[2]} index={2} align="left" active={active === 2} onHover={setActive} />
      </div>

      {/* Phones / tablets: all four steps in order */}
      <div className="grid gap-8 sm:grid-cols-2 lg:hidden">
        {journeySteps.map((step, i) => (
          <JourneyStepText key={step.title} step={step} index={i} align="left" active={active === i} onHover={setActive} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */

export default function SiriPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      <SEO
        title={SERVICE_SEO[SLUG]?.title ?? "Smart Industry Readiness Index (SIRI) | Technoviz Automation"}
        description={SERVICE_SEO[SLUG]?.description ?? "Assess, benchmark, and accelerate your Industry 4.0 transformation journey."}
        path="/siri"
        image={siriLogo}
      />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#0d1f44] text-white">
        {/* Background decoration */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d1f44] via-[#16305f] to-[#203f78]" />
          <div className="absolute -top-32 right-[10%] h-[28rem] w-[28rem] rounded-full bg-[#2c5a9e]/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#ddaf26]/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-20 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-6 items-center">
          {/* Left: copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ddaf26]/50 bg-[#ddaf26]/[0.08] px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#ddaf26]">
              <Star size={13} />
              Smart Factory Readiness Assessment
            </span>
            <h1 className="mt-6 text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight">
              See your plant's true digital maturity{" "}
              <span className="text-[#ddaf26]">and the smartest path forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
              The Smart Industry Readiness Index (SIRI) gives your plant a clear, structured picture of its Industry 4.0
              maturity across Process, Technology and Organisation, plus a practical roadmap for what to do first.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#ddaf26] px-6 py-3 text-sm sm:text-base font-semibold text-[#0d1f44] shadow-lg shadow-[#ddaf26]/20 transition hover:bg-[#e8bf3f] hover:-translate-y-0.5"
              >
                Book a SIRI Assessment
                <ArrowRight size={18} />
              </Link>
              <button
                type="button"
                onClick={downloadBrochure}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-6 py-3 text-sm sm:text-base font-semibold ring-1 ring-white/25 backdrop-blur transition hover:bg-white/15"
              >
                <Download size={18} />
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right: SIRI ring + cards */}
          <div className="relative flex flex-col items-center lg:flex-row lg:justify-end">
            <SiriRing />
            <div className="mt-6 grid w-full max-w-md grid-cols-3 gap-2 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-48 lg:max-w-none lg:-translate-y-1/2 lg:grid-cols-1 lg:gap-3">
              {heroCards.map(({ icon: Icon, title, text, accent }, i) => (
                <div
                  key={title}
                  className="siri-rise rounded-xl border-l-[3px] bg-[#16305f]/80 p-3 lg:p-4 ring-1 ring-white/10 backdrop-blur-md shadow-xl shadow-black/20"
                  style={{ borderLeftColor: accent, animationDelay: `${1.1 + i * 0.15}s` }}
                >
                  <Icon size={20} style={{ color: accent }} />
                  <p className="mt-2 text-xs sm:text-sm font-bold leading-tight">{title}</p>
                  <p className="mt-0.5 text-[10px] sm:text-[11px] uppercase tracking-wider text-white/55 leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SIRI FRAMEWORK ================= */}
      <section className="pt-8 pb-10 sm:pt-10 sm:pb-14 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-block border-b-2 border-[#ddaf26] pb-1 text-xs font-bold tracking-[0.2em] uppercase text-[#203f78]">
              The SIRI Framework
            </p>
            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#203f78] leading-tight">
              Three building blocks. One clear view of your entire plant.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              SIRI breaks Industry 4.0 down into Process, Technology and Organisation, then into pillars and dimensions,
              turning a broad ambition into a profile you can measure, compare and improve.
            </p>
          </div>

          <div className="mt-8 rounded-2xl bg-white p-4 sm:p-6 shadow-xl ring-1 ring-gray-200">
            <SiriFramework />
            <p className="mt-4 text-center text-[11px] sm:text-xs tracking-wider text-gray-500">
              3 focus areas, 8 key capabilities and 16 assessment areas in one connected view
              <span className="hidden lg:inline"> · move your cursor over any assessment area to see what it covers</span>
              <span className="lg:hidden"> · tap any assessment area for details</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= THE CHALLENGE ================= */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="The Challenge"
            title="Why Most Digital Transformations Struggle"
            text="Manufacturers everywhere want to become 'smart factories', but many lose time and money because they start without a clear picture of where they are."
          />
          <div className="mt-10 grid justify-items-center gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(({ icon: Icon, title, text }, i) => {
              const color = challengeColors[i % challengeColors.length];
              return (
                <div
                  key={title}
                  className="group relative w-full max-w-[320px] pt-7 transition-transform duration-300 hover:-translate-y-2"
                >
                  {/* Rounded hexagon outline (SVG) with content on top */}
                  <div className="relative h-[300px]">
                    <svg aria-hidden="true" viewBox="-2 -2 104 104" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                      <defs>
                        <linearGradient id={`hex-stroke-${i}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={color.from} />
                          <stop offset="100%" stopColor={color.to} />
                        </linearGradient>
                        <linearGradient id={`hex-fill-${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="100%" stopColor="#f7f9fd" />
                        </linearGradient>
                      </defs>
                      <path
                        d={HEX_PATH}
                        fill={`url(#hex-fill-${i})`}
                        stroke={`url(#hex-stroke-${i})`}
                        strokeWidth="3"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <div className="relative flex h-full flex-col items-center justify-center px-4 pb-6 pt-10 text-center">
                      <h3 className="text-lg font-bold leading-snug text-[#203f78]">{title}</h3>
                      <span
                        className="mt-3 h-[3px] w-10 rounded-full transition-all duration-300 group-hover:w-16"
                        style={{ background: `linear-gradient(90deg, ${color.from}, ${color.to})` }}
                      />
                      <p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
                    </div>
                  </div>

                  {/* Icon tile on the top point */}
                  <span
                    className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl text-white ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    style={{ background: `linear-gradient(160deg, ${color.from}, ${color.to})` }}
                  >
                    <Icon size={26} />
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-center text-base sm:text-lg font-semibold text-[#203f78]">
            SIRI solves this by giving you a clear, structured answer to one question:{" "}
            <span className="text-[#ddaf26]">"Where are we today, and what should we do next?"</span>
          </p>
        </div>
      </section>

      {/* ================= WHAT IS SIRI ================= */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-gray-50">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#203f78]/[0.06] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#ddaf26]/[0.08] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: explanation */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ddaf26]/40 bg-[#ddaf26]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a8820f]">
              <Layers size={12} className="text-[#ddaf26]" />
              What is SIRI
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight text-[#203f78]">
              A Structured Health Check for Your <span className="text-[#ddaf26]">Smart Factory Journey</span>
            </h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-[#203f78] to-[#ddaf26]" />
            <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              The <strong className="font-semibold text-[#203f78]">Smart Industry Readiness Index (SIRI)</strong> is a
              globally recognised framework that helps manufacturers assess their Industry 4.0 readiness.
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              Instead of starting with technology, it looks at the whole plant: how your processes run, what technology
              you use and how ready your organisation is for change.
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              The result is an objective view of your current maturity and a practical starting point for improvement,
              so every digital investment is tied to a real business need.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {["Whole-plant view", "Objective benchmark", "Practical roadmap"].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#203f78] shadow-sm"
                >
                  <CheckCircle2 size={14} className="shrink-0 text-[#ddaf26]" />
                  {t}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={downloadBrochure}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#203f78] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#203f78]/25 transition hover:-translate-y-0.5 hover:bg-[#ddaf26] hover:text-[#0d1f44]"
            >
              <Download size={16} />
              Download SIRI Brochure
            </button>
          </div>

          {/* Right: the three building blocks, joined by a dotted line */}
          <div className="relative">
            <div className="space-y-3">
              {buildingBlocks.map(({ icon: Icon, title, text }, i) => {
                const tone = [
                  { circle: "from-[#16305f] to-[#203f78]", glow: "shadow-[#203f78]/30", chip: "bg-[#203f78]/[0.07] text-[#203f78]" },
                  { circle: "from-[#c99b17] to-[#ddaf26]", glow: "shadow-[#ddaf26]/40", chip: "bg-[#ddaf26]/15 text-[#a8820f]" },
                  { circle: "from-[#203f78] to-[#2c5a9e]", glow: "shadow-[#2c5a9e]/30", chip: "bg-[#2c5a9e]/10 text-[#2c5a9e]" },
                ][i];
                const pillars = frameworkBlocks[i]?.pillars ?? [];
                return (
                  <div key={title} className="group relative flex items-center gap-3 sm:gap-4">
                    {i < buildingBlocks.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-6 top-1/2 h-[calc(100%+0.75rem)] w-0 border-l-2 border-dashed border-[#203f78]/25 sm:left-7"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${tone.circle} text-white shadow-lg ${tone.glow} ring-[3px] ring-gray-50 transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14`}
                    >
                      <Icon size={22} />
                    </span>
                    <div className="relative flex-1 overflow-hidden rounded-xl border border-gray-200 bg-white px-3.5 py-3 shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#ddaf26]/60 group-hover:shadow-lg sm:px-4 sm:py-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-base font-bold text-[#203f78]">{title}</h3>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">0{i + 1}</span>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-gray-600">{text}</p>
                      {pillars.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {pillars.map((p) => (
                            <span key={p.name} className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone.chip}`}>
                              {p.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY ADOPT (emblem layout) ================= */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-[#f1f5fc]">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Why It Matters"
            title="What SIRI Unlocks for Your Plant"
            text="One assessment gives you clarity, focus and a plan your whole team can rally behind, before you spend, while you build and as you grow."
          />

          <div className="relative lg:py-6">
            {/* Centre emblem: SIRI logo inside a navy ring. On desktop it sits over the cards and
                its outer ring (same colour as the section) cuts a curve into their inner edges. */}
            <div className="relative z-10 mx-auto mb-8 h-64 w-64 rounded-full bg-[#f1f5fc] p-3 sm:h-72 sm:w-72 lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:h-[400px] lg:w-[400px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:p-4">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-[10px] border-[#203f78] lg:border-[12px] bg-white shadow-[0_20px_45px_rgba(13,31,68,0.18)]">
                <span aria-hidden="true" className="siri-spin absolute inset-3 rounded-full border-2 border-dashed border-[#ddaf26]/50" />
                {/* the logo file has wide white margins, so it is drawn wider than the circle */}
                <img
                  src={siriLogo}
                  alt="Smart Industry Readiness Index (SIRI) logo"
                  className="relative w-[118%] max-w-none object-contain"
                  decoding="async"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Six benefits: 3 left + 3 right on desktop, stacked on phones */}
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-x-[250px] lg:gap-y-3">
              {whyAdopt.map(({ icon: Icon, title, text }, i) => {
                const left = i < 3;
                const order = ["lg:order-1", "lg:order-3", "lg:order-5", "lg:order-2", "lg:order-4", "lg:order-6"][i];
                return (
                  <div
                    key={title}
                    className={`group relative flex items-start gap-3 rounded-2xl bg-gradient-to-br from-[#16305f] to-[#203f78] p-4 text-white shadow-lg shadow-[#203f78]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203f78]/25 ${order} ${
                      left ? "lg:pr-[92px]" : "lg:pl-[92px]"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ddaf26] text-[#0d1f44] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ddaf26]/90">Benefit 0{i + 1}</p>
                      <h3 className="mt-0.5 text-[15px] font-bold leading-snug">{title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/75">{text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Promise + call to action */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#203f78]/10 bg-white px-6 py-5 text-center shadow-sm sm:flex-row sm:text-left">
            <div>
              <p className="text-lg font-bold text-[#203f78]">
                Stop guessing. <span className="text-[#ddaf26]">Start transforming with a plan.</span>
              </p>
              <p className="mt-1 text-sm text-gray-600">Find out exactly where your plant stands and what to do next.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#203f78] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#203f78]/25 transition hover:-translate-y-0.5 hover:bg-[#ddaf26] hover:text-[#0d1f44]"
            >
              Book a SIRI Assessment <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= ASSESSOR ================= */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:gap-8 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: intro */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#ddaf26]">Meet Your Assessor</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight text-[#203f78]">
              Kapil Khurana,
              <span className="block text-[#ddaf26]">guiding factories into Industry 4.0.</span>
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              As a SIRI certified professional, Kapil brings 25+ years of hands-on experience in industrial automation,
              smart manufacturing and digital transformation. He pairs a deep understanding of readiness assessment
              frameworks with practical know-how of what really works on the shop floor.
            </p>
            <ul className="mt-5 space-y-2 inline-block text-left">
              {kapilHighlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={17} className="shrink-0 text-[#ddaf26]" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#ddaf26]/60 bg-white px-3 py-2.5">
                <ShieldCheck size={16} className="text-[#203f78]" />
                <span className="text-xs text-gray-500">Assessor ID</span>
                <span className="text-xs font-bold tracking-wide text-[#203f78]">150126SN003</span>
              </span>
            </div>
          </div>

          {/* Centre: photo */}
          <div className="order-1 lg:order-2 relative mx-auto w-[280px] sm:w-[330px] xl:w-[360px]">
            {/* Cut-out photo (transparent background) */}
            <img
              src={kapilPhoto}
              alt="Kapil Khurana, Certified SIRI Assessor and Founder & Director, Technoviz Automation"
              className="relative block w-full drop-shadow-[0_20px_30px_rgba(32,63,120,0.25)]"
              loading="lazy"
            />

            {/* Floating badge */}
            <div className="absolute -bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#0d1f44] px-4 py-2 text-white shadow-xl ring-4 ring-white">
              <Award size={16} className="text-[#ddaf26]" />
              <span className="text-xs sm:text-sm font-semibold">Certified SIRI Assessor</span>
            </div>
          </div>

          {/* Right: credentials */}
          <div className="order-3 mx-auto w-full max-w-sm lg:max-w-none">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gray-500">
              <Zap size={14} className="text-[#ddaf26]" />
              Credentials
            </p>
            <ul className="mt-5 space-y-4">
              {kapilCredentials.map(({ icon: Icon, title, text, tint }) => (
                <li key={title} className="group flex items-center gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm transition group-hover:scale-105 ${tint}`}>
                    <Icon size={22} />
                  </span>
                  <div>
                    <p className="font-bold leading-snug text-[#203f78]">{title}</p>
                    <p className="text-sm text-gray-500 leading-snug">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= IS IT RIGHT FOR YOU ================= */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-gray-50">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-gradient-to-r from-[#203f78]/[0.03] via-[#ddaf26]/[0.06] to-[#203f78]/[0.03] blur-2xl" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Is SIRI Right for You?"
            title="Your Plant Needs SIRI If…"
            text="If any of these sound familiar, a SIRI assessment is the right next step for your plant."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signs.map(({ icon: Icon, lead, rest }) => (
              <div
                key={lead}
                className="group relative overflow-hidden rounded-2xl bg-white px-6 pb-7 pt-8 text-center shadow-[0_8px_30px_rgba(32,63,120,0.08)] ring-1 ring-gray-200/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(32,63,120,0.16)] hover:ring-transparent"
              >
                {/* Gold corner accents that follow the rounded corners; they extend on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border-r-[3px] border-t-[3px] border-[#ddaf26] transition-all duration-500"
                  style={{ WebkitMaskImage: CORNER_TR, maskImage: CORNER_TR }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border-b-[3px] border-l-[3px] border-[#ddaf26] transition-all duration-500"
                  style={{ WebkitMaskImage: CORNER_BL, maskImage: CORNER_BL }}
                />
                {/* Full gold outline fades in on hover */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#ddaf26]/0 transition-colors duration-500 group-hover:border-[#ddaf26]/60" />

                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#203f78]/[0.07] text-[#203f78] transition-all duration-300 group-hover:bg-[#203f78] group-hover:text-white group-hover:rotate-[-4deg] group-hover:scale-105">
                  <Icon size={30} strokeWidth={1.7} />
                </span>
                <p className="mt-5 text-[15px] leading-relaxed text-gray-600">
                  <span className="font-bold text-[#203f78]">{lead}</span> {rest}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRANSFORMATION JOURNEY ================= */}
      <section className="overflow-hidden py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Approach"
            title="How a SIRI Assessment Works"
            text="A clear, collaborative process designed to fit around your plant's operations."
          />
          <JourneyWheel />
        </div>
      </section>

      {/* ================= DELIVERABLES ================= */}
      <section className="py-10 sm:py-14 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="What You Get"
            title="Clear Outputs You Can Act On"
            text="Every assessment ends with practical deliverables your team can use straight away."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {deliverables.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ddaf26]/70 hover:shadow-xl hover:shadow-[#203f78]/10"
              >
                <div className="relative aspect-[12/7] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                    <DeliverableArt index={i} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold tracking-widest text-white backdrop-blur">
                    0{i + 1}
                  </span>
                </div>
                <div className="relative flex flex-1 flex-col items-center px-4 pb-5 text-center">
                  <span className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#ddaf26] text-[#0d1f44] shadow-md ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-3 font-bold leading-snug text-[#203f78]">{title}</h3>
                  <span className="mt-2 h-[3px] w-8 rounded-full bg-[#ddaf26] transition-all duration-300 group-hover:w-14" />
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#ddaf26]/[0.08] blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* Left: intro + contact card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#ddaf26]">FAQ</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold leading-tight text-[#203f78]">
              Questions? <span className="block text-[#ddaf26]">We have answers.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              Everything you need to know about a SIRI assessment for your plant. Can't find what you are looking for?
              Our team is happy to help.
            </p>

            <div className="relative mt-6 max-w-sm overflow-hidden rounded-xl bg-gradient-to-br from-[#16305f] via-[#203f78] to-[#2c5a9e] px-4 py-4 text-white shadow-lg shadow-[#203f78]/20">
              <div aria-hidden="true" className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ddaf26]/20 blur-2xl" />
              <div className="relative flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#ddaf26] ring-1 ring-white/15">
                  <MessageCircleQuestion size={16} />
                </span>
                <h3 className="text-[15px] font-bold leading-tight">Still have questions?</h3>
              </div>
              <div className="relative mt-3 space-y-1.5 text-[13px]">
                <a href="tel:+919999765380" className="flex items-center gap-2.5 text-white/90 transition hover:text-[#ddaf26]">
                  <Phone size={14} className="text-[#ddaf26]" /> +91-9999765380
                </a>
                <a href="mailto:support@technovizautomation.com" className="flex items-center gap-2.5 break-all text-white/90 transition hover:text-[#ddaf26]">
                  <Mail size={14} className="shrink-0 text-[#ddaf26]" /> support@technovizautomation.com
                </a>
              </div>
              <Link
                to="/contact"
                className="relative mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#ddaf26] px-3.5 py-1.5 text-xs font-semibold text-[#0d1f44] transition hover:bg-[#e8bf3f] hover:-translate-y-0.5"
              >
                Contact Us <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className={`group rounded-2xl bg-white transition-all duration-300 ${
                    open
                      ? "shadow-[0_14px_40px_rgba(32,63,120,0.14)] ring-2 ring-[#203f78]"
                      : "shadow-sm ring-1 ring-gray-200 hover:ring-[#ddaf26]/60 hover:shadow-md"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-300 ${
                        open ? "bg-[#203f78] text-[#ddaf26]" : "bg-[#203f78]/[0.07] text-[#203f78]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-[15px] font-semibold sm:text-base ${open ? "text-[#203f78]" : "text-gray-800"}`}>{f.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        open ? "rotate-45 bg-[#ddaf26] text-[#0d1f44]" : "bg-gray-100 text-[#203f78] group-hover:bg-[#ddaf26]/20"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                  {/* Smooth open/close (grid rows 0fr -> 1fr) */}
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-gray-100 mx-4 sm:mx-5 pb-4 pt-3 pl-11 text-sm leading-relaxed text-gray-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
