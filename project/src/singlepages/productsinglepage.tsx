import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from "react-router-dom";
import SEO, { fitDescription, withBrand } from "../components/SEO";
import { PRODUCT_SEO } from "../seo/pages.js";
import {
  ArrowLeft, CheckCircle, Mail, PlayCircle, Lightbulb, Award, Zap,
  ChevronLeft, ChevronRight, ArrowRight, FileText, Download, BookOpen, HelpCircle
} from 'lucide-react';
import { products, productbroucher } from "../data/singlepagemockdata";

const SECTION_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Key Features' },
  { id: 'benefits', label: 'Benefits & Applications' },
  { id: 'details', label: 'Details' },
  { id: 'demo', label: 'Demo' },
  { id: 'faqs', label: 'FAQs' },
];

const SectionTitle = ({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) => (
  <div className={`mb-10 ${center ? 'text-center mx-auto max-w-2xl' : ''}`}>
    {eyebrow && (
      <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#ddaf26] mb-2">{eyebrow}</span>
    )}
    <h2 className="text-3xl md:text-4xl font-bold text-[#203f78]">{title}</h2>
    <div className={`h-1 w-16 bg-[#ddaf26] rounded-full mt-4 ${center ? 'mx-auto' : ''}`} />
    {subtitle && <p className="text-gray-600 text-lg mt-4">{subtitle}</p>}
  </div>
);

const SingleProductPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.slug === slug);
  const sliderImages = product
    ? (product.all_images && product.all_images.length > 0 ? product.all_images : [product.hero_image])
    : [];

  // Hero image auto-slider
  useEffect(() => {
    setCurrentImageIndex(0);
    if (sliderImages.length < 2) return;
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slug, sliderImages.length]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <SEO title="Product Not Found | Technoviz Automation" description="The product you are looking for could not be found." noindex />
        <p>Product not found.</p>
      </div>
    );
  }

  const brochure = productbroucher.find((b) => b.title === product.name);
  const hasDetails = (product.content_sections?.length ?? 0) > 0;
  const hasFaqs = (product.faqs?.length ?? 0) > 0;
  const navItems = SECTION_NAV.filter(n =>
    (n.id !== 'details' || hasDetails) && (n.id !== 'faqs' || hasFaqs) && (n.id !== 'demo' || product.vid_url)
  );

  const nextSlide = () => setCurrentImageIndex(prev => (prev + 1) % sliderImages.length);
  const prevSlide = () => setCurrentImageIndex(prev => (prev === 0 ? sliderImages.length - 1 : prev - 1));

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const videoSrc = product.vid_url
    ? (product.vid_url.includes("youtube.com")
      ? product.vid_url
      : `https://www.youtube.com/embed/${product.vid_url.split("/").pop()?.split("?")[0]}`)
    : '';

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title={PRODUCT_SEO[product.slug]?.title ?? withBrand(product.seo_meta_title)}
        description={PRODUCT_SEO[product.slug]?.description ?? fitDescription(product.tagline, product.seo_description)}
        path={`/products/${product.slug}`}
        image={product.hero_image}
      />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden text-white bg-gradient-to-br from-[#203f78] via-[#1b3566] to-[#122648]">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#ddaf26]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-24">
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> All Products
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#ddaf26]/20 text-[#f3d27a] border border-[#ddaf26]/40 px-3 py-1 rounded-full text-sm font-medium mb-5">
                {product.category}
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">{product.headline ?? product.name}</h1>
              <p className="text-lg lg:text-xl text-blue-100 leading-relaxed mb-8">{product.tagline}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-[#ddaf26] text-[#122648] px-8 py-4 rounded-lg font-semibold hover:bg-[#e8c04a] transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" /> Get Started
                </Link>
                {product.vid_url && (
                  <button
                    onClick={() => scrollTo('demo')}
                    className="border-2 border-white/70 px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#203f78] transition-all flex items-center justify-center gap-2"
                  >
                    <PlayCircle className="w-5 h-5" /> Watch Demo
                  </button>
                )}
              </div>
            </div>

            {/* Image slider */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-4 shadow-2xl">
                <div className="relative overflow-hidden rounded-xl bg-gray-50">
                  <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}>
                    {sliderImages.map((img, i) => (
                      <img key={i} src={img} alt={`${product.name} screenshot ${i + 1}`} className="w-full h-72 object-contain flex-shrink-0" />
                    ))}
                  </div>
                  {sliderImages.length > 1 && (
                    <>
                      <button onClick={prevSlide} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#203f78]/70 hover:bg-[#203f78] text-white p-2 rounded-full">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button onClick={nextSlide} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#203f78]/70 hover:bg-[#203f78] text-white p-2 rounded-full">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
                {sliderImages.length > 1 && (
                  <div className="flex justify-center gap-2 mt-3">
                    {sliderImages.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Show image ${i + 1}`}
                        onClick={() => setCurrentImageIndex(i)}
                        className={`h-2 rounded-full transition-all ${i === currentImageIndex ? 'w-6 bg-[#203f78]' : 'w-2 bg-gray-300'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Quick features ───────── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {product.features?.map((feature: string, i: number) => (
            <div key={i} className="bg-white rounded-xl p-4 md:p-5 shadow-lg border border-gray-100 flex items-center gap-4">
              <div className="bg-[#203f78] p-2.5 rounded-lg flex-shrink-0">
                <Zap className="w-5 h-5 text-[#ddaf26]" />
              </div>
              <span className="font-semibold text-gray-900">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── Section navigation (jump links, no tabs) ───────── */}
      <nav className="sticky top-16 lg:top-20 z-30 mt-10 bg-white/95 backdrop-blur border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2">
            {navItems.map(n => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); scrollTo(n.id); }}
                className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:text-[#203f78] hover:bg-blue-50"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ───────── Overview + brochure ───────── */}
        <section id="overview" className="scroll-mt-40 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <SectionTitle eyebrow="Overview" title={`About ${product.name}`} />
              <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
                {product.long_description.split(/\n\s*\n/).map((para: string, i: number) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-40 self-start">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-[#203f78] to-[#2c5299] p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blue-200">Brochure</p>
                    <h3 className="text-lg font-bold text-white">{brochure?.title || product.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {brochure?.description || `Download full details about ${product.name}.`}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {(brochure?.features || ["Technical specifications", "Use cases", "Implementation guide"]).map((f: string, i: number) => (
                      <li key={i} className="flex items-center text-gray-700 text-sm">
                        <CheckCircle className="w-4 h-4 text-[#ddaf26] mr-2 flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  {brochure?.pd && (
                    <a
                      href={brochure.pd}
                      download
                      className="w-full bg-[#203f78] hover:bg-[#ddaf26] text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" /> Download Brochure
                    </a>
                  )}
                  <Link
                    to="/contact"
                    className="mt-3 w-full border-2 border-[#203f78] text-[#203f78] hover:bg-[#203f78] hover:text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail className="w-5 h-5" /> Book a Demo
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ───────── Key features ───────── */}
        <section id="features" className="scroll-mt-40 py-16 border-t border-gray-200">
          <SectionTitle eyebrow="Capabilities" title="Key Features" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {product.key_features?.map((feature: string, i: number) => (
              <div key={i} className="group bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#203f78]/30 transition-all">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 text-[#203f78] font-bold flex items-center justify-center group-hover:bg-[#203f78] group-hover:text-white transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-semibold text-gray-900 leading-snug pt-2">{feature}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ───────── Benefits & applications ───────── */}
        <section id="benefits" className="scroll-mt-40 py-16 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[#ddaf26]/15 p-2.5 rounded-lg"><Award className="w-6 h-6 text-[#b88d12]" /></div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#203f78]">Benefits</h2>
              </div>
              <ul className="space-y-4">
                {product.benefits?.map((benefit: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#203f78] rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white/15 p-2.5 rounded-lg"><Lightbulb className="w-6 h-6 text-[#ddaf26]" /></div>
                <h2 className="text-2xl md:text-3xl font-bold">Applications</h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.applications?.map((app: string, i: number) => (
                  <li key={i} className="bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-blue-50 text-sm font-medium">
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── Detailed content sections ───────── */}
        {hasDetails && (
          <section id="details" className="scroll-mt-40 py-16 border-t border-gray-200">
            <div className="max-w-4xl">
              {product.content_sections!.map((sec, i) => (
                <div key={i} className={sec.heading ? (i === 0 ? '' : 'mt-12') : 'mt-4'}>
                  {sec.heading && <h2 className="text-2xl md:text-3xl font-bold text-[#203f78] mb-4">{sec.heading}</h2>}
                  {sec.paragraphs?.map((p, j) => (
                    <p key={j} className="text-gray-700 text-lg leading-relaxed mb-4">{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                      {sec.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-3 bg-white rounded-lg border border-gray-100 p-4">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.links && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {sec.links.map((l, j) => (
                        <Link
                          key={j}
                          to={l.to}
                          className="group flex items-start gap-3 bg-blue-50 hover:bg-[#203f78] rounded-lg p-4 transition-colors"
                        >
                          <BookOpen className="w-5 h-5 text-[#203f78] group-hover:text-[#ddaf26] mt-0.5 flex-shrink-0" />
                          <span className="text-[#203f78] group-hover:text-white font-semibold text-sm">{l.label} →</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ───────── Demo video ───────── */}
        {product.vid_url && (
          <section id="demo" className="scroll-mt-40 py-16 border-t border-gray-200">
            <SectionTitle eyebrow="Demo" title={`See ${product.name} in Action`} subtitle="Watch how it works on a real shop floor" center />
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 max-w-4xl mx-auto">
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={videoSrc}
                  title={`${product.name} demo video`}
                  frameBorder="0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </section>
        )}

        {/* ───────── FAQs ───────── */}
        {hasFaqs && (
          <section id="faqs" className="scroll-mt-40 py-16 border-t border-gray-200">
            <SectionTitle eyebrow="FAQs" title={`${product.name}: common questions`} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.faqs!.map((f, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="flex items-start gap-3 font-semibold text-lg text-gray-900 mb-2">
                    <HelpCircle className="w-5 h-5 text-[#ddaf26] mt-1 flex-shrink-0" />
                    <span>{f.q}</span>
                  </h3>
                  <p className="text-gray-700 leading-relaxed pl-8">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ───────── Explore all products (grid, no slider) ───────── */}
        <section className="py-16 border-t border-gray-200">
          <SectionTitle eyebrow="Our Products" title="Explore More Products" subtitle="Discover other solutions for smart manufacturing" center />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => {
              const current = p.slug === product.slug;
              return (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  aria-current={current ? 'page' : undefined}
                  className={`group flex flex-col bg-white rounded-2xl border overflow-hidden transition-all ${current
                    ? 'border-[#ddaf26] ring-2 ring-[#ddaf26]/40 shadow-md'
                    : 'border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1'}`}
                >
                  <div className="relative bg-gray-50 p-4">
                    <img src={p.hero_image} alt={p.name} loading="lazy" className="w-full h-44 object-contain" />
                    <span className="absolute top-3 left-3 bg-white/90 text-[#203f78] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                      {p.category}
                    </span>
                    {current && (
                      <span className="absolute top-3 right-3 bg-[#ddaf26] text-[#122648] px-3 py-1 rounded-full text-xs font-semibold">
                        Viewing now
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{p.name}</h3>
                    <p className="text-gray-600 text-sm mb-5 line-clamp-2 flex-1">{p.tagline}</p>
                    <span className={`inline-flex items-center gap-2 font-semibold text-sm ${current ? 'text-gray-400' : 'text-[#203f78] group-hover:text-[#ddaf26]'}`}>
                      {current ? 'You are on this page' : 'Learn more'} {!current && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ───────── Final CTA ───────── */}
        <section className="pb-20">
          <div className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-white bg-gradient-to-br from-[#203f78] to-[#122648]">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#ddaf26]/15 blur-3xl" />
            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Ready to get started with {product.name}?</h2>
                <p className="text-blue-100 text-lg">Talk to our team for a personalised demo for your plant.</p>
              </div>
              <Link
                to="/contact"
                className="flex-shrink-0 bg-[#ddaf26] text-[#122648] px-8 py-4 rounded-lg font-semibold hover:bg-[#e8c04a] transition-colors inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" /> Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SingleProductPage;
