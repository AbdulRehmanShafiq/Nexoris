import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { asset } from '@/lib/asset';
import { Zap, Target, Users, Globe } from 'lucide-react';

const values = [
  {
    icon: <Target size={24} />,
    title: 'Precision',
    desc: 'Every pixel, every line of code, every interaction is crafted with intentional precision.',
  },
  {
    icon: <Zap size={24} />,
    title: 'Innovation',
    desc: 'We push boundaries. We adopt emerging technologies before they become mainstream.',
  },
  {
    icon: <Users size={24} />,
    title: 'Partnership',
    desc: 'Your success is our success. We work as an extension of your team, not an external vendor.',
  },
  {
    icon: <Globe size={24} />,
    title: 'Impact',
    desc: 'We build products that matter. Real solutions for real problems that create real value.',
  },
];

const stats = [
  { value: '6+', label: 'Years of Experience' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '12', label: 'Team Members' },
];

export default function About() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-20 px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">About</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-[-2px] leading-[0.95] max-w-4xl">
          WE BUILD <span className="text-gradient">PRIMITIVE</span> INFRASTRUCTURE
        </h1>
      </section>

      {/* Story */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-1px] mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-[#94a3b8] leading-relaxed">
              <p>
                Founded in 2020, NEXORIS started with a simple belief: the internet is still being built, and the best is yet to come. We saw an opportunity to bridge the gap between cutting-edge technology and beautiful, functional design.
              </p>
              <p>
                What began as a small team of passionate engineers and designers has grown into a full-service digital agency and venture studio. We've helped startups raise millions, enabled DeFi protocols to process billions in volume, and transformed how businesses present themselves online.
              </p>
              <p>
                Our approach combines deep technical expertise with an obsessive attention to design detail. We don't just build websites — we engineer digital experiences that convert, engage, and inspire.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src={asset('/images/founder.jpg')}
              alt="Founder"
              className="w-full aspect-[3/4] object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 glass">
              <p className="text-xs text-[#94a3b8] tracking-[1px] uppercase mb-1">Founder & CEO</p>
              <p className="text-lg font-semibold">Marcus Chen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full px-6 lg:px-12 py-20 border-t border-b border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-xs tracking-[2px] text-[#94a3b8] uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="w-full px-6 lg:px-12 py-32">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Philosophy</p>
        <h2 className="text-3xl md:text-5xl font-bold tracking-[-1.5px] mb-16">
          OUR <span className="text-gradient">VALUES</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v) => (
            <div
              key={v.title}
              className="p-8 bg-[#111827]/20 border border-white/5 hover:border-[#3b82f6]/30 transition-all duration-500 group"
            >
              <div className="text-[#3b82f6] mb-4 group-hover:scale-110 transition-transform duration-300">
                {v.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{v.title}</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
