import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/providers/trpc';
import { asset } from '@/lib/asset';
import { fallbackProjects } from '@/lib/fallback-content';
import { Link } from 'react-router';
import { ArrowUpRight, Filter } from 'lucide-react';

const categories = ['All', 'Web3', 'Fintech', 'SaaS', 'E-Commerce'];

export default function Portfolio() {
  const projectsQuery = trpc.content.projects.list.useQuery();
  const projects = projectsQuery.data?.length ? projectsQuery.data : fallbackProjects;
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-12 px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Portfolio</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-[-2px] leading-[0.95]">
          SELECTED <span className="text-gradient">WORK</span>
        </h1>
        <p className="mt-6 text-lg text-[#94a3b8] max-w-xl leading-relaxed">
          A curated collection of projects that showcase our expertise in design, development, and digital strategy.
        </p>
      </section>

      {/* Filters */}
      <section className="w-full px-6 lg:px-12 pb-8">
        <div className="flex items-center gap-4 flex-wrap">
          <Filter size={14} className="text-[#94a3b8]" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs tracking-[1px] px-4 py-2 border transition-all duration-300 ${
                activeFilter === cat
                  ? 'border-[#3b82f6] text-[#3b82f6]'
                  : 'border-white/10 text-[#94a3b8] hover:border-white/30'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => {
            const screenshots: string[] = project.screenshots ? JSON.parse(project.screenshots as string) : [];
            const techStack: string[] = project.techStack ? JSON.parse(project.techStack as string) : [];
            return (
              <div
                key={project.id}
                className="group bg-[#111827]/20 border border-white/5 hover:border-[#3b82f6]/30 transition-all duration-500 overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={asset(screenshots[0] || '/images/port1.jpg')}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 bg-[#3b82f6] flex items-center justify-center">
                      <ArrowUpRight size={18} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] tracking-[2px] text-[#3b82f6] uppercase">{project.category}</span>
                    {project.featured && (
                      <span className="text-[10px] tracking-[1px] text-[#22d3ee] border border-[#22d3ee]/30 px-2 py-0.5">FEATURED</span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-[#3b82f6] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">
                    {project.challenge?.slice(0, 120)}...
                  </p>
                  {techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techStack.map((tech) => (
                        <span key={tech} className="text-[10px] tracking-[1px] text-[#94a3b8] bg-white/5 px-2 py-1">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
