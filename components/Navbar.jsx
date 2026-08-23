"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? "bg-bg/80 backdrop-blur border-b border-border" : "bg-transparent border-b border-transparent"
        }`}
    >
      <nav className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="group font-display font-semibold tracking-tight text-lg text-ink hover:text-accent-dim transition-colors">
          <span className="text-accent group-hover:text-accent-dim">&lt;</span>
          Tanveer
          <span className="text-accent group-hover:text-accent-dim"> /&gt;</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-muted hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm  font-medium hover:bg-accent-dim transition-colors"
        >
          Get In Touch
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-ink hover:bg-surface"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="h-screen md:hidden border-t border-border bg-bg">
          <ul className="max-w-content mx-auto px-6 py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm text-muted hover:text-ink transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-bg"
              >
                Get In Touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;