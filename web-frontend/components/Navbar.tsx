"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Agenda", href: "#agenda" },
    { name: "Ristek Peduli", href: "#peduli" },
    { name: "Press Release", href: "#press-release" },
    { name: "SOTM", href: "#apresiasi" },
    { name: "Kabinet", href: "#kabinet" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ristek-dark/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand & 5 Bulatan Khas Header IG Ristek */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex -space-x-1.5">
              <span className="w-8 h-8 rounded-full bg-white text-ristek-dark font-extrabold flex items-center justify-center text-xs border-2 border-ristek-gold shadow">
                UNN
              </span>
              <span className="w-8 h-8 rounded-full bg-ristek-tosca text-white font-extrabold flex items-center justify-center text-xs border-2 border-white shadow">
                FT
              </span>
              <span className="w-8 h-8 rounded-full bg-ristek-gold text-ristek-dark font-extrabold flex items-center justify-center text-xs border-2 border-white shadow">
                R
              </span>
            </div>
            <div>
              <span className="block font-extrabold text-lg tracking-tight leading-none group-hover:text-ristek-gold transition-colors">
                RISTEK FT UNNES
              </span>
              <span className="block font-serif italic text-xs text-ristek-gold tracking-wide mt-0.5">
                Kabinet Lentera Ukhuwah
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/85 hover:text-ristek-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#peduli"
              className="px-4 py-2 rounded-full bg-ristek-gold hover:bg-ristek-amber text-ristek-dark font-bold text-sm shadow-md hover:scale-105 transition-all"
            >
              Donasi & Aksi
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-ristek-dark border-b border-white/10 px-4 pt-2 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-sm font-medium text-white/90 hover:text-ristek-gold border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#peduli"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center mt-3 py-2.5 rounded-full bg-ristek-gold text-ristek-dark font-bold text-sm"
          >
            Donasi & Aksi
          </a>
        </div>
      )}
    </header>
  );
}