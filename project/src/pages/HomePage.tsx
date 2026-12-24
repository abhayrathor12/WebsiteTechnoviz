import SEO from "../components/SEO";
import { PAGE_SEO } from "../seo/pages.js";
import React, { Suspense, lazy } from "react";
import { useInView } from "react-intersection-observer";
import Hero from "../components/Hero";
import { IS_PRERENDER } from "../prerender";

// Lazy load sections
const ServicesOverview = lazy(() => import("../components/ServicesOverview"));
const ProductsSection = lazy(() => import("../components/ProductsSection"));
const CaseStudiesSection = lazy(() => import("../components/CaseStudiesSection"));
const BlogsSection = lazy(() => import("../components/BlogsSection"));
const SIRI = lazy(() => import("../components/siri.tsx"));
const ClientSection = lazy(() => import("../components/ClientSection"));
const FAQ = lazy(() => import("../components/FAQ"));
const CIO = lazy(() => import("../components/Ciosection"));
const Book = lazy(() => import("../components/book.tsx"));

const SectionLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
    {children}
  </Suspense>
);

const HomePage: React.FC = () => {
  // 👇 setup intersection observers for heavy sections
  const { ref: productsRef, inView: productsInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: servicesRef, inView: servicesInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: casesRef, inView: casesInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: blogsRef, inView: blogsInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: bookRef, inView: bookInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: siriref, inView: siriInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: faqRef, inView: faqInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div>
      <SEO {...PAGE_SEO["/"]} path="/" />
      {/* Hero loads instantly */}
      <Hero />

      {/* Products Section */}
      <div ref={productsRef}>
        {(productsInView || IS_PRERENDER) && (
          <SectionLoader>
            <ProductsSection />
          </SectionLoader>
        )}
      </div>

      {/* Services Overview */}
      <div ref={servicesRef}>
        {(servicesInView || IS_PRERENDER) && (
          <SectionLoader>
            <ServicesOverview />
            <div ref={siriref}>
              {(siriInView || IS_PRERENDER) && (
                <SectionLoader>
                  <SIRI />
                </SectionLoader>
              )}
            </div>
            <ClientSection />
            <CIO />
          </SectionLoader>
        )}
      </div>

      {/* Case Studies */}
      <div ref={casesRef}>
        {(casesInView || IS_PRERENDER) && (
          <SectionLoader>
            <CaseStudiesSection />
          </SectionLoader>
        )}
      </div>

     

      {/* Book Section */}
      <div ref={bookRef}>
        {(bookInView || IS_PRERENDER) && (
          <SectionLoader>
            <Book />
          </SectionLoader>
        )}
      </div>
       {/* Blogs - second last */}
      <div ref={blogsRef}>
        {(blogsInView || IS_PRERENDER) && (
          <SectionLoader>
            <BlogsSection />
          </SectionLoader>
        )}
      </div>

      {/* FAQ - last section */}
      <div ref={faqRef}>
        {(faqInView || IS_PRERENDER) && (
          <SectionLoader>
            <FAQ />
          </SectionLoader>
        )}
      </div>
    </div>
  );
};

export default HomePage;
