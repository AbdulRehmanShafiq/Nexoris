import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/providers/trpc';
import { fallbackServices } from '@/lib/fallback-content';
import { Link } from 'react-router';
import { Code, Sparkles, Palette, ShoppingCart, Fingerprint, Shield, Zap, ArrowRight, Check } from 'lucide-react';

const serviceIcons: Record<string, React.ReactNode> = {
  Code: <Code size={28} />,
  Blocks: <Sparkles size={28} />,
  Palette: <Palette size={28} />,
  ShoppingCart: <ShoppingCart size={28} />,
  Fingerprint: <Fingerprint size={28} />,
  Shield: <Shield size={28} />,
  Zap: <Zap size={28} />,
};

export default function Services() {
  const servicesQuery = trpc.content.services.list.useQuery();
  const services = servicesQuery.data?.length ? servicesQuery.data : fallbackServices;

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-20 px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Services</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-[-2px] leading-[0.95] max-w-4xl">
          WHAT WE <span className="text-gradient">BUILD</span>
        </h1>
        <p className="mt-6 text-lg text-[#94a3b8] max-w-xl leading-relaxed">
          From custom web applications to blockchain protocols, we deliver digital products that drive real business results.
        </p>
      </section>

      {/* Services Grid */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service) => {
            const features: string[] = service.features ? JSON.parse(service.features as string) : [];
            return (
              <div
                key={service.id}
                className="group p-10 bg-[#111827]/30 border border-white/5 hover:border-[#3b82f6]/30 transition-all duration-500"
              >
                <div className="text-[#3b82f6] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {serviceIcons[service.icon || ''] || <Zap size={28} />}
                </div>
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-[#3b82f6] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed mb-6">
                  {service.description}
                </p>
                {features.length > 0 && (
                  <ul className="space-y-2 mb-8">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                        <Check size={14} className="text-[#3b82f6]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs tracking-[1px] text-[#3b82f6] hover:text-white transition-colors group/link"
                >
                  {service.ctaLabel || 'Get Started'}
                  <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industries */}
      <section className="w-full px-6 lg:px-12 py-32 border-t border-white/5">
        <h2 className="text-3xl md:text-5xl font-bold tracking-[-1.5px] mb-12">
          INDUSTRIES WE <span className="text-gradient">SERVE</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Fintech', 'Web3 / DeFi', 'SaaS', 'E-Commerce', 'Healthcare', 'Real Estate', 'Gaming', 'AI / ML'].map((ind) => (
            <div key={ind} className="p-6 bg-[#111827]/20 border border-white/5 text-center hover:border-[#3b82f6]/30 transition-all duration-300">
              <span className="text-sm font-medium">{ind}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
