import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import {
  LayoutDashboard, FileText, Briefcase, Image, MessageSquare,
  HelpCircle, Settings, Users, LogOut, Menu, X, Plus,
  Trash2, Eye, Mail, Phone, ChevronDown, Star
} from 'lucide-react';
import { Link } from 'react-router';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: Mail },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'projects', label: 'Portfolio', icon: Image },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'blog', label: 'Blog Posts', icon: FileText },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function DashboardHome() {
  const statsQuery = trpc.admin.stats.useQuery();
  const stats = statsQuery.data;

  const statCards = [
    { label: 'Total Leads', value: stats?.totalLeads || 0, color: 'text-[#3b82f6]' },
    { label: 'New Inquiries', value: stats?.newLeads || 0, color: 'text-[#22d3ee]' },
    { label: 'Projects', value: stats?.totalProjects || 0, color: 'text-[#0ea5e9]' },
    { label: 'Blog Posts', value: stats?.totalPosts || 0, color: 'text-[#94a3b8]' },
    { label: 'Testimonials', value: stats?.totalTestimonials || 0, color: 'text-[#3b82f6]' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">Dashboard Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
        {statCards.map((s) => (
          <div key={s.label} className="p-6 bg-[#111827]/50 border border-white/5">
            <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[#94a3b8] mt-1 tracking-[1px] uppercase">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <div className="bg-[#111827]/30 border border-white/5 p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/leads" className="px-4 py-2 bg-[#3b82f6]/20 text-[#3b82f6] text-xs tracking-[1px] hover:bg-[#3b82f6]/30 transition-colors border border-[#3b82f6]/30">
            VIEW LEADS
          </Link>
          <Link to="/admin/blog" className="px-4 py-2 bg-white/5 text-white text-xs tracking-[1px] hover:bg-white/10 transition-colors border border-white/10">
            MANAGE BLOG
          </Link>
          <Link to="/admin/projects" className="px-4 py-2 bg-white/5 text-white text-xs tracking-[1px] hover:bg-white/10 transition-colors border border-white/10">
            EDIT PORTFOLIO
          </Link>
        </div>
      </div>
    </div>
  );
}

function LeadsPage() {
  const leadsQuery = trpc.admin.leads.list.useQuery();
  const leads = leadsQuery.data || [];
  const utils = trpc.useUtils();
  const updateStatus = trpc.admin.leads.updateStatus.useMutation({
    onSuccess: () => utils.admin.leads.list.invalidate(),
  });
  const deleteLead = trpc.admin.leads.delete.useMutation({
    onSuccess: () => utils.admin.leads.list.invalidate(),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">Lead Management</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-[#94a3b8] text-xs tracking-[1px] uppercase">
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Email</th>
              <th className="pb-3 pr-4">Company</th>
              <th className="pb-3 pr-4">Type</th>
              <th className="pb-3 pr-4">Budget</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-3 pr-4 font-medium">{lead.name}</td>
                <td className="py-3 pr-4 text-[#94a3b8]">{lead.email}</td>
                <td className="py-3 pr-4 text-[#94a3b8]">{lead.company || '-'}</td>
                <td className="py-3 pr-4 text-[#94a3b8]">{lead.projectType || '-'}</td>
                <td className="py-3 pr-4 text-[#94a3b8]">{lead.budget || '-'}</td>
                <td className="py-3 pr-4">
                  <select
                    value={lead.status || 'new'}
                    onChange={(e) => updateStatus.mutate({ id: lead.id, status: e.target.value as any })}
                    className="bg-transparent text-xs border border-white/10 px-2 py-1 text-[#94a3b8] focus:outline-none"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>
                <td className="py-3">
                  <button
                    onClick={() => { if (confirm('Delete this lead?')) deleteLead.mutate({ id: lead.id }); }}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ServicesPage() {
  const servicesQuery = trpc.admin.services.list.useQuery();
  const services = servicesQuery.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Services</h2>
        <button className="px-4 py-2 bg-[#3b82f6] text-white text-xs tracking-[1px] flex items-center gap-2 hover:bg-[#3b82f6]/80 transition-colors">
          <Plus size={14} /> ADD SERVICE
        </button>
      </div>
      <div className="space-y-3">
        {services.map((s) => (
          <div key={s.id} className="p-4 bg-[#111827]/30 border border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium">{s.title}</div>
              <div className="text-xs text-[#94a3b8] mt-1">{s.summary}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] px-2 py-1 border ${s.published ? 'border-green-500/30 text-green-400' : 'border-yellow-500/30 text-yellow-400'}`}>
                {s.published ? 'PUBLISHED' : 'DRAFT'}
              </span>
              <button className="p-2 text-[#94a3b8] hover:text-white transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsPage() {
  const projectsQuery = trpc.admin.projects.list.useQuery();
  const projects = projectsQuery.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Portfolio Projects</h2>
        <button className="px-4 py-2 bg-[#3b82f6] text-white text-xs tracking-[1px] flex items-center gap-2 hover:bg-[#3b82f6]/80 transition-colors">
          <Plus size={14} /> ADD PROJECT
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="p-4 bg-[#111827]/30 border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="font-medium">{p.title}</div>
              {p.featured && <Star size={14} className="text-[#3b82f6] fill-[#3b82f6]" />}
            </div>
            <div className="text-xs text-[#94a3b8] mb-2">{p.category} {p.clientName ? `| ${p.clientName}` : ''}</div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] px-2 py-1 border ${p.published ? 'border-green-500/30 text-green-400' : 'border-yellow-500/30 text-yellow-400'}`}>
                {p.published ? 'PUBLISHED' : 'DRAFT'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsPage() {
  const testimonialsQuery = trpc.admin.testimonials.list.useQuery();
  const testimonials = testimonialsQuery.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Testimonials</h2>
        <button className="px-4 py-2 bg-[#3b82f6] text-white text-xs tracking-[1px] flex items-center gap-2 hover:bg-[#3b82f6]/80 transition-colors">
          <Plus size={14} /> ADD TESTIMONIAL
        </button>
      </div>
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="p-4 bg-[#111827]/30 border border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium">{t.name}</div>
              <div className="text-xs text-[#94a3b8]">{t.role}{t.company ? `, ${t.company}` : ''}</div>
              <div className="text-xs text-[#94a3b8] mt-1 italic line-clamp-1">"{t.quote}"</div>
            </div>
            <div className="flex items-center gap-2">
              {t.featured && <Star size={14} className="text-[#3b82f6] fill-[#3b82f6]" />}
              <button className="p-2 text-[#94a3b8] hover:text-red-400 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQsPage() {
  const faqsQuery = trpc.admin.faqs.list.useQuery();
  const faqs = faqsQuery.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">FAQs</h2>
        <button className="px-4 py-2 bg-[#3b82f6] text-white text-xs tracking-[1px] flex items-center gap-2 hover:bg-[#3b82f6]/80 transition-colors">
          <Plus size={14} /> ADD FAQ
        </button>
      </div>
      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f.id} className="p-4 bg-[#111827]/30 border border-white/5 hover:border-white/10 transition-colors">
            <div className="font-medium mb-1">{f.question}</div>
            <div className="text-xs text-[#94a3b8] line-clamp-2">{f.answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogPage() {
  const postsQuery = trpc.admin.blog.list.useQuery();
  const posts = postsQuery.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Blog Posts</h2>
        <button className="px-4 py-2 bg-[#3b82f6] text-white text-xs tracking-[1px] flex items-center gap-2 hover:bg-[#3b82f6]/80 transition-colors">
          <Plus size={14} /> ADD POST
        </button>
      </div>
      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="p-4 bg-[#111827]/30 border border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium">{p.title}</div>
              <div className="text-xs text-[#94a3b8] mt-1">{p.excerpt?.slice(0, 80)}...</div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] px-2 py-1 border ${p.published ? 'border-green-500/30 text-green-400' : 'border-yellow-500/30 text-yellow-400'}`}>
                {p.published ? 'PUBLISHED' : 'DRAFT'}
              </span>
              <button className="p-2 text-[#94a3b8] hover:text-red-400 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage() {
  const settingsQuery = trpc.content.settings.list.useQuery();
  const settings = settingsQuery.data || [];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">Site Settings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settings.map((s) => (
          <div key={s.id} className="p-4 bg-[#111827]/30 border border-white/5">
            <div className="text-xs text-[#94a3b8] tracking-[1px] uppercase mb-1">{s.key}</div>
            <div className="text-sm font-medium">{s.value || '-'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { section } = useParams<{ section: string }>();
  const activeSection = section || 'dashboard';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-[#94a3b8]">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardHome />;
      case 'leads': return <LeadsPage />;
      case 'services': return <ServicesPage />;
      case 'projects': return <ProjectsPage />;
      case 'testimonials': return <TestimonialsPage />;
      case 'faqs': return <FAQsPage />;
      case 'blog': return <BlogPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0a0a0a] border-r border-white/5 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-[-1px]">NEXORIS</Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#94a3b8]">
            <X size={20} />
          </button>
        </div>
        <nav className="px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={`/admin/${item.id}`}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  activeSection === item.id
                    ? 'text-[#3b82f6] bg-[#3b82f6]/10'
                    : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-[#3b82f6]/20 flex items-center justify-center text-xs font-medium text-[#3b82f6]">
              {user.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate">{user.name || 'Admin'}</div>
              <div className="text-[10px] text-[#94a3b8] uppercase tracking-[1px]">{user.role}</div>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="flex items-center gap-2 px-4 py-2 text-sm text-[#94a3b8] hover:text-red-400 transition-colors mt-2"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 lg:px-8">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-[#94a3b8]">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xs text-[#94a3b8] hover:text-white transition-colors tracking-[1px]">
              VIEW SITE
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {renderSection()}
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
