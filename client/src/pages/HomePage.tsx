import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/ui/Button';
import {
  LANDING_ARCHIVE_PREVIEW,
  LANDING_DISCIPLINES,
  LANDING_FLAGSHIPS,
  LANDING_PROVENANCE,
  SHOWCASE_PRODUCTS,
} from '../utils/showcaseData';

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
          .fromTo('.hero-badge', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0)
          .fromTo(
            '.hero-line',
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.09 },
            0.06
          )
          .fromTo('.hero-sub', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.24)
          .fromTo(
            '.hero-cta',
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, stagger: 0.07 },
            0.32
          )
          .fromTo(
            '.hero-media',
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04, opacity: 0.85 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'expo.out',
              stagger: 0.12,
            },
            0.1
          );

        gsap.from('.discipline-card', {
          y: 14,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.disciplines-grid',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.from('.flagship-card', {
          y: 14,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.flagship-section',
            start: 'top 90%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-[#F7F6F2] text-[#141413]">
      {/* 1. Asymmetric Editorial Hero */}
      <section className="border-b border-[#D6D4CC] bg-[#F7F6F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 border-x border-[#D6D4CC]">
          <div className="lg:col-span-6 min-w-0 py-10 sm:py-16 lg:py-20 pr-0 lg:pr-12 lg:border-r border-[#D6D4CC] flex flex-col justify-between">
            <div>
              <div className="hero-badge flex items-center gap-2.5 mb-6">
                <span className="w-1.5 h-1.5 bg-[#E84C2B] inline-block" aria-hidden="true" />
                <span className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                  STUDIO ARCHIVE · 08 OBJECTS · INR PRICING
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[60px] font-bold tracking-tight leading-[0.98] text-[#141413]">
                <span className="block overflow-hidden">
                  <span className="hero-line block">Tools in </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block">
                    <span className="font-editorial italic font-normal text-[#E84C2B] pr-2">
                      aluminum,
                    </span>{' '}
                    merino,
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block">&amp; stoneware.</span>
                </span>
              </h1>

              <p className="hero-sub mt-5 text-sm sm:text-base text-[#4A4A46] max-w-lg leading-relaxed">
                Eight functional pieces for desk, brew bar, and daily commute—from CNC 75% gasket keyboards to 900D monsoon-ready packs.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/login" state={location.state} className="hero-cta">
                  <Button size="lg">
                    Sign In to Catalog
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/register" state={location.state} className="hero-cta">
                  <Button size="lg" variant="secondary">
                    Create Account
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-8 lg:mt-14 pt-4 lg:pt-5 border-t border-[#D6D4CC] grid grid-cols-3 gap-3 sm:gap-4 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
              <div>
                <p className="text-[#141413] font-semibold">Substrates</p>
                <p className="mt-1">Steel · Ripstop · Merino</p>
              </div>
              <div>
                <p className="text-[#141413] font-semibold">Pricing</p>
                <p className="mt-1">₹2,299 – ₹12,999</p>
              </div>
              <div>
                <p className="text-[#141413] font-semibold">Dispatch</p>
                <p className="mt-1">UPI · 48h Ship</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 pb-10 pt-2 lg:py-14 lg:pl-10 grid grid-cols-2 gap-3 sm:gap-5 items-start">
            <figure className="space-y-2.5">
              <div className="hero-media aspect-[4/5] overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80"
                  alt="Chrono Minimalist Analog Watch in 316L Stainless Steel & Saddle Leather"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                <span className="truncate">Fig. 01 · 316L Watch</span>
                <span className="text-[#141413] shrink-0">₹6,499</span>
              </figcaption>
            </figure>

            <figure className="space-y-2.5 sm:mt-10">
              <div className="hero-media aspect-[4/5] overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src={SHOWCASE_PRODUCTS[6].image}
                  alt="Merino Essential 12-Gauge Crewneck Sweater"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                <span className="truncate">Fig. 02 · Merino Knit</span>
                <span className="text-[#141413] shrink-0">₹3,499</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Category Index (4 Disciplines) */}
      <section className="border-b border-[#D6D4CC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-[#D6D4CC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                INDEX // 04 LINES
              </span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
                Wardrobe, transit, brew, and desk.
              </h2>
            </div>
            <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
              In stock at our Kolkata dispatch hub
            </p>
          </div>

          <div className="disciplines-grid grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC] mt-8">
            {LANDING_DISCIPLINES.map((item) => (
              <article
                key={item.code}
                className="discipline-card bg-[#F7F6F2] flex flex-col justify-between min-w-0"
              >
                <div className="aspect-[4/3] bg-[#EAE8E0] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    onLoad={() => ScrollTrigger.refresh()}
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-5 border-t border-[#D6D4CC] flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                      <span>
                        {item.code} · {item.categoryTag}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-sm sm:text-lg font-bold text-[#141413]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A4A46] leading-relaxed">{item.summary}</p>
                  </div>
                  <p className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#EAE8E0] text-xs font-mono-tech text-[#141413]">
                    {item.priceRange}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Flagship Hardware Benchmark */}
      <section className="flagship-section border-b border-[#D6D4CC] bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-[#D6D4CC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                BENCHMARK // DESK &amp; AUDIO
              </span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
                Built for eight-hour desks and five-hour flights.
              </h2>
            </div>
            <Link
              to="/login"
              state={location.state}
              className="text-xs font-mono-tech uppercase tracking-wider text-[#141413] hover:text-[#E84C2B] underline underline-offset-4 transition-colors"
            >
              Inspect full colorways &amp; specs →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {LANDING_FLAGSHIPS.map((item) => (
              <article
                key={item.sku}
                className="flagship-card bg-white border border-[#D6D4CC] flex flex-col min-w-0"
              >
                <div className="aspect-[16/10] bg-[#EAE8E0] overflow-hidden border-b border-[#D6D4CC]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    onLoad={() => ScrollTrigger.refresh()}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
                        {item.sku}
                      </span>
                      <span className="font-mono-tech text-base font-bold text-[#141413]">
                        {formatCurrency(item.price)}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#141413]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A4A46] leading-relaxed">{item.summary}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D] mr-1">
                        Finishes
                      </span>
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 border border-[#D6D4CC] inline-block"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <dl className="divide-y divide-[#EAE8E0] border-t border-[#D6D4CC]">
                      {item.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-2.5 flex items-baseline justify-between gap-4 text-xs"
                        >
                          <dt className="font-mono-tech uppercase tracking-wider text-[#71716D] shrink-0">
                            {spec.label}
                          </dt>
                          <dd className="font-mono-tech text-[#141413] text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Materials & Provenance Split */}
      <section className="border-b border-[#D6D4CC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-[#D6D4CC]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 min-w-0 py-10 lg:py-14 lg:pr-10 lg:border-r border-[#D6D4CC] flex flex-col justify-between gap-4">
              <div className="aspect-[4/5] overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src="https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?auto=format&fit=crop&w=900&q=80"
                  alt="Weatherproof ripstop pack moss and obsidian carry weave"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D] flex items-center justify-between gap-4">
                <span>900D Recycled Ripstop · YKK AquaGuard®</span>
                <span className="text-[#141413]">Urban Commuter 22L</span>
              </p>
            </div>

            <div className="lg:col-span-7 min-w-0 py-10 lg:py-14 lg:pl-12 flex flex-col justify-between gap-8">
              <div>
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                  PROVENANCE // RAW SUBSTRATES
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#141413]">
                  Honest materials that wear in, not out.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A4A46] max-w-2xl leading-relaxed">
                  Selected for Indian monsoon resilience, studio longevity, and how each surface feels in hand after years of daily use.
                </p>
              </div>

              <div className="divide-y divide-[#D6D4CC] border-y border-[#D6D4CC]">
                {LANDING_PROVENANCE.map((row) => (
                  <div key={row.code} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-4">
                      <span className="text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                        {row.code} · {row.label}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="font-display text-base font-bold text-[#141413]">
                        {row.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4A4A46] leading-relaxed">{row.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Complete Archive Preview Strip (Remaining 4 SKUs) */}
      <section className="border-b border-[#D6D4CC] bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-[#D6D4CC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                COMPLETE EDITION // IN STOCK
              </span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
                Four everyday counterparts, priced transparently in INR.
              </h2>
            </div>
            <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
              GST inclusive · Ready to dispatch
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-8">
            {LANDING_ARCHIVE_PREVIEW.map((item) => (
              <Link
                key={item.id}
                to="/login"
                state={location.state}
                className="group bg-white border border-[#D6D4CC] hover:border-[#141413] transition-colors flex flex-col min-w-0"
              >
                <div className="aspect-[4/4] bg-[#EAE8E0] overflow-hidden border-b border-[#EAE8E0]">
                  <img
                    src={item.image}
                    alt={item.name}
                    onLoad={() => ScrollTrigger.refresh()}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                      <span className="truncate">{item.category}</span>
                      <span className="text-[#141413] font-semibold shrink-0">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-sm sm:text-base font-bold text-[#141413] group-hover:text-[#E84C2B] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A4A46]">{item.specLine}</p>
                  </div>
                  <div className="pt-2.5 border-t border-[#EAE8E0] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 border border-[#D6D4CC] inline-block"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D] group-hover:text-[#141413]">
                      Sign in →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Member Access & Fulfillment Clarity */}
      <section className="bg-[#141413] text-[#F7F6F2] border-b border-[#2D2D2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-x border-[#2D2D2A]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 min-w-0">
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#9E9C95]">
                MEMBER STOREFRONT · UPI &amp; CARD CHECKOUT
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Free member account. Direct INR checkout.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8B5AC] max-w-2xl leading-relaxed">
                Sign in to switch colorways, check real-time studio inventory, save delivery addresses, and settle orders cleanly via Razorpay UPI, RuPay, cards, or netbanking.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#9E9C95]">
                <span>GST Invoice Included</span>
                <span aria-hidden="true">·</span>
                <span>24–48h Tracked Dispatch</span>
                <span aria-hidden="true">·</span>
                <span>14-Day Unworn Exchanges</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link to="/login" state={location.state}>
                <Button size="lg">
                  Sign In to Catalog
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/register" state={location.state}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-transparent! text-[#F7F6F2]! border-[#4A4A46]! hover:border-[#F7F6F2]! hover:bg-[#1E1E1C]!"
                >
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
