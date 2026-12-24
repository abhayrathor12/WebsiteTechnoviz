import { BrowserRouter, StaticRouter, Routes, Route, Navigate, matchPath } from "react-router-dom";
import { lazyPage, type PreloadablePage } from "./prerender";

import MainLayout from "./MainLayout";
import BlankLayout from "./BlankLayout";

// Pages. The homepage loads right away; every other page downloads only when visited.
import HomePage from "./pages/HomePage";
const ServicesPage = lazyPage(() => import("./pages/ServicesPage"));
const ContactPage = lazyPage(() => import("./pages/ContactPage"));
const ProductsPage = lazyPage(() => import("./pages/ProductsPage"));
const BlogPages = lazyPage(() => import("./pages/BlogPages"));
const Casestudies = lazyPage(() => import("./pages/Casestudies"));
const SingleServicePage = lazyPage(() => import("./singlepages/servicesinglepage"));
const SiriPage = lazyPage(() => import("./pages/SiriPage"));
const SingleProductPage = lazyPage(() => import("./singlepages/productsinglepage"));
const SingleBlogPage = lazyPage(() => import("./singlepages/blogsinglepage"));
const CompanyPage = lazyPage(() => import("./pages/company"));
const BookPage = lazyPage(() => import("./pages/bookpage"));
const CoePage = lazyPage(() => import("./pages/coepage"));
const PythonPage = lazyPage(() => import("./pages/pythonpage"));
const ReactPage = lazyPage(() => import("./pages/reactpage"));
const AzurePage = lazyPage(() => import("./pages/Azurepage"));
const NetworkingPage = lazyPage(() => import("./pages/networkingpage"));
const MysqlPage = lazyPage(() => import("./pages/mysqlpage"));
const AndroidPage = lazyPage(() => import("./pages/andriodpage"));
const KnowledgePage = lazyPage(() => import("./pages/knowledgepage"));
const Webinar = lazyPage(() => import("./pages/Webinar"));
const Paymentpage = lazyPage(() => import("./pages/PaymentPage"));
const MQTTDashboard = lazyPage(() => import("./pages/MqttDashboard"));
const MasterclassPage = lazyPage(() => import("./pages/Masterclass"));
const PortalApp = lazyPage(() => import("./portal/PortalApp"));
const VerifyCertificatePage = lazyPage(() => import("./pages/VerifyCertificatePage"));
// Components
import ScrollToTop from "./components/ScrollToTop";
const Ideathon = lazyPage(() => import("./pages/IdeathonPage"));
const NotFoundPage = lazyPage(() => import("./pages/NotFoundPage"));
// Pages whose code is fetched before React takes over a prerendered page (see main.tsx)
const PRELOAD: [string, PreloadablePage<any>][] = [
  ["/services", ServicesPage],
  ["/siri", SiriPage],
  ["/services/:slug", SingleServicePage],
  ["/contact", ContactPage],
  ["/products", ProductsPage],
  ["/products/:slug", SingleProductPage],
  ["/blogs", BlogPages],
  ["/blogs/:slug", SingleBlogPage],
  ["/case-studies", Casestudies],
  ["/company", CompanyPage],
  ["/book", BookPage],
  ["/coe", CoePage],
  ["/python", PythonPage],
  ["/react", ReactPage],
  ["/azure", AzurePage],
  ["/network", NetworkingPage],
  ["/mysql", MysqlPage],
  ["/android", AndroidPage],
  ["/learning", KnowledgePage],
  ["/Smart-Manufacturing-AI-Masterclass", MasterclassPage],
  ["/verify-certificate", VerifyCertificatePage],
  ["/Webinar-Registration", Webinar],
  ["/Ideathon", Ideathon],
  ["/Aurex-Webinar-Registration", Paymentpage],
];

/** True if the code for the page at this address can be fetched in advance (used by the prerender build). */
export function canPreload(pathname: string): boolean {
  return pathname === "/" || PRELOAD.some(([path]) => matchPath({ path, end: true, caseSensitive: false }, pathname));
}

/** Downloads the code for the page at this address (no-op for the homepage). */
export function preloadRoute(pathname: string): Promise<void> {
  const hit = PRELOAD.find(([path]) => matchPath({ path, end: true, caseSensitive: false }, pathname));
  return hit ? hit[1].preload() : Promise.resolve();
}

/** `url` is only passed while prerendering at build time; in the browser the address bar is used. */
const App: React.FC<{ url?: string }> = ({ url }) => {
  const Router = url
    ? ({ children }: { children: React.ReactNode }) => <StaticRouter location={url}>{children}</StaticRouter>
    : BrowserRouter;
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* ===================== */}
        {/* ROUTES WITH LAYOUT */}
        {/* ===================== */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          {/* SIRI has its own standalone page; the old services address forwards to it */}
          <Route path="/siri" element={<SiriPage />} />
          <Route path="/services/smart-industry-readiness-index" element={<Navigate to="/siri" replace />} />
          <Route path="/services/:slug" element={<SingleServicePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<SingleProductPage />} />
          <Route path="/blogs" element={<BlogPages />} />
          <Route path="/blogs/:slug" element={<SingleBlogPage />} />
          <Route path="/case-studies" element={<Casestudies />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/coe" element={<CoePage />} />
          <Route path="/python" element={<PythonPage />} />
          <Route path="/react" element={<ReactPage />} />
          <Route path="/azure" element={<AzurePage />} />
          <Route path="/network" element={<NetworkingPage />} />
          <Route path="/mysql" element={<MysqlPage />} />
          <Route path="/android" element={<AndroidPage />} />
          <Route path="/learning" element={<KnowledgePage />} />
          <Route
            path="/Smart-Manufacturing-AI-Masterclass"
            element={<MasterclassPage />}
          />
          <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* ===================== */}
        {/* ROUTES WITHOUT LAYOUT */}
        {/* ===================== */}
        <Route element={<BlankLayout />}>
          <Route
            path="/Webinar-Registration"
            element={<Webinar />}
          />
        </Route>
        <Route element={<BlankLayout />}>
          <Route
            path="/Ideathon"
            element={<Ideathon />}
          />
        </Route>

        <Route element={<BlankLayout />}>
          <Route
            path="/Aurex-Webinar-Registration"
            element={<Paymentpage />}
          />
        </Route>
        <Route element={<BlankLayout />}>
          <Route
            path="/Live-Production"
            element={<MQTTDashboard />}
          />
        </Route>
        <Route element={<BlankLayout />}>
          <Route path="/masterportal/*" element={<PortalApp />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
