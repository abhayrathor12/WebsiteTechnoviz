import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight, BookOpen, UserCheck, Lightbulb, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../public/Techlogo.webp";
import { services, products } from "../data/mockData";
import { SiPython, SiReact, SiMysql, SiAndroid } from "react-icons/si";
import AZuree from "../public/az.png";

// Masterclass navbar link: navy button with a light sweep + gentle float (see .nav-shine in index.css)
const MASTERCLASS_LINK_STYLE = "nav-shine";

const megaMenuContent = {
  services: {
    title: "Our Services",
    exploreAllLink: "/services",
    exploreAllText: "Explore All Services",
    sections: services.map((s) => ({
      icon: s.icon ? <s.icon className="w-6 h-6" /> : "✨",
      title: s.title,
      description: s.medium_description,
      link: `/services/${s.slug}`,
    })),
  },
  solutions: {
    title: "Our Solutions",
    exploreAllLink: "/products",
    exploreAllText: "Explore All Products",
    sections: products.map((p) => ({
      icon: p.icon ? <p.icon className="w-6 h-6" /> : "✨",
      title: p.name,
      description: p.tagline,
      link: `/products/${p.slug}`,
    })),
  },
  learning: {
    title: "Learning Center",
    exploreAllLink: "/Learning",
    sections: [
      {
        icon: <BookOpen className="w-6 h-6" />,
        title: "Book",
        description: "Comprehensive guides, industry reports, and technical documentation to enhance your knowledge and skills.",
        link: "/book",
      },
      {
        icon: <UserCheck className="w-6 h-6" />,
        title: "In Person Training",
        description: "Center of Excellence insights, frameworks, and strategies to drive innovation, standardization, and organizational excellence.",
        link: "/coe",
      },
      {
        icon: <Lightbulb className="w-6 h-6" />,
        title: "Online Training Module",
        description: "Streamlined Lifecycle Management methodologies and best practices for optimal project delivery and resource optimization.",
        link: "/Learning",
      },
    ],
    technologies: [
      {
        icon: <SiPython className="w-6 h-6 text-[#3776AB]" />,
        title: "Python",
        description: "Utilize Python for versatile and powerful solutions, from web development to data analysis. Our Python expertise ensures efficient and effective project outcomes.",
        link: "/python",
      },
      {
        icon: <SiReact className="w-6 h-6 text-[#61DAFB]" />,
        title: "React",
        description: "Develop engaging and interactive user interfaces with React. Our React services focus on building fast, scalable, and maintainable applications.",
        link: "/react",
      },
      {
        icon: <img src={AZuree} alt="Azure" className="w-6 h-6" />,
        title: "Azure",
        description: "Leverage Microsoft Azure to build, deploy, and manage applications through a global network of data centers.",
        link: "/azure",
      },
      {
        icon: <span className="w-6 h-6 text-blue-600">🌐</span>,
        title: "Networking",
        description: "Enhance connectivity and security with our networking expertise.",
        link: "/network",
      },
      {
        icon: <SiMysql className="w-6 h-6 text-orange-600" />,
        title: "MySQL",
        description: "Harness the power of MySQL for efficient database management.",
        link: "/mysql",
      },
      {
        icon: <SiAndroid className="w-6 h-6 text-green-600" />,
        title: "Android",
        description: "Build powerful and user-friendly mobile applications with Android.",
        link: "/android",
      },
    ],
    // Self Learning Modules (external sites), shown under their own heading in Learning
    selfLearning: [
      {
        icon: <span className="text-2xl">🥽</span>,
        title: "XRFORGE",
        description: "Augmented and Virtual Reality-based Structured Learning Modules for immersive, hands-on industrial training experiences.",
        link: "https://slm.technovizautomation.com/AR-VR", // AR/VR SLM frontend
      },
      {
        icon: <span className="text-2xl">🔧</span>,
        title: "PLC to Cloud IIoT Smart Manufacturing",
        description: "Programmable Logic Controller Structured Learning Modules designed for practical industrial automation and control training.",
        link: "https://slm.technovizautomation.com/login", // SLM frontend
      },
    ],
  },
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  // Timers live in refs so starting/stopping them does not re-render the menu
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mobileDropdowns, setMobileDropdowns] = useState<{ [key: string]: boolean }>({});
  const location = useLocation();
  const phoneNumber = "+91-9999765380";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navItems: {
    name: string;
    path: string;
    hasDropdown: boolean;
    isHoverOnly: boolean;
    highlight?: boolean;
    external?: boolean;
  }[] = [
    { name: "Home", path: "/", hasDropdown: false, isHoverOnly: false },
    { name: "Services", path: "/services", hasDropdown: true, isHoverOnly: false },
    { name: "Solutions", path: "/products", hasDropdown: true, isHoverOnly: false },
    { name: "SIRI", path: "/siri", hasDropdown: false, isHoverOnly: false },
    { name: "Insights", path: "/case-studies", hasDropdown: false, isHoverOnly: false },
    { name: "Company", path: "/company", hasDropdown: false, isHoverOnly: false },
    { name: "Learning", path: "/learning", hasDropdown: true, isHoverOnly: false },
    { name: "Live Demo", path: "https://worksp.pythonanywhere.com", hasDropdown: false, isHoverOnly: false, external: true }, // opens the demo site in a new tab
    { name: "Contact", path: "/contact", hasDropdown: false, isHoverOnly: false },
    { name: "Masterclass", path: "/Smart-Manufacturing-AI-Masterclass", hasDropdown: false, isHoverOnly: false, highlight: true },
  ];


  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // How long the menu stays open after the mouse leaves it, and how long the mouse must
  // rest on another menu item before the open menu switches to it. The switch delay lets
  // people move diagonally from "Services" down into its panel across "Solutions"
  // without the panel changing under them.
  const CLOSE_DELAY = 350;
  const SWITCH_DELAY = 220;

  const clearTimers = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (switchTimer.current) clearTimeout(switchTimer.current);
    closeTimer.current = null;
    switchTimer.current = null;
  };

  useEffect(() => clearTimers, []);

  const handleMouseEnter = (itemName: string) => {
    const key = itemName.toLowerCase();
    const hasMenu = Boolean(megaMenuContent[key as keyof typeof megaMenuContent]);
    if (!hasMenu) {
      // Passing over a plain link: let an open menu close on the normal delay
      if (activeDropdown && !closeTimer.current) {
        closeTimer.current = setTimeout(() => setActiveDropdown(null), CLOSE_DELAY);
      }
      return;
    }
    clearTimers();
    if (!activeDropdown) {
      setActiveDropdown(key);
    } else if (activeDropdown !== key) {
      switchTimer.current = setTimeout(() => setActiveDropdown(key), SWITCH_DELAY);
    }
  };

  const handleMouseLeave = () => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
    switchTimer.current = null;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), CLOSE_DELAY);
  };

  const handleDropdownMouseEnter = () => {
    clearTimers();
  };

  const toggleMobileDropdown = (itemName: string) => {
    const key = itemName.toLowerCase();
    setMobileDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Internal pages use <Link>; external sites (http...) open in a new tab
  const MenuLink = ({ link, onClick, className, children }: {
    link: string;
    onClick?: () => void;
    className?: string;
    children: React.ReactNode;
  }) =>
    link.startsWith("http") ? (
      <a href={link} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
    ) : (
      <Link to={link} onClick={onClick} className={className}>
        {children}
      </Link>
    );

  // Menu items in groups. Learning has three headed groups:
  // Services, Self Learning Modules, Technologies. Other menus have one group without a heading.
  const menuGroups = (content: any): { heading: string; items: any[] }[] => {
    const hasGroups = (content.technologies?.length || 0) > 0 || (content.selfLearning?.length || 0) > 0;
    return [
      { heading: hasGroups ? "Services" : "", items: content.sections || [] },
      { heading: "Self Learning Modules", items: content.selfLearning || [] },
      { heading: "Technologies", items: content.technologies || [] },
    ].filter((group) => group.items.length > 0);
  };

  const renderMegaMenu = (key: string, content: any) => (
    <motion.div
      key={key}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.1 } }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t-4 border-[#ddaf26] z-50 max-h-[80vh] overflow-y-auto"
      onMouseEnter={handleDropdownMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-[#0B2B5A] mb-2">{content.title}</h3>
            <div className="w-20 h-1 bg-[#ddaf26]"></div>
          </div>
          {content.exploreAllText && (
            <Link
              to={content.exploreAllLink}
              onClick={() => setActiveDropdown(null)}
              className="group flex items-center space-x-2 text-[#203f78] hover:text-[#ddaf26] font-semibold transition-all duration-300"
            >
              <span>{content.exploreAllText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          )}
        </div>
        {menuGroups(content).map((group, groupIndex, groups) => (
          <div key={group.heading || "items"} className={groupIndex < groups.length - 1 ? "mb-8" : ""}>
            {group.heading && (
              <h4 className="text-lg font-semibold text-[#0B2B5A] mb-4 flex items-center">
                <span className="mr-2">{group.heading}</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </h4>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((item: any, index: number) => (
                <MenuLink
                  key={`${group.heading}-${index}`}
                  link={item.link}
                  onClick={() => setActiveDropdown(null)}
                  className="group p-6 rounded-lg hover:border-[#ddaf26] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl mb-4 text-[#203f78] group-hover:text-[#ddaf26]">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-[#0B2B5A] mb-2 group-hover:text-[#ddaf26] transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </MenuLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-[#0B2B5A] font-bold text-xl shrink-0">
            <img src={logo} alt="TechnoViz Automation" className="h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex self-stretch items-stretch space-x-3 xl:space-x-5 lg:mx-4">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative flex items-center"
                onMouseEnter={() => handleMouseEnter(item.name)}
                onMouseLeave={handleMouseLeave}
              >
                {item.isHoverOnly ? (
                  // ✅ NO CLICK — PURE HOVER
                  <div className="flex items-center space-x-1 text-sm font-medium text-gray-700 cursor-default select-none">
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === item.name.toLowerCase() ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </div>
                ) : item.external ? (
                  // External site (Live Demo): new tab
                  <a
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex items-center space-x-1 text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#ddaf26]"
                  >
                    <span>{item.name}</span>
                  </a>
                ) : (
                  // ✅ NORMAL LINK
                  <Link
                    to={item.path}
                    onClick={item.name === "Home" ? handleHomeClick : undefined}
                    className={item.highlight
                      ? `${MASTERCLASS_LINK_STYLE} ${location.pathname === item.path ? "is-active" : ""} relative flex items-center text-sm font-bold`
                      : `relative flex items-center space-x-1 text-sm font-medium transition-colors duration-200 hover:text-[#ddaf26] ${location.pathname === item.path ? "text-[#ddaf26]" : "text-gray-700"}`}
                  >
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === item.name.toLowerCase() ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Right — polished card-style CTA block */}
          <div className="hidden lg:flex items-center shrink-0">
            <div className="flex items-center gap-0 rounded-xl overflow-hidden border border-[#ddaf26]/30 shadow-sm">
              {/* Phone segment */}
              <a
                href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#0B2B5A] hover:bg-[#0a2550] transition-colors duration-200 group"
              >
                <Phone className="w-3.5 h-3.5 text-[#ddaf26] shrink-0" />
                <span className="text-white text-xs font-semibold tracking-wide whitespace-nowrap">
                  {phoneNumber}
                </span>
              </a>
              {/* Webinar button hidden for now – uncomment the divider + Link to bring it back
              <div className="w-px h-full bg-[#ddaf26]/40 self-stretch" />
              <Link
                to="/Webinar-Registration"
                className="flex items-center gap-1.5 px-4 py-2.5 bg-[#ddaf26] hover:bg-[#c9a020] transition-colors duration-200 group"
              >
                <span className="text-white text-xs font-bold tracking-wide whitespace-nowrap">
                  Register for Webinar
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
              */}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mega Menu */}
      <AnimatePresence>
        {activeDropdown && megaMenuContent[activeDropdown as keyof typeof megaMenuContent] && (
          renderMegaMenu(activeDropdown, megaMenuContent[activeDropdown as keyof typeof megaMenuContent])
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <div key={item.name}>
                    {item.hasDropdown ? (
                      <>
                        <div className="flex items-center justify-between">
                          {/* Hover-only menus on mobile: just label, no link */}
                          {item.isHoverOnly ? (
                            <span
                              className="flex items-center space-x-1 text-sm font-medium text-gray-700 cursor-default"
                            >
                              <span>{item.name}</span>
                              {item.hasDropdown && (
                                <ChevronDown
                                  className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === item.name.toLowerCase() ? "rotate-180" : ""
                                    }`}
                                />
                              )}
                            </span>
                          ) : (
                            <Link
                              to={item.path}
                              onClick={item.name === "Home" ? handleHomeClick : undefined}
                              className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-200 hover:text-[#ddaf26] ${location.pathname === item.path ? "text-[#ddaf26]" : "text-gray-700"
                                }`}
                            >
                              <span>{item.name}</span>
                              {item.hasDropdown && (
                                <ChevronDown
                                  className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === item.name.toLowerCase() ? "rotate-180" : ""
                                    }`}
                                />
                              )}
                            </Link>
                          )}
                          <button
                            onClick={() => toggleMobileDropdown(item.name)}
                            className="p-2 text-gray-500 hover:text-[#ddaf26]"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${mobileDropdowns[item.name.toLowerCase()] ? "rotate-180" : ""
                                }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {mobileDropdowns[item.name.toLowerCase()] &&
                            megaMenuContent[item.name.toLowerCase() as keyof typeof megaMenuContent] && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="ml-4 mt-2 space-y-3 border-l-2 border-[#ddaf26] pl-4"
                              >
                                {menuGroups(megaMenuContent[item.name.toLowerCase() as keyof typeof megaMenuContent]).map((group) => (
                                  <div key={group.heading || "items"}>
                                    {group.heading && (
                                      <p className="pt-1 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                        {group.heading}
                                      </p>
                                    )}
                                    {group.items.map((entry: any, index: number) => (
                                      <MenuLink
                                        key={`${group.heading}-mobile-${index}`}
                                        link={entry.link}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block group"
                                      >
                                        <div className="flex items-start space-x-3 py-2">
                                          <div className="text-[#203f78] group-hover:text-[#ddaf26] transition-colors duration-200">
                                            {entry.icon}
                                          </div>
                                          <div className="flex-1">
                                            <h5 className="text-sm font-medium text-[#0B2B5A] group-hover:text-[#ddaf26] transition-colors duration-200">
                                              {entry.title}
                                            </h5>
                                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                              {entry.description}
                                            </p>
                                          </div>
                                        </div>
                                      </MenuLink>
                                    ))}
                                  </div>
                                ))}
                                {megaMenuContent[item.name.toLowerCase() as keyof typeof megaMenuContent].exploreAllText && (
                                  <Link
                                    to={megaMenuContent[item.name.toLowerCase() as keyof typeof megaMenuContent].exploreAllLink}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center space-x-2 text-[#203f78] hover:text-[#ddaf26] font-medium text-sm py-2 group"
                                  >
                                    <span>
                                      {megaMenuContent[item.name.toLowerCase() as keyof typeof megaMenuContent].exploreAllText}
                                    </span>
                                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                                  </Link>
                                )}
                              </motion.div>
                            )}
                        </AnimatePresence>
                      </>
                    ) : item.external ? (
                      <a
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#ddaf26] py-2"
                      >
                        <span>{item.name}</span>
                      </a>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={(e) => {
                          if (item.name === "Home" && location.pathname === "/") {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }
                          setIsMenuOpen(false);
                        }}
                        className={item.highlight
                          ? `${MASTERCLASS_LINK_STYLE} ${location.pathname === item.path ? "is-active" : ""} inline-flex self-start items-center text-sm font-bold my-1`
                          : `flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-[#ddaf26] py-2 ${location.pathname === item.path ? "text-[#ddaf26]" : "text-gray-700"}`}
                      >
                        <span>{item.name}</span>
                      </Link>
                    )}
                  </div>
                ))}

                {/* Mobile CTA block */}
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  {/* Webinar button hidden for now – uncomment to bring it back
                  <Link
                    to="/Webinar-Registration"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full bg-[#ddaf26] hover:bg-[#c9a020] text-white px-6 py-3 rounded-lg font-bold text-sm transition-colors duration-200"
                  >
                    Register for Webinar
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  */}
                  <a
                    href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-2 w-full bg-[#0B2B5A] hover:bg-[#0a2550] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200"
                  >
                    <Phone className="w-4 h-4 text-[#ddaf26]" />
                    {phoneNumber}
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header >
  );
};

export default Header;