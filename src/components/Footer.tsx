import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#F1F5F9] border-t border-[#B8860B]/20 pt-16 pb-8 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Intro */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.svg"
                alt="New Sag Door Step Tailor Logo"
                width={240}
                height={58}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed pt-2">
              New Sag Door Step Tailor brings luxury bespoke tailoring right to your doorstep across Bengaluru. Precision fitting, hand-canvassed suits, and world-class craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-slate-900 font-bold text-base mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link href="/" className="hover:text-[#B8860B] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#B8860B] transition-colors">About Us</Link></li>
              <li><Link href="/uniforms" className="hover:text-[#B8860B] font-semibold text-[#B8860B] transition-colors">Institutional Uniforms</Link></li>
              <li><Link href="/#services" className="hover:text-[#B8860B] transition-colors">Bespoke Services</Link></li>
              <li><Link href="/#doorstep" className="hover:text-[#B8860B] transition-colors">Doorstep Fitting</Link></li>
              <li><Link href="/contact" className="hover:text-[#B8860B] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal Pages */}
          <div>
            <h4 className="font-serif text-slate-900 font-bold text-base mb-4 uppercase tracking-wider">Legal Pages</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link href="/privacy" className="hover:text-[#B8860B] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#B8860B] transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#B8860B] transition-colors">Refund & Fitting Policy</Link></li>
              <li><a href="/sitemap.xml" target="_blank" className="hover:text-[#B8860B] transition-colors">XML Sitemap</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-slate-900 font-bold text-base mb-4 uppercase tracking-wider">Studio Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-[#B8860B]">📍</span>
                <span>42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#B8860B]">📞</span>
                <a href="tel:+919480301670" className="hover:text-[#B8860B] font-semibold transition-colors">+91 94803 01670</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#B8860B]">✉️</span>
                <a href="mailto:newsagtailor@gmail.com" className="hover:text-[#B8860B] transition-colors">newsagtailor@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#B8860B]">⏰</span>
                <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} New Sag Door Step Tailor. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
            <Link href="/refund-policy" className="hover:text-slate-800">Fitting Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
