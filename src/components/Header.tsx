'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/#services' },
    { label: 'Uniforms', href: '/uniforms' },
    { label: 'Doorstep Fitting', href: '/#doorstep' },
    { label: 'Contact & Booking', href: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-md border-b border-[#B8860B]/20 py-3' : 'glass-header py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/logo.svg"
            alt="New Sag Door Step Tailor Logo"
            width={240}
            height={58}
            priority
            className="h-11 w-auto object-contain transition-transform group-hover:scale-102"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-widest font-bold transition-colors duration-200 ${
                  isActive ? 'text-[#B8860B] border-b-2 border-[#B8860B] pb-1' : 'text-slate-700 hover:text-[#B8860B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Header Right Action */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5"
          >
            Book Tailor
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-800 p-2 text-xl focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#B8860B]/20 px-6 py-6 space-y-4 shadow-xl">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-wider font-bold text-slate-800 hover:text-[#B8860B] py-2 border-b border-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
