import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles, Zap, Code, Palette, ShoppingCart, Fingerprint, Shield } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { GridAnimation } from '@/lib/particleGrid';
import { trpc } from '@/providers/trpc';
import { asset } from '@/lib/asset';
import { fallbackServices, fallbackTestimonials } from '@/lib/fallback-content';

const serviceIcons: Record<string, React.ReactNode> = {
  Code: <Code size={24} />,
  Blocks: <Sparkles size={24} />,
  Palette: <Palette size={24} />,
  ShoppingCart: <ShoppingCart size={24} />,
  Fingerprint: <Fingerprint size={24} />,
  Shield: <Shield size={24} />,
  Zap: <Zap size={24} />,
};

const portfolioImages = [
  '/images/port1.jpg',
  '/images/port2.jpg',
  '/images/port3.jpg',
  '/images/port4.jpg',
  '/images/port5.jpg',
  '/images/port6.jpg',
  '/images/port7.jpg',
  '/images/port8.jpg',
];

function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<GridAnimation | null>(null);

  useEffect(() => {
    if (canvasRef.current && !gridRef.current) {
      const grid = new GridAnimation(canvasRef.current);
      gridRef.current = grid;
      grid.init();
    }
    return () => {
      if (gridRef.current) {
        gridRef.current.destroy();
        gridRef.current = null;
      }
    };
  }, []);

  return (
    <section className="relative w-full min-h-[100dvh] overflow-hidden">
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      />
      {/* Radial gradient mask behind text */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.7) 100%)',
        }}
      />
      {/* Content */}
      <div className="relative z-[10] flex flex-col items-center justify-center min-h-[100dvh] px-6 text-center">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] mb-6 font-mono uppercase">
          Digital Agency & Venture Studio
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-2px] leading-[0.95] max-w-5xl">
          BUILDING THE
          <br />
          <span className="text-gradient">DECENTRALIZED</span>
          <br />
          FUTURE
        </h1>
        <p className="mt-6 text-base md:text-lg text-[#94a3b8] max-w-xl leading-relaxed">
          We engineer liquidity, design protocols, and launch digital products that reshape the internet.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <Link
            to="/contact"
            className="px-8 py-3 bg-white text-black text-xs font-semibold tracking-[1px] hover:bg-[#3b82f6] hover:text-white transition-all duration-300"
          >
            Book a Free Consultation
          </Link>
          <Link
            to="/portfolio"
            className="px-8 py-3 border border-white/20 text-white text-xs font-semibold tracking-[1px] hover:border-[#3b82f6] hover:text-[#3b82f6] transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>
        {/* Social proof strip */}
        <div className="mt-16 flex items-center gap-8 text-[#94a3b8]">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">50+</div>
            <div className="text-[10px] tracking-[1px] uppercase mt-1">Projects</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">$2B+</div>
            <div className="text-[10px] tracking-[1px] uppercase mt-1">TVL Enabled</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">98%</div>
            <div className="text-[10px] tracking-[1px] uppercase mt-1">Client Retention</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VenturesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);
  const offsetRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!scrollRef.current) return;
      const rect = scrollRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        velocityRef.current += e.deltaY * 0.3;
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });

    const animate = () => {
      velocityRef.current *= 0.95;
      offsetRef.current += velocityRef.current * 0.05;

      if (scrollRef.current) {
        const columns = scrollRef.current.querySelectorAll<HTMLDivElement>('.carousel-col');
        columns.forEach((col, i) => {
          const dir = i === 0 ? 1 : -1;
          col.style.transform = `translateY(${offsetRef.current * dir}px)`;
        });
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="relative w-full py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="w-full px-6 lg:px-12 mb-16">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Our Work</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-1.5px]">
          CURRENT <span className="text-gradient">VENTURES</span>
        </h2>
      </div>
      <div ref={scrollRef} className="relative h-[80vh] overflow-hidden">
        <div className="absolute inset-0 flex justify-center gap-8">
          {[0, 1].map((colIdx) => (
            <div
              key={colIdx}
              className="carousel-col flex flex-col gap-6 will-change-transform"
              style={{ transform: colIdx === 1 ? 'translateY(-100px)' : 'translateY(0)' }}
            >
              {[...portfolioImages, ...portfolioImages].map((img, imgIdx) => (
                <div
                  key={imgIdx}
                  className="w-[320px] md:w-[400px] h-[400px] md:h-[500px] rounded-sm overflow-hidden flex-shrink-0 group"
                >
                  <img
                    src={asset(img)}
                    alt={`Project ${imgIdx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsapModule: any;
    let scrollTriggerModule: any;

    const init = async () => {
      gsapModule = await import('gsap');
      scrollTriggerModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      gsap.registerPlugin(ScrollTrigger);

      if (!textRef.current || !sectionRef.current) return;

      const words = textRef.current.querySelectorAll<HTMLSpanElement>('.manifesto-word');
      const sizes = Array.from(words).map((w) => w.getBoundingClientRect());
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const offset = winH / 2 - (textRef.current.offsetHeight / 2);
      const maxScale = 3;

      words.forEach((word, index) => {
        const size = sizes[index];
        const initialX = (winW / 2) - (size.left + size.width / 2);
        const initialY = (winH / 2) - (size.top + size.height / 2) - offset;
        gsap.set(word, { x: initialX, y: initialY, scale: maxScale });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 25%',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      words.forEach((word) => {
        tl.to(word, { x: 0, y: 0, scale: 1, ease: 'sine.easeInOut' }, 0);
      });
    };

    init();

    return () => {
      if (scrollTriggerModule) {
        scrollTriggerModule.ScrollTrigger.getAll().forEach((st: any) => st.kill());
      }
    };
  }, []);

  const words = "NEXORIS DOESN'T CHASE TRENDS. WE BUILD PRIMITIVE INFRASTRUCTURE FOR TOMORROW'S ECONOMY. LIQUIDITY IS ART. CODE IS LAW.".split(' ');

  return (
    <section ref={sectionRef} className="relative bg-[#050505]" style={{ height: '300vh' }}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div
          ref={textRef}
          className="flex flex-wrap justify-center items-center max-w-[1000px] mx-auto leading-[1.1] px-6"
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="manifesto-word inline-block m-[0_0.15em] text-[clamp(1.5rem,6vw,4rem)] font-bold tracking-[-1px] will-change-transform"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const servicesQuery = trpc.content.services.list.useQuery();
  const services = servicesQuery.data?.length ? servicesQuery.data : fallbackServices;

  return (
    <section className="relative w-full py-32 bg-[#0a0a0a]">
      <div className="w-full px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">What We Do</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-1.5px] mb-16">
          OUR <span className="text-gradient">SERVICES</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-[#111827]/50 border border-white/5 hover:border-[#3b82f6]/30 transition-all duration-500"
            >
              <div className="text-[#3b82f6] mb-6 group-hover:scale-110 transition-transform duration-300">
                {serviceIcons[service.icon || ''] || <Zap size={24} />}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-[#3b82f6] transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-6">
                {service.summary}
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs tracking-[1px] text-white/70 hover:text-[#3b82f6] transition-colors group/link"
              >
                Learn More
                <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { num: '01', title: 'Discovery', desc: 'Deep dive into your vision, market, and technical requirements.' },
    { num: '02', title: 'Strategy', desc: 'Define the roadmap, tech stack, and success metrics.' },
    { num: '03', title: 'Design', desc: 'Create pixel-perfect interfaces with conversion in mind.' },
    { num: '04', title: 'Development', desc: 'Engineer with precision using modern frameworks and best practices.' },
    { num: '05', title: 'Testing', desc: 'Rigorous QA across devices, performance, and security.' },
    { num: '06', title: 'Launch & Support', desc: 'Deploy with confidence and partner for continuous growth.' },
  ];

  return (
    <section className="relative w-full py-32 bg-[#050505]">
      <div className="w-full px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">How We Work</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-1.5px] mb-16">
          THE <span className="text-gradient">PROCESS</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {steps.map((step) => (
            <div key={step.num} className="group">
              <div className="text-[#3b82f6] font-mono text-sm mb-3">{step.num}</div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-[#3b82f6] transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonialsQuery = trpc.content.testimonials.list.useQuery();
  const testimonials = testimonialsQuery.data?.length ? testimonialsQuery.data : fallbackTestimonials;

  return (
    <section className="relative w-full py-32 bg-[#0a0a0a]">
      <div className="w-full px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Testimonials</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-1.5px] mb-16">
          CLIENT <span className="text-gradient">VOICES</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-8 bg-[#111827]/30 border border-white/5 hover:border-[#3b82f6]/20 transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Zap key={i} size={14} className="text-[#3b82f6] fill-[#3b82f6]" />
                ))}
              </div>
              <p className="text-white/90 leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-[#94a3b8]">
                  {t.role}{t.company ? `, ${t.company}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative w-full py-32 bg-[#0f172a] overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('${asset('/images/impact2.jpg')}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-[#0f172a]/60" />
      <div className="relative z-10 w-full px-6 lg:px-12 text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-1.5px] mb-6">
          READY TO BUILD <span className="text-gradient">SOMETHING</span>?
        </h2>
        <p className="text-[#94a3b8] max-w-xl mx-auto mb-10 leading-relaxed">
          Let's discuss how we can transform your vision into a digital product that stands out.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/contact"
            className="px-8 py-3 bg-white text-black text-xs font-semibold tracking-[1px] hover:bg-[#3b82f6] hover:text-white transition-all duration-300"
          >
            Start a Project
          </Link>
          <Link
            to="/portfolio"
            className="px-8 py-3 border border-white/20 text-white text-xs font-semibold tracking-[1px] hover:border-[#3b82f6] hover:text-[#3b82f6] transition-all duration-300"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-[#050505]">
      <Navigation />
      <HeroSection />
      <VenturesSection />
      <ManifestoSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
