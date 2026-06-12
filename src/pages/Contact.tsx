import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/providers/trpc';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const leadMutation = trpc.content.leads.create.useMutation({
    onSuccess: () => setSubmitted(true),
    // If the API isn't reachable (e.g. static hosting without the backend),
    // still acknowledge the visitor and offer a direct email fallback.
    onError: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    leadMutation.mutate({
      ...form,
      source: 'Contact Page',
    });
  };

  const mailtoHref = `mailto:hello@nexoris.studio?subject=${encodeURIComponent(
    `New project inquiry from ${form.name || 'a website visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nProject type: ${form.projectType}\nBudget: ${form.budget}\n\n${form.message}`,
  )}`;

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-12 px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Contact</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-[-2px] leading-[0.95]">
          LET'S <span className="text-gradient">TALK</span>
        </h1>
        <p className="mt-6 text-lg text-[#94a3b8] max-w-xl leading-relaxed">
          Have a project in mind? We'd love to hear about it. Fill out the form and we'll get back to you within 24 hours.
        </p>
      </section>

      {/* Contact Form */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="p-12 bg-[#111827]/30 border border-[#3b82f6]/30 text-center">
                <CheckCircle size={48} className="text-[#3b82f6] mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-2">Message Received</h3>
                {leadMutation.isError ? (
                  <p className="text-[#94a3b8]">
                    Our inbox is the fastest way to reach us.{' '}
                    <a href={mailtoHref} className="text-[#3b82f6] hover:underline">
                      Email us directly
                    </a>{' '}
                    and we'll reply within 24 hours.
                  </p>
                ) : (
                  <p className="text-[#94a3b8]">We'll get back to you within 24 hours.</p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">NAME *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">EMAIL *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">PHONE</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">COMPANY</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">PROJECT TYPE</label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    >
                      <option value="">Select...</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Web3 / Blockchain">Web3 / Blockchain</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="E-Commerce">E-Commerce</option>
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">BUDGET</label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors"
                    >
                      <option value="">Select...</option>
                      <option value="Under $10k">Under $10k</option>
                      <option value="$10k - $25k">$10k - $25k</option>
                      <option value="$25k - $50k">$25k - $50k</option>
                      <option value="$50k - $100k">$50k - $100k</option>
                      <option value="$100k+">$100k+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-[1px] text-[#94a3b8] mb-2">MESSAGE</label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#111827]/50 border border-white/10 text-white text-sm focus:border-[#3b82f6] focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={leadMutation.isPending}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black text-xs font-semibold tracking-[1px] hover:bg-[#3b82f6] hover:text-white transition-all duration-300 disabled:opacity-50"
                >
                  {leadMutation.isPending ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <div className="text-[#3b82f6] mb-3"><Mail size={20} /></div>
              <h3 className="text-sm font-semibold mb-1">Email</h3>
              <a href="mailto:hello@nexoris.studio" className="text-sm text-[#94a3b8] hover:text-[#3b82f6] transition-colors">
                hello@nexoris.studio
              </a>
            </div>
            <div>
              <div className="text-[#3b82f6] mb-3"><Phone size={20} /></div>
              <h3 className="text-sm font-semibold mb-1">Phone</h3>
              <a href="tel:+15550000000" className="text-sm text-[#94a3b8] hover:text-[#3b82f6] transition-colors">
                +1 (555) 000-0000
              </a>
            </div>
            <div>
              <div className="text-[#3b82f6] mb-3"><MapPin size={20} /></div>
              <h3 className="text-sm font-semibold mb-1">Location</h3>
              <p className="text-sm text-[#94a3b8]">
                San Francisco, CA<br />
                Remote Worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
