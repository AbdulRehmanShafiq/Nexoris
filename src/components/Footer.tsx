import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5">
      <div className="w-full px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="text-4xl lg:text-6xl font-bold tracking-[-2px] text-white hover:text-[#3b82f6] transition-colors">
              NEXORIS
            </Link>
            <p className="mt-4 text-[#94a3b8] text-sm max-w-sm leading-relaxed">
              Engineering digital experiences that reshape the internet. We build from scratch, design with purpose, and ship with precision.
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-xs font-medium tracking-[2px] text-[#94a3b8] mb-6">NAVIGATION</h4>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-white/70 hover:text-[#3b82f6] transition-colors inline-flex items-center gap-1 group"
                >
                  {link.label}
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-medium tracking-[2px] text-[#94a3b8] mb-6">CONNECT</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@nexoris.studio" className="text-sm text-white/70 hover:text-[#3b82f6] transition-colors">
                hello@nexoris.studio
              </a>
              <a href="tel:+15550000000" className="text-sm text-white/70 hover:text-[#3b82f6] transition-colors">
                +1 (555) 000-0000
              </a>
              <div className="flex gap-4 mt-2">
                <a href="https://twitter.com/nexoris" target="_blank" rel="noopener noreferrer" className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-xs tracking-[1px]">
                  TWITTER
                </a>
                <a href="https://linkedin.com/company/nexoris" target="_blank" rel="noopener noreferrer" className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-xs tracking-[1px]">
                  LINKEDIN
                </a>
                <a href="https://github.com/nexoris" target="_blank" rel="noopener noreferrer" className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-xs tracking-[1px]">
                  GITHUB
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#94a3b8]">
            &copy; {new Date().getFullYear()} NEXORIS. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-xs text-[#94a3b8] hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-[#94a3b8] hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
