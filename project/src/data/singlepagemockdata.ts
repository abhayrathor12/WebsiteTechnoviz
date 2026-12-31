import { Service , Product } from '../types';

import {
  FileText,
  Network,
  Radio,
  Shield,
  Settings,
  Box,
  Cpu,
  ClipboardCheck,
  Battery,
  Gauge,
  Check,
  BarChart,
  
} from "lucide-react";

import siri from "../public/siri.jpg";
const quality = "/brochures/digital-checksheet-brochure.pdf"; // file lives in public/brochures (fixed URL)
const utility = "/brochures/utility360-brochure.pdf"; // file lives in public/brochures (fixed URL)
const ems = "/brochures/smartems-brochure.pdf"; // file lives in public/brochures (fixed URL)
const arvr = "/brochures/immersix-ar-vr-training-brochure.pdf"; // file lives in public/brochures (fixed URL)
const oee = "/brochures/oee-dashboard-brochure.pdf"; // file lives in public/brochures (fixed URL)
const image = "/brochures/visionai-brochure.pdf"; // file lives in public/brochures (fixed URL)


import digital_image from '../public/Digitization.webp';
import digital_image2 from '../public/digital2.webp';
import digital_image3 from '../public/digital3.webp';
import digital_image4 from '../public/digital4.webp';
import IIOT from '../public/Industry4.0 (1).webp';
import Indus from '../public/comm1.webp';
import cyber from '../public/cyber.webp';
import Automation from '../public/automation1.webp';
import Aihero from '../public/ai2.webp';

import Oeeimage1 from '../public/Oeeimage.webp';
import Oeeimage2 from '../public/oee2.webp';
import Oeeimage3 from '../public/oee3.webp';
import Oeeimage4 from '../public/oee4.webp';
import emsimage1 from '../public/emsimage.webp';
import emsimage2 from '../public/ems2.webp';
import emsimage3 from '../public/ems3.webp';
import emsimage4 from '../public/ems4.png';

import immerimage1 from '../public/immersizimage.webp';
import immerimage2 from '../public/immersi2.webp';
import immerimage3 from '../public/immersi3.webp';
import immerimage4 from '../public/immersi4.webp';
import utilityimage1 from '../public/utilityimage.webp';
import utilityimage2 from '../public/utility2.jpg';
import utilityimage3 from '../public/utility3.jpg';
import utilityimage4 from '../public/utility4.webp';
import visionimage1 from '../public/visionimage.webp';



export const services: Service[] = [
  {
    id: '1',
    hero_image: digital_image,
    title: 'Digitization',
    short_description: 'Revolutionising industries with digitization solutions that replace paperwork, streamline workflows, and enhance efficiency.',
    long_description: `
      Embracing digitization solutions in software can revolutionise operations, improve efficiency, and drive business growth. 
      Digitization is not just about implementing the latest technology; it’s about transforming how you do business.

      From automating routine tasks to implementing workflow management systems, Technoviz Automation Solution enhances operational efficiency, 
      enabling you to focus on high-value activities. With our digitization services, you can streamline processes, enhance collaboration, 
      leverage data-driven insights, and deliver exceptional customer experiences.
    `,
    category: 'Digital Transformation',
    slug: 'digitization',
    icon: FileText,
    related_products: [
      'Smart Forms Platform',
      'ERP Integration Tools',
      'Cloud Document Management',
    ],
    features: [
      'Online Production Systems',
      'E-logbooks',
      'Reports & Analysis',
      'Maintenance Management',
      'ERP Integration',
    ],
    detailed_features: [
      {
        title: 'Online Production Systems',
        description: 'Streamline production processes and optimise efficiency with real-time tracking, inventory management, and error reduction.',
      },
      {
        title: 'E-logbooks',
        description: 'Capture and store critical data digitally, ensuring compliance, transparency, and historical accessibility.',
      },
      {
        title: 'Reports & Analysis',
        description: 'Generate customizable reports, visualize trends, and gain insights for continuous process improvement.',
      },
      {
        title: 'Maintenance Management',
        description: 'Preventive scheduling, real-time monitoring, and streamlined work orders to maximise asset life.',
      },
      {
        title: 'ERP Integration',
        description: 'Seamlessly synchronise digitized systems with ERP platforms for a unified business process view.',
      },
    ],
    cta_text: 'Transform Now',
    seo_meta_title: 'Digitization Solutions',
    seo_description: 'Smart digitization solutions to eliminate paperwork and enhance industrial efficiency.',
  },
  {
    id: '2',
    hero_image: IIOT,
    title: 'Industrial IoT (IIoT)',
    short_description: 'Unite industrial processes with cutting-edge connectivity, data analytics, and automation.',
    long_description: `
      The Industrial Internet of Things (IIoT) connects machines, sensors, and systems, enabling real-time data exchange, 
      advanced analytics, and smarter decision-making. It bridges the gap between traditional OT (Operational Technology) 
      and IT (Information Technology).

      With IIoT, businesses can implement predictive maintenance, remote monitoring, and intelligent automation that 
      increases productivity while reducing downtime and costs.
    `,
    category: 'IoT',
    slug: 'iiot',
    icon: Network,
    related_products: [
      'IoT Gateways',
      'Cloud Platforms',
      'Mobile Apps',
    ],
    features: [
      'IIoT Cloud Solutions',
      'Mobility Solutions',
      'Real-time Information',
      'Visualisation Dashboards',
    ],
    detailed_features: [
      {
        title: 'IIoT Cloud Solutions',
        description: 'Secure and scalable infrastructure for real-time monitoring, predictive maintenance, and integration with industrial systems.',
      },
      {
        title: 'Mobility Solutions',
        description: 'Mobile access to live data, alerts, and workflows from anywhere for rapid decision-making.',
      },
      {
        title: 'Real-time Information',
        description: 'Data acquisition, historical analysis, and machine-to-machine communication to optimize processes.',
      },
      {
        title: 'Visualization',
        description: 'Interactive dashboards and reports that turn raw industrial data into actionable insights.',
      },
    ],
    cta_text: 'Connect Devices',
    seo_meta_title: 'Industrial IoT Services',
    seo_description: 'Seamless IoT integration for factories, machines, and industrial systems.',
  },
  {
    id: '3',
    hero_image: Indus,
    title: 'Industrial Communication',
    short_description: 'Reliable and secure communication networks tailored for industrial environments.',
    long_description: `
      Industrial Communication Solutions provide seamless data exchange, control, and monitoring across 
      manufacturing, energy, and transportation industries. From gateways and protocol conversions to 
      wireless and VSAT connectivity, we ensure your operations stay connected even in remote or 
      harsh conditions.
    `,
    category: 'Connectivity',
    slug: 'industrial-communication',
    icon: Radio,
    related_products: [
      'Protocol Converters',
      'Wireless Devices',
      'VSAT Solutions',
    ],
    features: [
      'Protocol Conversions',
      'Wireless Communication',
      'VSAT Communication',
    ],
    detailed_features: [
      {
        title: 'Protocol Conversions',
        description: 'Enable seamless communication across Modbus, Profibus, Ethernet/IP, and more.',
      },
      {
        title: 'Wireless Communication',
        description: 'Robust Wi-Fi, Bluetooth, and cellular-based industrial connectivity with enterprise-grade security.',
      },
      {
        title: 'VSAT Communication',
        description: 'Satellite-powered global coverage for remote plants, offshore facilities, and critical operations.',
      },
    ],
    cta_text: 'Explore Solutions',
    seo_meta_title: 'Industrial Communication Solutions',
    seo_description: 'Secure and scalable industrial communication services for modern factories.',
  },
  {
    id: '4',
    hero_image: cyber,
    title: 'Industrial Cybersecurity',
    short_description: 'Safeguard your IIoT and automation systems from evolving cyber threats.',
    long_description: `
      With IIoT and automation increasing connectivity, industrial systems are exposed to more 
      vulnerabilities than ever before. Technoviz provides multi-layered cybersecurity services, 
      including endpoint protection, SIEM, secure remote access, and network segmentation.
    `,
    category: 'Security',
    slug: 'cybersecurity',
    icon: Shield,
    related_products: [
      'SIEM Tools',
      'Firewalls',
      'Endpoint Protection',
    ],
    features: [
      'DLP, HIPS & Whitelisting',
      'SIEM',
      'Network Monitoring',
      'Multi-factor Authentication',
      'Backup & Disaster Recovery',
    ],
    detailed_features: [
      {
        title: 'Data Loss Prevention & Whitelisting',
        description: 'Prevent breaches by restricting processes to approved apps and monitoring sensitive data.',
      },
      {
        title: 'SIEM',
        description: 'Centralized event log collection, correlation, and threat detection for faster response.',
      },
      {
        title: 'Network Monitoring & Segmentation',
        description: 'Real-time monitoring, segmentation, and isolation of critical assets.',
      },
      {
        title: 'Secure Remote Access',
        description: 'Encrypted connectivity and MFA for authorized personnel accessing systems remotely.',
      },
      {
        title: 'Backup & Disaster Recovery',
        description: 'Protect operations from outages and ensure business continuity with reliable recovery.',
      },
    ],
    cta_text: 'Secure Now',
    seo_meta_title: 'Industrial Cybersecurity',
    seo_description: 'Comprehensive cybersecurity services for protecting industrial operations.',
  },
  {
    id: '5',
    hero_image: Automation,
    title: 'Automation Services',
    short_description: 'Streamline the future with advanced automation systems.',
    long_description: `
      Our industrial automation services cover PLCs, SCADA, electrical controls, 
      IoT controllers, and energy management systems. We integrate diverse systems 
      into seamless operations that increase efficiency, reduce downtime, and 
      improve sustainability.
    `,
    category: 'Automation',
    slug: 'automation-services',
    icon: Settings,
    related_products: [
      'PLC Systems',
      'IoT Controllers',
      'Energy Platforms',
    ],
    features: [
      'PLC/PLS Configuration',
      'SCADA Design',
      'Electrical Control Systems',
      'IIoT Controllers',
      'RFID & Barcode',
      'Energy Management Systems',
    ],
    detailed_features: [
      {
        title: 'PLC/PLS Systems',
        description: 'Custom-configured systems to automate, control, and secure processes.',
      },
      {
        title: 'SCADA Design',
        description: 'End-to-end SCADA architecture with predictive maintenance capabilities.',
      },
      {
        title: 'Electrical Control Systems',
        description: 'Reliable and safe control systems for motors, power distribution, and processes.',
      },
      {
        title: 'Energy Management Systems',
        description: 'Track and optimise energy consumption, reduce costs, and improve sustainability.',
      },
      {
        title: 'RFID & Barcode',
        description: 'Accurate inventory management and supply chain visibility with smart tracking solutions.',
      },
    ],
    cta_text: 'Automate Now',
    seo_meta_title: 'Industrial Automation Services',
    seo_description: 'Next-gen automation services for industrial plants and enterprises.',
  },
  {
    id: '6',
    hero_image: Aihero, // add your image import
    title: 'AI in Manufacturing',
    short_description: 'Leverage AI to optimize operations, predict failures, and enhance productivity.',
    long_description: `
      Our AI-powered solutions help industries optimize operations, predict equipment failures, 
      and unlock valuable insights from production data. From predictive maintenance to computer 
      vision-based quality inspection, we enable smarter and more resilient manufacturing processes.
    `,
    category: 'AI',
    slug: 'ai-manufacturing',
    icon: Cpu, // or Brain icon if available
    related_products: [
      'Predictive Maintenance Tools',
      'AI Vision Systems',
      'Digital Twin Platforms',
    ],
    features: [
      'Real-time Dashboards',
      'Performance Metrics',
      'Predictive Maintenance',
      'Computer Vision for Quality',
      'Comprehensive Reporting',
    ],
    detailed_features: [
      {
        title: 'Real-time Dashboards',
        description: 'Monitor production lines and machine health with intuitive AI-driven dashboards.',
      },
      {
        title: 'Predictive Maintenance',
        description: 'Anticipate equipment failures before they occur, reducing downtime and maintenance costs.',
      },
      {
        title: 'Computer Vision for Quality',
        description: 'Automated defect detection and quality inspection using advanced vision AI.',
      },
      {
        title: 'Performance Metrics',
        description: 'Track efficiency, cycle times, and productivity KPIs with AI-driven insights.',
      },
      {
        title: 'Comprehensive Reporting',
        description: 'AI-powered analytics for actionable insights, trend forecasting, and decision support.',
      },
    ],
    cta_text: 'Explore AI Solutions',
    seo_meta_title: 'AI in Manufacturing Solutions',
    seo_description: 'Harness the power of AI in manufacturing to boost efficiency, reduce downtime, and drive innovation.',
  },
  {
  id: '7',
  hero_image: siri, // add your image import
  title: 'Smart Industry Readiness Index (SIRI)',
  short_description: 'Assess, benchmark, and accelerate your Industry 4.0 transformation journey.',
  long_description: `
    The Smart Industry Readiness Index (SIRI) helps industries evaluate their digital maturity 
    and identify gaps in adopting Industry 4.0 technologies. Through structured assessments and 
    actionable roadmaps, Technoviz enables organizations to prioritize investments and maximize 
    their digital transformation outcomes.

    SIRI provides a comprehensive framework across key pillars—Process, Technology, and Organization—
    ensuring a balanced approach to achieving industrial excellence and future-readiness.
  `,
  category: 'Industry 4.0',
  slug: 'smart-industry-readiness-index',
  icon: BarChart, // or ClipboardCheck if preferred
  related_products: [
    'Assessment Framework Tools',
    'Digital Roadmap Platform',
    'Maturity Benchmarking Dashboard',
  ],
  features: [
    'Digital Maturity Assessment',
    'Benchmarking & Roadmapping',
    'Customized Transformation Plans',
    'KPI Tracking & Visualization',
  ],
  detailed_features: [
    {
      title: 'Digital Maturity Assessment',
      description: 'Comprehensive evaluation of processes, technology, and organization readiness for Industry 4.0.',
    },
    {
      title: 'Benchmarking & Roadmapping',
      description: 'Compare your readiness against industry standards and receive a step-by-step transformation roadmap.',
    },
    {
      title: 'Customized Transformation Plans',
      description: 'Tailored improvement strategies to align digital initiatives with business goals.',
    },
    {
      title: 'KPI Tracking & Visualization',
      description: 'Monitor key performance indicators and visualize progress toward smart industry maturity.',
    },
  ],
  cta_text: 'Assess Now',
  seo_meta_title: 'Smart Industry Readiness Index (SIRI)',
  seo_description: 'Evaluate and enhance your Industry 4.0 readiness with the Smart Industry Readiness Index (SIRI) framework.',
},

];

export const products: Product[] = [
  {
    id: 'immersix',
    icon: Box,
    name: 'Immersix (AR/VR Training)',
    headline: 'Immersix – AR/VR Training for Manufacturing',
    slug: 'immersix',
    tagline:
      'Transform workforce training with immersive AR/VR-powered modules that boost engagement, skills, and knowledge retention effectively.',
    hero_image: immerimage1,
    all_images:[immerimage1,immerimage2,immerimage3,immerimage4],
    screenshots: [],
    features: [
      'Immersive VR learning modules',
      'Skill-based simulations',
      'Faster knowledge retention',
    ],
    pricing_link: '/contact',
    vid_url:'https://youtu.be/D15RgCkqJko?si=Wl85ohE8ElXliQUG',
    cta_text: 'Learn More',
    category: 'AR/VR',
    seo_meta_title: 'Immersix - AR/VR Training Solutions',
    seo_description:
      'Revolutionize workforce training with immersive AR/VR learning experiences.',

    long_description: `Immersix redefines workforce learning by merging immersive AR and VR technologies with industrial training practices. Instead of passive, classroom-based instruction, employees are placed in interactive, risk-free 3D environments that replicate real-world challenges and machinery. Trainees can perform virtual hands-on tasks, practice complex procedures, and learn from instant visual feedback — all without operational downtime or safety risks.

The platform supports customizable modules across industries, enabling organizations to train operators, technicians, and engineers efficiently. It integrates performance analytics to track learning progress and measure skill proficiency, helping identify strengths and areas for improvement. Immersix also allows for remote access, enabling global teams to participate in the same training modules simultaneously. This combination of realism, accessibility, and analytics makes Immersix a powerful tool for enhancing workforce competency, safety awareness, and operational excellence.`,
    key_features: [
      'AR/VR immersive training modules',
      'Skill-based learning simulations',
      'Customizable industry-specific content',
      'Performance tracking and analytics',
      'Remote learning accessibility',
    ],
    benefits: [
      'Boosts workforce engagement and knowledge retention',
      'Provides safe, risk-free training environments',
      'Reduces training costs and downtime',
      'Improves worker productivity and skill readiness',
      'Scales easily across multiple teams and locations',
    ],
    applications: [
      'Manufacturing training simulations',
      'Healthcare skill development',
      'Oil & Gas safety training',
      'Construction workforce upskilling',
      'Corporate learning & onboarding',
    ],

    content_sections: [
      {
        heading: 'What is AR/VR training for manufacturing?',
        paragraphs: [
          'AR/VR training lets operators and technicians learn on realistic 3D versions of your machines and processes. In virtual reality (VR) they practise procedures in a safe simulation before touching real equipment. In augmented reality (AR) step-by-step instructions appear on top of the real machine while they work.',
          'Immersix brings both together, so new staff learn faster, mistakes happen in the simulation instead of on the line, and experienced people spend less time repeating the same training.',
        ],
      },
      {
        heading: 'What Immersix includes',
        bullets: [
          'VR simulations of machines, procedures and safety scenarios',
          'AR step-by-step guidance for operation and maintenance tasks',
          'Remote expert support, where a senior engineer guides a technician live through AR',
          'Digital work instructions that replace paper manuals',
          'Progress tracking and performance analytics for every trainee',
        ],
      },
      {
        heading: 'Ready-made or custom training modules',
        paragraphs: [
          'Start quickly with ready-made modules for common industrial training topics, or have custom modules built around your own machines, layouts and procedures, so trainees practise exactly what they will do on your shop floor.',
        ],
      },
      {
        heading: 'Works on headsets, phones and tablets',
        paragraphs: [
          'Immersix runs on VR headsets such as Meta Quest, on mixed reality headsets such as Microsoft HoloLens, and as AR on everyday phones and tablets, so you can choose the device that fits each task and budget.',
        ],
      },
      {
        heading: 'How immersive training reduces downtime',
        bullets: [
          'Faster onboarding of new operators',
          'Less dependence on a few senior experts',
          'Quicker troubleshooting with AR guidance and remote support',
          'Safer training for high-risk tasks, with no risk to people or machines',
          'The same training quality for every batch and shift',
        ],
        links: [
          { to: '/blogs/improving-workforce-skills-and-reducing-downtime-with-immersive-ar-vr-training', label: 'Read how immersive AR/VR training improved skills and reduced downtime' },
          { to: '/blogs/from-reactive-to-proactive-how-smart-manufacturers-reduce-unplanned-downtime', label: 'Read how smart manufacturers reduce unplanned downtime' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is Immersix?',
        a: 'Immersix is an AR/VR training platform for manufacturing. Trainees practise on VR simulations of real machines and get AR step-by-step guidance on the shop floor, with progress tracking for every trainee.',
      },
      {
        q: 'Which devices does Immersix support?',
        a: 'Immersix runs on VR headsets such as Meta Quest, mixed reality headsets such as Microsoft HoloLens, and on phones and tablets for AR.',
      },
      {
        q: 'Can training be built for our own machines?',
        a: 'Yes. You can use ready-made modules or have custom modules built around your own machines, layouts and procedures.',
      },
      {
        q: 'Does Immersix support remote expert help?',
        a: 'Yes. A remote expert can guide a technician live through AR, so problems are solved without waiting for a specialist to travel to the plant.',
      },
      {
        q: 'What is the difference between AR and VR training?',
        a: 'VR places the trainee in a fully virtual 3D simulation, ideal for practising before touching real equipment. AR adds digital instructions on top of the real machine, ideal for guidance during actual operation and maintenance.',
      },
    ],
  },
  {
    id: 'utility360',
    icon: Cpu,
    name: 'Utility360',
    headline: 'Utility360 – Utility Monitoring & Control System',
    slug: 'utility360',
    tagline:
      'Comprehensive utility monitoring platform delivering predictive insights, smart tracking, remote access, and energy optimization daily.',
    hero_image: utilityimage1,
    all_images:[utilityimage1,utilityimage2,utilityimage3,utilityimage4],
    screenshots: [],
    features: [
      'Smart utility tracking',
      'Predictive maintenance',
      'Remote access & control',
    ],
    pricing_link: '/contact',
    cta_text: 'Learn More',
    vid_url:'https://youtu.be/2ZHrBhEHa7A?si=AgBZ44oAtQsy4s24',
    category: 'Utility',
    seo_meta_title: 'Utility360 - Smart Utility Monitoring',
    seo_description:
      'Manage and monitor utilities with AI-powered insights and remote control.',

    long_description: `Utility360 is an intelligent IIoT-enabled platform that provides comprehensive visibility into an organization’s energy and utility consumption. It continuously collects data from devices such as pumps, compressors, chillers, and HVAC systems, translating it into actionable insights through AI-powered analytics and predictive modeling.

By integrating with existing PLCs and SCADA systems, Utility360 eliminates data silos, providing a unified dashboard for monitoring utility performance across facilities. Its predictive maintenance algorithms detect anomalies before failures occur, reducing costly downtime. The platform also enables remote monitoring and control, empowering facility managers to optimize performance from anywhere.

Designed for scalability, Utility360 adapts to industrial plants, commercial complexes, and municipal infrastructures, ensuring efficient resource utilization, sustainability compliance, and improved ROI. With its smart automation and energy optimization capabilities, Utility360 transforms everyday operations into data-driven, sustainable ecosystems.`,

    key_features: [
      'Real-time monitoring of utility systems',
      'Remote device control and automation',
      'Customizable dashboards with analytics',
      'Predictive maintenance insights',
      'Instant alerts for anomalies',
      'Seamless integration with existing infrastructure',
    ],
    benefits: [
      'Reduce downtime with predictive alerts',
      'Optimize energy and resource consumption',
      'Enhance operational oversight with remote monitoring',
      'Preventive maintenance reduces repair costs',
      'Improve overall facility efficiency',
    ],
    applications: [
      'Industrial facilities & production plants',
      'Commercial buildings & offices',
      'Municipal infrastructure management',
      'Water treatment & wastewater plants',
      'HVAC and environmental control systems',
    ],

    content_sections: [
      {
        heading: 'What is utility monitoring and control?',
        paragraphs: [
          'Utilities such as lighting, pumps, compressors, chillers and HVAC keep a factory running, but they are usually checked by hand and often run when nobody needs them. Utility monitoring and control means watching these systems live from one screen and switching or scheduling them automatically, so problems are caught early and energy is not wasted.',
          'Utility360 brings all your utility equipment onto one dashboard. Operators and maintenance teams can see how every system is running, get alerts the moment something goes wrong and control equipment from anywhere.',
        ],
      },
      {
        heading: 'What Utility360 monitors and controls',
        bullets: [
          'Lighting control by area, so each zone is switched on only when it is needed',
          'Motor control, with start, stop and status for connected motors',
          'Pumps, compressors, chillers and HVAC systems, with live running status and parameters',
          'Schedules that switch equipment on and off automatically by time, shift or day',
          'Instant alerts for abnormal conditions such as trips, high temperature or unusual running',
          'Predictive maintenance insights that flag equipment before it fails',
          'Remote monitoring and control from a PC or mobile phone',
        ],
      },
      {
        heading: 'Works with your existing equipment',
        paragraphs: [
          'Utility360 connects over Modbus RTU and Modbus TCP and reads data from PLCs, IoT gateways, energy meters and sub-meters. It works alongside your existing PLC and SCADA systems, so you can add monitoring and control without replacing the equipment you already have.',
        ],
      },
      {
        heading: 'Cloud or on-premise',
        paragraphs: [
          'Run Utility360 in the cloud for access from any site and any device, or install it on a server at your plant when data must stay on your premises. Multi-site companies can manage the utilities of every plant from one dashboard.',
        ],
      },
      {
        heading: 'How Utility360 cuts utility costs and downtime',
        bullets: [
          'Stop lights, motors and compressors running in empty areas or after production ends',
          'Catch faults early with live alerts instead of waiting for the next manual round',
          'Plan maintenance from real running data and avoid unexpected breakdowns',
          'Reduce the time spent walking the plant to check readings by hand',
        ],
        links: [
          { to: '/blogs/smart-utility-monitoring-and-control-with-utility360-in-manufacturing', label: 'Read how a factory used Utility360 for smart utility monitoring and control' },
        ],
      },
      {
        heading: 'Utility360 or SmartEMS: which do you need?',
        paragraphs: [
          'Utility360 monitors your utilities and also controls them: lighting control by area, motor control and scheduling, alongside live tracking and predictive maintenance. If you only need to measure and report energy use, with kWh, power factor, maximum demand alerts and CO₂ reports, SmartEMS is the energy monitoring system built for that.',
        ],
        links: [
          { to: '/products/smart-ems', label: 'See SmartEMS for industrial energy monitoring' },
          { to: '/blogs/energy-management-system-efficiency', label: 'Read the complete guide to industrial energy management systems' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is Utility360?',
        a: 'Utility360 is a utility monitoring and control system for factories and buildings. It shows the live status of lighting, motors, pumps, compressors, chillers and HVAC on one dashboard, sends alerts when something goes wrong and lets you control and schedule equipment remotely.',
      },
      {
        q: 'Can Utility360 control lighting and motors?',
        a: 'Yes. Utility360 supports lighting control by area, motor control and automatic schedules, so equipment runs only when it is needed.',
      },
      {
        q: 'Does Utility360 work with my existing PLCs and meters?',
        a: 'Yes. It connects over Modbus RTU and Modbus TCP and reads data from PLCs, IoT gateways, energy meters and sub-meters, and it works alongside existing SCADA systems.',
      },
      {
        q: 'Is Utility360 available on-premise?',
        a: 'Yes. Utility360 is available as a cloud solution and as an on-premise installation on your own server.',
      },
      {
        q: 'What is the difference between Utility360 and SmartEMS?',
        a: 'SmartEMS monitors and reports energy use, such as kWh, power factor, maximum demand and CO₂. Utility360 monitors your utility equipment and also controls it, with lighting control by area, motor control and scheduling.',
      },
    ],
  },
  {
    id: 'digital-checksheet',
    icon: ClipboardCheck,
    name: 'Digital Checksheet',
    headline: 'Digital Checksheet – Paperless Quality Inspection',
    slug: 'digital-checksheet',
    tagline:
      'Streamline inspections with AI-powered, paperless quality checksheets enabling automation, compliance reporting, and real-time monitoring.',
    hero_image: digital_image,
    all_images:[digital_image,digital_image2,digital_image3,digital_image4],
    screenshots: [],
    features: [
      'Mobile-friendly inspection forms',
      'IoT-enabled validation',
      'Automated compliance reports',
    ],
    pricing_link: '/contact',
    cta_text: 'Learn More',
    vid_url:'https://youtu.be/WWtxu-GAFJM?si=YRO_DTq1cYNWMdip',
    category: 'Quality',
    seo_meta_title: 'Digital Checksheet - Quality Inspection System',
    seo_description:
      'Modernize quality inspection with a smart digital checksheet system.',

    long_description: `Digital Checksheet brings digital transformation to quality control and inspection processes by replacing traditional paper-based workflows with smart, connected systems. The platform empowers inspectors to perform checks using mobile or tablet-based forms, ensuring real-time data capture, validation, and traceability across all quality operations.

Its IIoT integration enables seamless data flow from machines and sensors, allowing automated validation of key parameters during inspections. The system’s built-in analytics dashboard provides immediate visibility into non-conformities, trends, and compliance metrics. It supports automated report generation for audits and certifications, significantly reducing administrative workloads.

With customizable templates and automated notifications, Digital Checksheet ensures consistent quality standards across locations. It also enables cross-department collaboration, driving faster root-cause analysis and corrective actions. Ideal for manufacturing, pharma, and process industries, it not only boosts accuracy and efficiency but also builds a culture of accountability and continuous improvement.`,

    key_features: [
      'Mobile & tablet-friendly inspection forms',
      'IoT-enabled real-time data capture',
      'Automated compliance & audit reporting',
      'Centralized dashboards for analysis',
      'Built-in root cause analysis tools',
    ],
    benefits: [
      'Reduce paperwork and manual errors',
      'Increase speed and accuracy of inspections',
      'Ensure compliance with regulatory standards',
      'Improve product quality and consistency',
      'Enable real-time insights and corrective actions',
    ],
    applications: [
      'Manufacturing plants',
      'Process industries',
      'Automotive quality inspections',
      'Pharmaceutical compliance reporting',
      'Construction site quality assurance',
    ],

    content_sections: [
      {
        heading: 'What is a digital checksheet?',
        paragraphs: [
          'A digital checksheet is a paper inspection checklist turned into a digital form. Operators fill it in on a tablet, phone or shop-floor PC while they inspect, and every entry is saved instantly with the date, time, shift, machine and operator name.',
          'Because results are recorded as the check happens, supervisors see failed checks straight away instead of hours or days later when the paper sheets are collected.',
        ],
      },
      {
        heading: 'What you can do with Digital Checksheet',
        bullets: [
          'Convert your existing paper checklists into standard digital forms',
          'Read values automatically from machines and sensors, with manual entry for visual checks',
          'Attach photos of defects to an inspection',
          'Record defect codes and remarks for every failed check',
          'Operator sign-off and supervisor approval for each checksheet',
          'Instant alerts to supervisors when a check fails',
          'Daily and monthly reports that export to Excel and PDF',
          'A full history of every inspection for traceability and audits',
        ],
      },
      {
        heading: 'Use it on any device, even offline',
        paragraphs: [
          'Digital Checksheet runs on tablets, mobile phones and shop-floor PCs. It also works offline, so inspections can continue where the network is weak, and the data is synced as soon as the device is back online.',
        ],
      },
      {
        heading: 'Cloud or on-premise',
        paragraphs: [
          'Run Digital Checksheet in the cloud for access from every plant, or install it on a server at your site when quality data must stay on your premises.',
        ],
      },
      {
        heading: 'Why switch from paper checksheets',
        bullets: [
          'No more lost, unreadable or late paper sheets',
          'Fewer data entry errors, as machine values are read automatically',
          'Every operator and shift follows the same inspection steps',
          'Faster root cause analysis with all defect data in one place',
          'Audit-ready records available in seconds instead of searching files',
        ],
        links: [
          { to: '/blogs/digitizing-quality-inspections-eliminating-paper-based-guesswork-in-modern-manufacturing', label: 'Read how to digitize quality inspections step by step' },
          { to: '/blogs/quality-40-how-digital-technologies-support-better-manufacturing-quality', label: 'Read about Quality 4.0 and digital quality management' },
          { to: '/products/vision-ai', label: 'See VisionAI for automatic visual inspection with cameras' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a digital checksheet?',
        a: 'A digital checksheet is a paper inspection checklist turned into a digital form. Operators record results on a tablet, phone or PC during the inspection, and each entry is saved instantly with the time, shift, machine and operator.',
      },
      {
        q: 'Does Digital Checksheet work offline?',
        a: 'Yes. Inspections can be filled in without a network connection, and the data syncs automatically when the device is back online.',
      },
      {
        q: 'Can it read values from machines automatically?',
        a: 'Yes. Digital Checksheet can read values directly from machines and sensors, while operators enter visual checks, defect codes, remarks and photos.',
      },
      {
        q: 'Which devices does Digital Checksheet run on?',
        a: 'It runs on tablets, mobile phones and shop-floor PCs, so you can place it at every inspection point.',
      },
      {
        q: 'Can I export inspection reports?',
        a: 'Yes. Reports export to Excel and PDF, and every inspection is stored with a full history for traceability and audits. It is available in the cloud or on-premise.',
      },
    ],
  },
  {
    id: 'smart-ems',
    icon: Battery,
    name: 'SmartEMS',
    headline: 'SmartEMS – Industrial Energy Monitoring System',
    slug: 'smart-ems',
    tagline:
      'Live energy monitoring for factories: see kWh, kVA, power factor and maximum demand for every meter, get alerts before penalties, and report energy per shift, per product and CO₂.',
    hero_image: emsimage1,
    all_images:[emsimage1,emsimage2,emsimage3,emsimage4],
    screenshots: [],
    features: [
      'Real-time energy monitoring',
      'AI-based optimization',
      'Sustainability & carbon tracking',
    ],
    pricing_link: '/contact',
    cta_text: 'Learn More',
    vid_url:'https://youtu.be/BSUC_f_hAvI?si=vPshdrdUg_e3gM4G',
    category: 'Energy',
    seo_meta_title: 'SmartEMS - Energy Management System',
    seo_description:
      'Energy management system for cost savings, efficiency, and sustainability.',

    long_description: `SmartEMS is a cutting-edge Energy Management System that leverages IIoT and AI analytics to help industries monitor, optimize, and reduce energy consumption in real time. It connects directly to energy meters, PLCs, and equipment to collect granular data on electricity, water, gas, and compressed air usage, converting it into intuitive dashboards and actionable insights.

With advanced algorithms for load forecasting and anomaly detection, SmartEMS predicts peak demands and alerts your team in time to shed loads and minimize wastage. It offers sustainability tracking features to measure carbon footprint, generate compliance reports, and align with ESG goals. The system’s AI-driven recommendations empower managers to make data-backed decisions, leading to reduced operational costs and improved equipment life.

Scalable and cloud-compatible, SmartEMS can manage multi-site operations while ensuring centralized monitoring and benchmarking. By promoting responsible energy practices, it helps organizations achieve operational excellence, sustainability, and long-term competitiveness.`,

    key_features: [
      'Real-time monitoring of energy usage',
      'AI-powered analytics for optimization',
      'Maximum demand monitoring and alerts',
      'Instant email and SMS alerts for inefficiencies',
      'Compliance and sustainability (CO₂) reporting',
    ],
    benefits: [
      'Lower operational costs with optimized energy usage',
      'Spot energy waste such as idle running and leaks',
      'Gain preventive insights with predictive analytics',
      'Ensure compliance with environmental standards',
      'Support carbon footprint reduction initiatives',
    ],
    applications: [
      'Industrial facilities and factories',
      'Commercial & office buildings',
      'Municipal infrastructure',
      'Water treatment and wastewater plants',
      'HVAC & environmental management systems',
    ],

    content_sections: [
      {
        heading: 'What is industrial energy monitoring?',
        paragraphs: [
          'Industrial energy monitoring means measuring how much electricity, water, compressed air and gas your plant uses, live and machine by machine, instead of waiting for the monthly bill. When you can see where and when energy is used, you can find waste, avoid demand penalties and plan production around energy costs.',
          'SmartEMS collects readings from your energy meters and sub-meters every few seconds and turns them into simple dashboards, alerts and reports for the plant, each department and each machine.',
        ],
      },
      {
        heading: 'What SmartEMS monitors',
        bullets: [
          'Live kWh, kVA and power factor for every meter and sub-meter',
          'Maximum demand, with alerts before you cross your contract demand',
          'Energy per shift and energy per product (specific energy consumption)',
          'Water, compressed air and gas consumption alongside electricity',
          'Carbon (CO₂) emission reports calculated from your energy use',
          'Email and SMS alerts for high consumption, low power factor or unusual usage',
          'Daily and monthly reports that export to Excel',
          'A mobile view, so managers can check energy from anywhere',
        ],
      },
      {
        heading: 'Works with your existing meters and machines',
        paragraphs: [
          'SmartEMS connects to energy meters and sub-meters over Modbus RTU and Modbus TCP, and also reads data from PLCs and IoT gateways. You can start with the meters you already have and add more sub-meters later as you go deeper into each line or machine.',
        ],
      },
      {
        heading: 'Cloud or on-premise',
        paragraphs: [
          'Run SmartEMS in the cloud for access from any site and any device, or install it on a server at your plant when data must stay on your premises. Multi-site companies can compare plants side by side from one dashboard.',
        ],
      },
      {
        heading: 'How energy monitoring helps cut your electricity bill',
        bullets: [
          'Avoid maximum demand penalties by getting an alert before the limit is crossed',
          'Keep power factor high and avoid low power factor charges',
          'Find machines, compressors and lights that keep running when production stops',
          'Compare energy per product across shifts, lines and plants to find the best practice',
          'Back up energy-saving projects with before and after data',
        ],
      },
      {
        heading: 'SmartEMS or Utility360: which do you need?',
        paragraphs: [
          'SmartEMS is for monitoring and reporting energy use: it measures, alerts and reports. If you also want to control equipment, such as switching lighting by area, controlling motors or running schedules, Utility360 adds monitoring and control of your utilities.',
        ],
        links: [
          { to: '/products/utility360', label: 'See Utility360 for utility monitoring and control' },
          { to: '/blogs/energy-management-system-efficiency', label: 'Read the complete guide to industrial energy management systems' },
          { to: '/blogs/why-real-time-monitoring-is-essential-for-modern-manufacturing', label: 'Read why real-time monitoring is essential for modern manufacturing' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is an energy monitoring system?',
        a: 'An energy monitoring system collects live readings from energy meters and sub-meters and shows how much energy each plant, department and machine uses. It helps you find waste, track energy per product and receive alerts before costs go up.',
      },
      {
        q: 'What is the difference between energy monitoring and an energy management system (EMS)?',
        a: 'Energy monitoring is measuring and seeing your energy use. An energy management system builds on that with targets, alerts, reports and analysis so teams can act on the data. SmartEMS does both: it monitors every meter and gives you the alerts and reports to reduce consumption.',
      },
      {
        q: 'Which meters and devices does SmartEMS work with?',
        a: 'SmartEMS works with energy meters and sub-meters over Modbus RTU and Modbus TCP, and can also read data from PLCs and IoT gateways, so you can usually start with the meters you already have.',
      },
      {
        q: 'Can SmartEMS warn me before I cross maximum demand?',
        a: 'Yes. SmartEMS tracks maximum demand live and sends email or SMS alerts when demand gets close to your limit, so your team can reduce load in time.',
      },
      {
        q: 'Is SmartEMS available on-premise?',
        a: 'Yes. SmartEMS is available as a cloud solution and as an on-premise installation on your own server, with a mobile view and Excel reports in both.',
      },
    ],
  },
  {
    id: 'oee-dashboard',
    icon: Gauge,
    name: 'OEE Dashboard',
    slug: 'oee-dashboard',
    tagline:
      'Boost productivity with real-time OEE dashboards offering live insights, downtime analysis, and customizable manufacturing metrics.',
    hero_image: Oeeimage1,
    all_images:[Oeeimage1,Oeeimage2,Oeeimage3,Oeeimage4],
    screenshots: [],
    features: [
      'Downtime analysis',
      'Customizable dashboards',
      'Real-time production metrics',
    ],
    pricing_link: '/contact',
    cta_text: 'Learn More',
    category: 'Manufacturing',
    seo_meta_title: 'OEE Dashboard - Production Efficiency',
    seo_description:
      'Maximize production efficiency with live OEE monitoring dashboards.',
      vid_url:'https://youtu.be/2WyzxjfcRFg?si=B-f005ReZ-4UmogZ',
    long_description: `The OEE Dashboard is a real-time industrial analytics platform designed to give manufacturers complete control and visibility over their production efficiency. Using IIoT and cloud-based technology, it captures data directly from machines, PLCs, and sensors to calculate OEE (Availability, Performance, and Quality) in real-time.

Plant managers can visualize bottlenecks, analyze downtime causes, and monitor shift-level performance through customizable dashboards. Its intuitive interface provides both macro and micro-level insights — from plant-wide efficiency to individual machine utilization — enabling rapid decision-making and process optimization. 

The platform also includes automated data collection, event logging, and report generation, eliminating manual data entry errors. Its integration capabilities with ERP and MES systems ensure a seamless flow of production intelligence across departments. Whether it’s for daily performance reviews or strategic planning, the OEE Dashboard empowers manufacturing teams to operate at peak productivity, ensuring continuous improvement and lean manufacturing excellence.`,

    key_features: [
      'Real-time performance and availability monitoring',
      'Integration with PLCs and machine control systems',
      'Automated data capture for production metrics',
      'Downtime and efficiency tracking',
      'Cloud-enabled visualization dashboards',
      'Detailed event history with customizable reports',
    ],
    benefits: [
      'Reduce production delays via proactive alerts',
      'Enable continuous visibility into shop floor operations',
      'Track workforce and equipment productivity',
      'Strengthen compliance and quality control',
      'Save time with auto-generated analytics',
    ],
    applications: [
      'Manufacturing plants & factories',
      'Infrastructure and construction industries',
      'Petrochemical and refinery operations',
      'Power generation & distribution plants',
      'Warehousing and logistics centers',
      'Smart industrial campuses',
    ],

    content_sections: [
      {
        heading: 'What is OEE and how is it calculated?',
        paragraphs: [
          'OEE (Overall Equipment Effectiveness) measures how much of your planned production time is truly productive. It combines three factors into one score:',
        ],
        bullets: [
          'Availability: run time divided by planned production time. It drops with breakdowns, changeovers and unplanned stops.',
          'Performance: actual output compared with the ideal cycle time. It drops with slow cycles and minor stoppages.',
          'Quality: good parts divided by total parts produced. It drops with scrap and rework.',
        ],
      },
      {
        heading: '',
        paragraphs: [
          'OEE = Availability × Performance × Quality. For example, a machine with 90% availability, 95% performance and 98% quality has an OEE of about 84%. The OEE Dashboard calculates all three factors automatically from live machine data, so you never have to work it out by hand.',
        ],
      },
      {
        heading: 'What the OEE Dashboard shows',
        bullets: [
          'Live OEE, availability, performance and quality for every machine, line and plant',
          'Downtime tracking with reason codes, so you know why each stop happened',
          'Production count against target and actual cycle times',
          'Shift-wise and daily OEE reports, generated automatically',
          'A multi-plant view to compare performance across sites',
          'Email and SMS alerts when a machine stops or OEE falls below target',
        ],
      },
      {
        heading: 'Works with your existing machines',
        paragraphs: [
          'The OEE Dashboard connects to any PLC brand, as well as sensors and IoT gateways, using standard industrial protocols such as Modbus. Machines without a PLC can be connected through sensors or an IoT gateway, so older equipment can be monitored alongside new lines.',
        ],
      },
      {
        heading: 'Cloud or on-premise',
        paragraphs: [
          'Run the OEE Dashboard in the cloud for anywhere access, or install it on a server at your plant when production data must stay on site. Teams can check OEE and alerts from a mobile phone, export data to Excel, and connect the dashboard to ERP systems.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is an OEE dashboard?',
        a: 'An OEE dashboard is software that shows Overall Equipment Effectiveness in real time. It collects data from your machines and displays availability, performance, quality and downtime for each machine, line and shift, so teams can see and fix losses as they happen.',
      },
      {
        q: 'What is a good OEE score?',
        a: 'An OEE of 85% is widely considered world class, while many plants start between 40% and 60% when they first measure it. The most useful target is steady improvement from your own baseline.',
      },
      {
        q: 'Does the OEE Dashboard work with my existing PLCs and machines?',
        a: 'Yes. It connects to any PLC, to sensors and to IoT gateways using protocols such as Modbus, so you can monitor both new and older machines without replacing them.',
      },
      {
        q: 'Can the OEE Dashboard run on-premise?',
        a: 'Yes. It is available both as a cloud solution and as an on-premise installation on your own server.',
      },
      {
        q: 'Can I see OEE on my phone?',
        a: 'Yes. The dashboard works on mobile, and you can receive email and SMS alerts when a machine stops or OEE drops below target.',
      },
    ],
  },
  {
    id: 'vision-ai',
    icon: Check,
    name: 'VisionAI',
    headline: 'VisionAI – AI Visual Inspection & Safety Monitoring',
    slug: 'vision-ai',
    tagline:
      'AI-powered vision system enabling automated defect detection, object recognition, and scalable high-speed industrial quality inspection.',
    hero_image: visionimage1,
    screenshots: [],
    features: [
      'Automated defect detection',
      'Object recognition',
      'High-speed AI analysis',
    ],
    pricing_link: '/contact',
    cta_text: 'Learn More',
    category: 'AI/ML',
    seo_meta_title: 'VisionAI - AI Visual Inspection',
    seo_description:
      'VisionAI enables automated defect detection and visual inspection at scale.',
      vid_url:'https://youtu.be/7O-xiopqXfg?si=iLhI-8CSAqF1h6xR',
    long_description: `VisionAI harnesses the power of artificial intelligence and computer vision to bring automation and precision to industrial inspection and safety monitoring. Designed for high-speed environments, it integrates with existing camera systems to analyze visual data in real-time, identifying product defects, object classifications, and safety compliance issues instantly.

The platform’s deep learning models continuously evolve, improving detection accuracy across diverse materials and lighting conditions. It supports applications like defect detection, component verification, PPE compliance checks, and process monitoring — all without human intervention. VisionAI’s intuitive web dashboard provides centralized monitoring, configurable alerts, and performance analytics to ensure transparency and traceability.

From production lines to warehouse safety zones, VisionAI reduces human error, speeds up quality control, and increases operational efficiency. Its scalability and API-friendly architecture make it ideal for deployment across multiple facilities, enabling industries to maintain consistent quality, safety, and productivity at scale.`,

    key_features: [
      'AI-powered defect and anomaly detection',
      'Real-time object and part recognition',
      'PPE detection for safety compliance',
      'Web-based dashboard for centralized control',
      'High-speed AI analysis at scale',
    ],
    benefits: [
      'Prevent quality issues before they reach customers',
      'Ensure safety compliance via automated PPE checks',
      'Reduce dependency on manual inspections',
      'Improve operational visibility and accuracy',
      'Enable scalability across industries',
    ],
    applications: [
      'Industrial manufacturing plants',
      'Construction and infrastructure sites',
      'Oil & Gas and power plants',
      'Warehousing and logistics hubs',
      'Smart campuses and security facilities',
    ],

    content_sections: [
      {
        heading: 'What is AI visual inspection?',
        paragraphs: [
          'AI visual inspection uses cameras and artificial intelligence to check products and watch work areas automatically. Instead of a person looking at every part or every camera screen, the AI model analyses the video live and raises an alert the moment it sees a problem.',
          'VisionAI uses this for two jobs in one system: quality inspection on the production line, and safety and security monitoring across the plant.',
        ],
      },
      {
        heading: 'What VisionAI detects',
        bullets: [
          'Product defects and anomalies on the production line',
          'Part and component recognition, to check the right part is in the right place',
          'PPE compliance, such as missing helmets, safety vests or gloves',
          'Unauthorised people entering restricted areas',
          'Safety breaches around machines and danger zones',
        ],
      },
      {
        heading: 'Works with your existing CCTV and IP cameras',
        paragraphs: [
          'VisionAI connects to the CCTV and IP cameras you already have, so you do not need to replace your camera network to add AI. New cameras can be added for inspection points that need a closer view.',
        ],
      },
      {
        heading: 'Instant alerts',
        paragraphs: [
          'When VisionAI detects a defect or a safety breach, it can alert your team by email, SMS, a siren or hooter on site, and on the web dashboard. Every event is saved with an image, so supervisors can review what happened and see trends over time.',
        ],
      },
      {
        heading: 'Cloud, on-premise or edge',
        paragraphs: [
          'VisionAI can run in the cloud, on a server at your plant, or on an edge device next to the cameras. Running on the edge keeps response times fast and video inside your plant.',
        ],
        links: [
          { to: '/blogs/enhancing-operational-efficiency-with-visionai-image-processing-in-manufacturing', label: 'Read how VisionAI improves safety and operational efficiency' },
          { to: '/blogs/quality-40-how-digital-technologies-support-better-manufacturing-quality', label: 'Read about Quality 4.0 and digital quality management' },
          { to: '/products/digital-checksheet', label: 'See Digital Checksheet for paperless quality inspections' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is VisionAI?',
        a: 'VisionAI is an AI vision system for factories. It analyses live camera video to detect product defects, check PPE, and spot unauthorised entry into restricted areas, and it alerts your team instantly.',
      },
      {
        q: 'Can VisionAI use my existing CCTV cameras?',
        a: 'Yes. VisionAI works with existing CCTV and IP cameras, so you can add AI detection without replacing your camera network.',
      },
      {
        q: 'Can VisionAI detect PPE violations?',
        a: 'Yes. VisionAI can detect when workers are missing PPE such as helmets, safety vests or gloves, and send an alert straight away.',
      },
      {
        q: 'How does VisionAI send alerts?',
        a: 'Alerts can be sent by email and SMS, shown on the web dashboard, and trigger a siren or hooter on site. Each event is saved with an image for review.',
      },
      {
        q: 'Does VisionAI run on-premise?',
        a: 'Yes. VisionAI can run in the cloud, on an on-premise server, or on an edge device close to the cameras.',
      },
    ],
  },
];



export const productbroucher = [
  {
    id: 1,
    title: "Immersix (AR/VR Training)",
    description: "Immersive AR/VR-based industrial training modules designed to enhance workforce skills, safety, and engagement.",
    features: [
      "Interactive 3D simulations",
      "Real-world industrial scenarios",
      "Faster knowledge retention",
      "Customizable learning modules",
    ],
    icon: Settings,
    color: "from-blue-600 to-indigo-700",
    pd: arvr,
  },
  {
    id: 2,
    title: "Utility360",
    description: "IIoT-enabled utility monitoring platform offering predictive maintenance, analytics, and remote access.",
    features: [
      "Real-time data insights",
      "Predictive maintenance alerts",
      "Remote device control",
      "Customizable dashboards",
    ],
    icon: Network,
    color: "from-green-500 to-emerald-600",
    pd: utility,
  },
  {
    id: 3,
    title: "Digital Checksheet",
    description: "Smart digital inspection system replacing manual checks with automated, connected, and paperless workflows.",
    features: [
      "IoT-enabled data capture",
      "Compliance automation",
      "Real-time analytics",
      "Mobile & tablet support",
    ],
    icon: ClipboardCheck,
    color: "from-rose-500 to-red-600",
    pd: quality,
  },
  {
    id: 4,
    title: "SmartEMS",
    description: "AI-powered Energy Management System enabling real-time monitoring, optimization, and sustainability tracking.",
    features: [
      "Live energy usage tracking",
      "AI-driven optimization",
      "Sustainability analytics",
      "Carbon footprint reporting",
    ],
    icon: Battery,
    color: "from-yellow-500 to-orange-500",
    pd: ems,
  },
  {
    id: 5,
    title: "OEE Dashboard",
    description: "Real-time production monitoring tool providing actionable insights into efficiency, downtime, and performance.",
    features: [
      "Downtime tracking",
      "Custom KPI dashboards",
      "Automated data collection",
      "Performance analysis",
    ],
    icon: Gauge,
    color: "from-indigo-500 to-blue-600",
    pd: oee,
  },
  {
    id: 6,
    title: "VisionAI",
    description: "AI-based visual inspection platform for defect detection, object recognition, and industrial safety monitoring.",
    features: [
      "AI defect detection",
      "Object & PPE recognition",
      "Real-time video analytics",
      "Centralized control dashboard",
    ],
    icon: Check,
    color: "from-purple-500 to-violet-600",
    pd: image,
  },
];