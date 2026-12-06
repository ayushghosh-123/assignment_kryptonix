import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck, Truck } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap';
import Button from '../components/ui/Button';
import { LANDING_DISCIPLINES, SHOWCASE_PRODUCTS } from '../utils/showcaseData';

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
          .fromTo('.hero-badge', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0)
          .fromTo(
            '.hero-line',
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
            0.08
          )
          .fromTo('.hero-sub', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.28)
          .fromTo(
            '.hero-cta',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
            0.38
          )
          .fromTo(
            '.hero-media',
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05, opacity: 0.85 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: 'expo.out',
              stagger: 0.14,
            },
            0.12
          );

        gsap.from('.discipline-card', {
          y: 16,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.disciplines-grid',
            start: 'top 92%',
            once: true,
          },
        });

        gsap.from('.method-step', {
          y: 14,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.method-section',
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
      {/* Architectural Pattern Hero */}
      <section className="border-b border-[#D6D4CC] bg-[#F7F6F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 border-x border-[#D6D4CC]">
          <div className="lg:col-span-7 py-14 sm:py-20 pr-0 lg:pr-12 lg:border-r border-[#D6D4CC] flex flex-col justify-between">
            <div>
              <div className="hero-badge flex flex-wrap items-center gap-3 mb-7">
                <span className="inline-block px-2.5 py-1 bg-[#E84C2B] text-white text-[11px] font-mono-tech uppercase tracking-widest">
                  PATTERN // 04
                </span>
                <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#71716D]">
                  ARCHITECTURAL CUTS · MEMBERS STOREFRONT
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] font-bold tracking-tight leading-[0.96] text-[#141413]">
                <span className="block overflow-hidden">
                  <span className="hero-line block uppercase">Built From</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block font-editorial italic font-normal text-[#E84C2B] tracking-normal py-0.5">
                    Pure Form
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block uppercase">&amp; Function.</span>
                </span>
              </h1>

              <p className="hero-sub mt-6 text-base sm:text-lg text-[#4A4A46] max-w-xl leading-relaxed">
                Quietly tailored knitwear, utilitarian carry, stoneware vessels, and tactile studio hardware produced in measured editions. Sign in or register to unlock the catalog.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/login" state={location.state} className="hero-cta">
                  <Button size="lg">
                    Login to Shop
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/register" state={location.state} className="hero-cta">
                  <Button size="lg" variant="secondary">
                    Register Account
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-14 pt-6 border-t border-dashed border-[#D6D4CC] grid grid-cols-3 gap-4 text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
              <div>
                <p className="text-[#141413] font-semibold">01 / PROPORTION</p>
                <p className="mt-1">Architectural Fit</p>
              </div>
              <div>
                <p className="text-[#141413] font-semibold">02 / CHECKOUT</p>
                <p className="mt-1">Razorpay Sandbox</p>
              </div>
              <div>
                <p className="text-[#141413] font-semibold">03 / DISPATCH</p>
                <p className="mt-1">48h Fulfillment</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 py-10 lg:py-14 lg:pl-10 grid grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <div className="hero-media relative aspect-[3/4] overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src={SHOWCASE_PRODUCTS[6].image}
                  alt="Merino Essential Knitwear silhouette"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
                FIG. 01 // APPAREL
              </p>
            </div>
            <div className="space-y-2 mt-8">
              <div className="hero-media relative aspect-[3/4] overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src={SHOWCASE_PRODUCTS[2].image}
                  alt="Chrono Minimalist Analog Timepiece"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
                FIG. 02 // TIMEPIECE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Storefront Disciplines Preview (Guest Editorial Overview Only) */}
      <section className="border-b border-[#D6D4CC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-x border-[#D6D4CC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D6D4CC]">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
                INDEX // DISCIPLINES
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
                Four focused lines across wardrobe and workspace.
              </h2>
            </div>
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
              Sign in required for catalog pricing &amp; purchasing
            </p>
          </div>

          <div className="disciplines-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC] mt-8">
            {LANDING_DISCIPLINES.map((item) => (
              <div key={item.code} className="discipline-card bg-[#F7F6F2] flex flex-col justify-between">
                <div className="aspect-[4/3] bg-[#EAE8E0] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    onLoad={() => ScrollTrigger.refresh()}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 border-t border-[#D6D4CC]">
                  <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
                    {item.code} · {item.count}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#141413]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4A4A46] leading-relaxed">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Construction Method */}
      <section className="method-section border-b border-[#D6D4CC] bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-[#D6D4CC]">
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-6 py-14 pr-0 md:pr-10 md:border-r border-[#D6D4CC] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
                  PROCESS // CONSTRUCTION
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#141413]">
                  Engineered seam by seam for structural balance.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4A4A46] leading-relaxed">
                  Inspired by tailoring schematics and industrial drafting tables, every Pattern silhouette balances articulated utility with clean studio materials.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="method-step flex gap-4 p-4 bg-white border border-[#D6D4CC]">
                    <Layers className="w-5 h-5 text-[#E84C2B] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#141413]">
                        01. Measured Material Runs
                      </p>
                      <p className="mt-1 text-sm text-[#4A4A46]">
                        Natural Australian merino wool, 316L brushed steel, and recycled ripstop shells tested for daily wear.
                      </p>
                    </div>
                  </div>
                  <div className="method-step flex gap-4 p-4 bg-white border border-[#D6D4CC]">
                    <ShieldCheck className="w-5 h-5 text-[#E84C2B] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#141413]">
                        02. Verified Member Checkout
                      </p>
                      <p className="mt-1 text-sm text-[#4A4A46]">
                        Authenticated JWT sessions and server-verified Razorpay orders ensure reliable inventory &amp; pricing.
                      </p>
                    </div>
                  </div>
                  <div className="method-step flex gap-4 p-4 bg-white border border-[#D6D4CC]">
                    <Truck className="w-5 h-5 text-[#E84C2B] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#141413]">
                        03. Tracked Fulfillment
                      </p>
                      <p className="mt-1 text-sm text-[#4A4A46]">
                        Live customer order history with transparent fulfillment statuses from confirmation to doorstep delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-6 py-12 md:pl-10 flex flex-col justify-between gap-6">
              <div className="relative flex-1 min-h-72 sm:min-h-96 overflow-hidden border border-[#D6D4CC] bg-[#EAE8E0]">
                <img
                  src={SHOWCASE_PRODUCTS[5].image}
                  alt="Urban Commuter Weatherproof Carry Detail"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#141413]/92 text-[#F7F6F2] px-3 py-1.5 text-[10px] font-mono-tech uppercase tracking-widest">
                  PATTERN // FIELD CARRY SPEC
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#D6D4CC] pt-6">
                <span className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
                  Ready to explore the private catalog?
                </span>
                <Link to="/register" state={location.state}>
                  <Button variant="dark">Create Member Access</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast Architectural CTA Band */}
      <section className="bg-[#E84C2B] text-white border-b border-[#141413]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-x border-white/25">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono-tech uppercase tracking-widest text-white/85">
                DROP 04 // PRIVATE STOREFRONT
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Sign in to browse the full catalog and checkout securely.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/login" state={location.state}>
                <Button variant="dark" size="lg">
                  Login →
                </Button>
              </Link>
              <Link to="/register" state={location.state}>
                <Button variant="secondary" size="lg">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
