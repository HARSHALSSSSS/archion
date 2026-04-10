import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#000000] text-white pt-[50px] pb-12 sm:pt-[70px]">
      <div className="container mx-auto px-4 sm:px-8 max-w-[1280px]">
        {/* Main Footer Grid: Split into Logo/Links and Mailing List */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-20 lg:mb-32">

          {/* Left Side: Logo and Link Columns */}
          <div className="flex flex-col sm:flex-row w-full lg:w-2/3 gap-12 sm:gap-24 lg:gap-32">
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <a href="/" className="inline-flex items-center gap-2.5 select-none">
                {/* Shield icon */}
                <svg width="22" height="24" viewBox="0 0 20 22" fill="none" overflow="visible" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z"
                    stroke="white" strokeWidth="1.4" strokeLinejoin="round"
                  />
                  <path
                    d="M6.5 11l2.8 2.8L14 8"
                    stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.3em' }}
                  className="text-white text-[13px] font-bold uppercase"
                >
                  ARCHION
                </span>
              </a>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-x-12 sm:gap-x-24">
              {/* Product Column */}
              <div>
                <h3 className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#A1A1AA] mb-6">
                  Platform
                </h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="/products"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Compete
                    </a>
                  </li>
                  <li>
                    <a
                      href="/products"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Connect
                    </a>
                  </li>
                  <li>
                    <a
                      href="/products"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Commission
                    </a>
                  </li>
                </ul>
              </div>

              {/* Company Column */}
              <div>
                <h3 className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#A1A1AA] mb-6">
                  Company
                </h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="/about"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/competitions"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Competitions
                    </a>
                  </li>
                  <li>
                    <a
                      href="/news"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      News
                    </a>
                  </li>
                  <li>
                    <a
                      href="/pricing"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Contact
                    </a>
                  </li>
                  <li>
                    <a
                      href="/careers"
                      className="text-[12px] font-normal uppercase tracking-wide hover:text-[#A1A1AA] transition-colors duration-200"
                    >
                      Careers
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Mailing List Signup */}
          <div className="w-full lg:w-[320px] shrink-0">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#A1A1AA] mb-6">
              Join Our Mailing List
            </h3>
            <form action="#" method="GET" className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-[#18181B] border-none rounded-md px-4 py-3 text-[13px] text-white focus:outline-none focus:ring-1 focus:ring-[#EBFA13] transition-all duration-200 placeholder:text-[#52525B]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#EBFA13] px-4 py-3 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section: Copyright, Legal, and Socials */}
        <div className="flex flex-col-reverse sm:flex-row justify-between items-center border-t border-[#27272A] pt-10 gap-8">
          {/* Copyright + Legal */}
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#A1A1AA]">
              © 2026 ARCHION
            </span>
            <a href="/privacy" className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#52525B] hover:text-[#A1A1AA] transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-[10px] font-medium uppercase tracking-[0.05em] text-[#52525B] hover:text-[#A1A1AA] transition-colors">
              Terms
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            <a
              href="https://linkedin.com/company/archion"
              className="text-white hover:text-[#A1A1AA] transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/archion_hq"
              className="text-white hover:text-[#A1A1AA] transition-colors duration-200"
              aria-label="X"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
