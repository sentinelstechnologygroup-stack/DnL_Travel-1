import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { BRAND, FOOTER_LINKS, FOOTER_DISCLAIMER } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-serif font-bold mb-3">{BRAND.name}</h3>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-6">
              {BRAND.shortTagline}
            </p>
            <div className="space-y-2.5 text-sm text-primary-foreground/70">
              <a href={BRAND.emailHref} className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                <Mail className="w-4 h-4" />
                {BRAND.email}
              </a>
              <a href={BRAND.phoneHref} className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4" />
                {BRAND.phone}
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4 tracking-wide">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer + Copyright */}
        <div className="mt-14 pt-8 border-t border-primary-foreground/10">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <p className="text-xs font-semibold text-primary-foreground/60 tracking-wide uppercase">
              Proud Affiliate of {BRAND.affiliation}
            </p>
          </div>
          <p className="text-xs text-primary-foreground/40 leading-relaxed max-w-3xl mb-4">
            {FOOTER_DISCLAIMER}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-xs text-primary-foreground/40">
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">Terms & Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}