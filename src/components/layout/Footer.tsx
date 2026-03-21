/**
 * Footer — Nike-style multi-column footer
 *
 * Black background, white text, 4-column layout on desktop.
 * Bottom row: country, terms, copyright.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FOOTER_COLUMNS = [
  {
    title: 'Find a Store',
    links: ['Store Locator', 'Become a Member', 'Student Discount', 'Send Us Feedback'],
  },
  {
    title: 'Get Help',
    links: ['Order Status', 'Shipping & Delivery', 'Returns', 'Payment Options', 'Contact Us'],
  },
  {
    title: 'About Elevate',
    links: ['News', 'Careers', 'Investors', 'Sustainability', 'Purpose'],
  },
  {
    title: 'Join Us',
    links: ['Elevate App', 'Elevate Run Club', 'Elevate Training Club', 'SNKRS'],
  },
];

const SOCIAL_ICONS = [
  { label: 'Twitter', d: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0 0 22 5.92a8.19 8.19 0 0 1-2.357.646 4.118 4.118 0 0 0 1.804-2.27 8.224 8.224 0 0 1-2.605.996 4.107 4.107 0 0 0-6.993 3.743 11.65 11.65 0 0 1-8.457-4.287 4.106 4.106 0 0 0 1.27 5.477A4.072 4.072 0 0 1 2.8 9.713v.052a4.105 4.105 0 0 0 3.292 4.022 4.095 4.095 0 0 1-1.853.07 4.108 4.108 0 0 0 3.834 2.85A8.233 8.233 0 0 1 2 18.407a11.616 11.616 0 0 0 6.29 1.84' },
  { label: 'Facebook', d: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z' },
  { label: 'YouTube', d: 'M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816ZM9 16V8l8 4-8 4Z' },
  { label: 'Instagram', d: 'M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 0 1 1.772 1.153 4.902 4.902 0 0 1 1.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 0 1-1.153 1.772 4.902 4.902 0 0 1-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 0 1-1.772-1.153 4.902 4.902 0 0 1-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 0 1 1.153-1.772A4.902 4.902 0 0 1 5.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63Zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 0 0-.748-1.15 3.098 3.098 0 0 0-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058ZM12 6.865a5.135 5.135 0 1 1 0 10.27 5.135 5.135 0 0 1 0-10.27Zm0 1.802a3.333 3.333 0 1 0 0 6.666 3.333 3.333 0 0 0 0-6.666Zm5.338-3.205a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z' },
];

const Footer: React.FC = () => {
  const [expandedCol, setExpandedCol] = useState<number | null>(null);

  const toggleCol = (index: number) => {
    setExpandedCol(expandedCol === index ? null : index);
  };

  return (
    <footer className="bg-brand-950 text-white">
      <div className="section-container pt-12 pb-8">
        {/* ── Columns ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {FOOTER_COLUMNS.map((col, idx) => (
            <div key={col.title}>
              {/* Desktop heading */}
              <h3 className="hidden lg:block text-[13px] font-semibold uppercase tracking-wider text-white mb-6">
                {col.title}
              </h3>
              {/* Mobile accordion heading */}
              <button
                type="button"
                className="lg:hidden flex w-full items-center justify-between py-3 border-b border-white/10 text-[13px] font-semibold uppercase tracking-wider text-white"
                onClick={() => toggleCol(idx)}
                aria-expanded={expandedCol === idx}
              >
                {col.title}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transition-transform duration-300 ${expandedCol === idx ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {/* Links */}
              <ul className={`space-y-3 mt-4 lg:mt-0 ${expandedCol === idx ? 'block' : 'hidden lg:block'}`}>
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="/"
                      className="text-[12px] text-brand-400 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Social + Bottom ─────────────────────────────────── */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_ICONS.map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  aria-label={icon.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                    <path d={icon.d} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Meta links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-brand-500">
              <span>🌐 India</span>
              <Link to="/" className="hover:text-white transition-colors">Guides</Link>
              <Link to="/" className="hover:text-white transition-colors">Terms of Sale</Link>
              <Link to="/" className="hover:text-white transition-colors">Terms of Use</Link>
              <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>

          <p className="mt-6 text-[11px] text-brand-600">
            © {new Date().getFullYear()} Elevate, Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
