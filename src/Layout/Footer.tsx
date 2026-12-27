import React from "react";
import { Link } from "react-router-dom";

const publicLinks = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/event" },
  { label: "Score", to: "/score" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Help", to: "/help" },
  { label: "Sign In", to: "/login" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-luxury-border text-luxury-ink w-full px-6 py-10">
      <div className="flex flex-col items-center text-center">
        {/* Wordmark */}
        <Link to="/" className="flex flex-col items-center select-none mb-6">
          <span
            className="text-[20px] leading-none tracking-[0.22em] font-medium uppercase"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            DE BEERS
          </span>
          <span className="text-[8px] tracking-[0.42em] uppercase text-luxury-muted mt-1 pl-[0.42em]">
            LONDON
          </span>
        </Link>

        {/* Public Route Links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 max-w-[360px]"
        >
          {publicLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[11px] tracking-[0.14em] uppercase text-luxury-muted hover:text-luxury-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="mt-7 pt-5 w-full border-t border-luxury-border/70 text-[10px] tracking-[0.1em] uppercase text-luxury-muted">
          &copy; {new Date().getFullYear()} De Beers. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
