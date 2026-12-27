import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ShieldCheck } from "lucide-react";
import {
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
  FaInstagram,
} from "react-icons/fa";

const footerSections = [
  {
    title: "The Company",
    links: [
      { label: "About Juwelo", to: "/about" },
      { label: "Ethics & Provenance", to: "/about" },
      { label: "Private Events", to: "/event" },
      { label: "Careers", to: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "High Jewellery", to: "/product" },
      { label: "Engagement Rings", to: "/product" },
      { label: "Gifts for Her", to: "/product" },
      { label: "Iconic Collections", to: "/product" },
    ],
  },
  {
    title: "Client Services",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Help & FAQs", to: "/help" },
      { label: "Shipping & Returns", to: "/help" },
      { label: "Ring Sizing Guide", to: "/help" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Book an Appointment", to: "/contact" },
      { label: "Member Login", to: "/login" },
      { label: "Rewards & Score", to: "/score" },
      { label: "Daily Check-In", to: "/check-in" },
    ],
  },
];

const paymentBadges = [
  { name: "Apple Pay", style: "text-[#111111] font-semibold" },
  { name: "Amex", style: "bg-[#2E77BC] text-white px-1.5" },
  { name: "PayPal", style: "text-[#003087] font-bold italic" },
  { name: "Discover", style: "text-[#E76F00] font-semibold" },
  { name: "UnionPay", style: "bg-[#D9222A] text-white px-1.5" },
  { name: "Klarna", style: "bg-[#FFB3C7] text-[#111111] px-1.5 font-semibold" },
  { name: "JCB", style: "text-[#0E4C96] font-bold" },
  { name: "Mastercard", style: "text-[#EB001B] font-semibold" },
  { name: "VISA", style: "text-[#1A1F71] font-extrabold italic" },
];

const Footer: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [location, setLocation] = useState("USA");
  const [language, setLanguage] = useState("English");

  const toggleSection = (title: string) => {
    setOpenSection((prev) => (prev === title ? null : title));
  };

  return (
    <footer className="bg-white border-t border-luxury-border text-luxury-ink w-full">
      {/* Accordion Navigation */}
      <div className="px-5 pt-4">
        {footerSections.map((section) => {
          const isOpen = openSection === section.title;
          return (
            <div key={section.title} className="border-b border-luxury-border">
              <button
                type="button"
                onClick={() => toggleSection(section.title)}
                className="w-full py-4 flex items-center justify-between text-left text-[13px] tracking-[0.04em] font-normal text-luxury-ink cursor-pointer"
                aria-expanded={isOpen}
              >
                <span>{section.title}</span>
                <ChevronDown
                  className={`h-4 w-4 text-luxury-ink transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.3}
                />
              </button>
              {isOpen && (
                <ul className="pb-4 space-y-2.5 pl-1">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[12px] text-luxury-muted hover:text-luxury-ink transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Legal Links */}
      <div className="px-5 pt-7 pb-6 space-y-2 text-[11px] text-luxury-muted">
        <div className="flex flex-col space-y-2">
          <Link to="/help" className="hover:text-luxury-ink transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link to="/help" className="hover:text-luxury-ink transition-colors">
            Privacy Policy
          </Link>
          <Link to="/help" className="hover:text-luxury-ink transition-colors">
            Cookie Policy
          </Link>
        </div>
        <p className="pt-1 text-luxury-muted">
          &copy; {new Date().getFullYear()} Juwelo. All rights reserved.
        </p>
      </div>

      {/* Location & Language Selectors */}
      <div className="border-t border-luxury-border">
        <div className="px-5 py-4 flex items-center justify-center gap-2 border-b border-luxury-border text-[12px]">
          <span className="text-luxury-muted">Location:</span>
          <div className="relative inline-flex items-center">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="appearance-none bg-transparent pr-5 font-medium text-luxury-ink outline-none cursor-pointer"
              aria-label="Select location"
            >
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="France">France</option>
              <option value="UAE">UAE</option>
            </select>
            <ChevronDown
              className="h-3.5 w-3.5 absolute right-0 pointer-events-none text-luxury-ink"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <div className="px-5 py-4 flex items-center justify-center gap-2 border-b border-luxury-border text-[12px]">
          <span className="text-luxury-muted">Language:</span>
          <div className="relative inline-flex items-center">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none bg-transparent pr-5 font-medium text-luxury-ink outline-none cursor-pointer"
              aria-label="Select language"
            >
              <option value="English">English</option>
              <option value="Français">Français</option>
              <option value="Deutsch">Deutsch</option>
            </select>
            <ChevronDown
              className="h-3.5 w-3.5 absolute right-0 pointer-events-none text-luxury-ink"
              strokeWidth={1.5}
            />
          </div>
        </div>
      </div>

      {/* Payment Badges */}
      <div className="px-6 pt-7 pb-5 flex flex-wrap items-center justify-center gap-2">
        {paymentBadges.map((badge) => (
          <span
            key={badge.name}
            className={`inline-flex items-center justify-center h-6 min-w-[40px] px-2 rounded-[3px] border border-luxury-border/90 bg-white text-[9px] tracking-[0.02em] ${badge.style}`}
          >
            {badge.name}
          </span>
        ))}
      </div>

      {/* Social Links */}
      <div className="px-6 pb-8 pt-2 flex items-center justify-center gap-6">
        <a
          href="#"
          aria-label="Facebook"
          className="w-8 h-8 rounded-full border border-luxury-ink/80 flex items-center justify-center text-luxury-ink hover:bg-luxury-ink hover:text-white transition-colors"
        >
          <FaFacebookF className="h-3.5 w-3.5" />
        </a>
        <a
          href="#"
          aria-label="Pinterest"
          className="w-8 h-8 rounded-full border border-luxury-ink/80 flex items-center justify-center text-luxury-ink hover:bg-luxury-ink hover:text-white transition-colors"
        >
          <FaPinterestP className="h-3.5 w-3.5" />
        </a>
        <a
          href="#"
          aria-label="TikTok"
          className="w-8 h-8 rounded-full border border-luxury-ink/80 flex items-center justify-center text-luxury-ink hover:bg-luxury-ink hover:text-white transition-colors"
        >
          <FaTiktok className="h-3.5 w-3.5" />
        </a>
        <a
          href="#"
          aria-label="Instagram"
          className="w-8 h-8 rounded-full border border-luxury-ink/80 flex items-center justify-center text-luxury-ink hover:bg-luxury-ink hover:text-white transition-colors"
        >
          <FaInstagram className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Subtle Trust Badge Bar */}
      <div className="px-5 pb-5 flex items-center justify-between text-[10px] text-luxury-muted/80">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#3B82F6]" strokeWidth={1.6} />
          Ethically Sourced Certified Diamonds
        </span>
        <span className="tracking-[0.08em] uppercase">Est. 1888</span>
      </div>
    </footer>
  );
};

export default Footer;
