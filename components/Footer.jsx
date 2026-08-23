"use client";
import { profile, socialIcons, sectionLinks } from "@/lib/data";
import { ArrowUp } from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-accent/3">

      <div className="flex flex-col lg:flex-row justify-between gap-5 border-t border-border px-6 py-5 lg:py-15">
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0">
          <a href="#home" className="font-display font-semibold tracking-tight text-lg text-ink hover:text-accent transition-colors">
            Tanveer
          </a>
          <div className="text-faint mt-1 ml-2">
            {profile.title} <span className="mx-1">|</span> {profile.subtitle}.
            <p className="my-1">Building modern, responsive, and scalable web</p>
            <p>applications with Next.js and the MERN stack.</p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-wrap  justify-between gap-5 sm:gap-10 md:px-10">

          <div>
            <h4 className="font-display font-semibold tracking-tight text-ink">Navigation</h4>
            <ul className="mt-1 space-y-0.5 text-xs sm:text-sm">
              {sectionLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-faint hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold tracking-tight text-ink">Services</h4>
            <ul className="mt-1 space-y-0.5 text-xs sm:text-sm">
              <li>
                <a href="#services" className="text-faint hover:text-accent">
                  Full-Stack Development
                </a>
              </li>
              <li>
                <a href="#services" className="text-faint hover:text-accent">
                  E-Commerce Solutions
                </a>
              </li>
              <li>
                <a href="#services" className="text-faint hover:text-accent">
                  Figma to Next.js
                </a>
              </li>
              <li>
                <a href="#services" className="text-faint hover:text-accent">
                  API Development
                </a>
              </li>
              <li>
                <a href="#services" className="text-faint hover:text-accent">
                  Performance Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* SocialIcons Links */}
          <div>
            <h4 className="font-display font-semibold tracking-tight text-ink">Connect</h4>
            <div className="mt-1.5 flex flex-wrap gap-3">
              {socialIcons.map((item) => {
                const Icon = item.icon
                return (
                  <a key={item.label} href={item.href} aria-label={item.label} className="flex items-center justify-center rounded-lg border border-gray-500 bg-surface p-1.5 text-faint transition-all hover:border-accent hover:bg-surface2 hover:text-accent">
                    <Icon className="size-3 sm:size-4.5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <button onClick={handleBackToTop} aria-label="Back to top" className="absolute right-5 bottom-10 flex items-center gap-1 sm:gap-2 rounded-lg border border-gray-500 bg-surface px-1 sm:px-3 py-0.5 sm:py-2 text-[10px] sm:text-xs sm:font-semibold transition-all hover:border-accent hover:text-accent cursor-pointer">
          <span>Back to Top</span>
          <ArrowUp className="size-3" />
        </button>
      </div>

      <p className="text-xs text-faint text-center border-t border-border py-2">© {year} {profile.name}. All rights reserved.</p>

    </footer >
  );
};

export default Footer;