"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import logoIcon from "@/assets/svgs/logo.svg";
import logoWhiteIcon from "@/assets/svgs/logo-white.svg";
import { NAV_LINKS } from "@/resources/navLinks";
import ThemeToggle from "./ThemeToggle";
import { ExpandIcon } from "../icons/ExpandIcon";

interface NavbarProps {
  navImageUrl?: string | null;
}

const Navbar = ({ navImageUrl }: NavbarProps) => {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock scroll (including mobile Safari, which scrolls the <html> element
  // rather than <body>) while the mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    const scrollY = window.scrollY;
    const { style: htmlStyle } = document.documentElement;
    const { style: bodyStyle } = document.body;

    const prevHtmlOverflow = htmlStyle.overflow;
    const prevBodyOverflow = bodyStyle.overflow;
    const prevBodyPosition = bodyStyle.position;
    const prevBodyTop = bodyStyle.top;
    const prevBodyWidth = bodyStyle.width;

    htmlStyle.overflow = "hidden";
    bodyStyle.overflow = "hidden";
    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.width = "100%";

    return () => {
      htmlStyle.overflow = prevHtmlOverflow;
      bodyStyle.overflow = prevBodyOverflow;
      bodyStyle.position = prevBodyPosition;
      bodyStyle.top = prevBodyTop;
      bodyStyle.width = prevBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [isMenuOpen]);

  return (
    <nav
      ref={navRef}
      className={`relative flex items-center justify-between px-6 md:px-24 bg-mainBg transition-all duration-300 z-50 w-full h-20`}
    >
      {/* Logo */}
      <Link href="/" className="cursor-pointer flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <img
            src={logoIcon.src}
            alt="Kriva Pictures Logo"
            className="h-8 w-auto md:h-8 dark:hidden"
          />
          <img
            src={logoWhiteIcon.src}
            alt="Kriva Pictures Logo"
            className="h-8 w-auto md:h-8 hidden dark:block"
          />
          <div className="flex flex-col justify-center leading-tight mb-0.5 ml-0.5">
            <span className="font-ubermove text-[13px] tracking-wide leading-tight">
              Kriva
            </span>
            <span className="font-ubermove text-[13px] tracking-wide leading-tight">
              Pictures
            </span>
          </div>
        </div>
      </Link>

      {/* Nav Links - centered */}
      <div className="hidden md:flex items-center">
        <ul className="flex space-x-8 lg:space-x-10 text-mainText font-ubermove font-medium tracking-wide text-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`hover:text-mainText cursor-pointer transition-colors ${
                  (
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href)
                  )
                    ? "border-b border-borderColor"
                    : "hover:border-b border-borderColor"
                }`}
                style={{ paddingBottom: "4px" }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center">
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden flex-shrink-0 flex items-center justify-center cursor-pointer p-2 rounded-full transition-colors"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {isMenuOpen ? (
            // Close icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-mainText ml-2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            // Hamburger / expand icon
            <div className="w-5 ml-2">
              <ExpandIcon className="w-4" />
            </div>
          )}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <div
        id="mobile-nav-menu"
        className={`md:hidden absolute top-full left-0 w-full bg-mainBg overflow-hidden transition-all duration-300 ease-in-out z-10 ${
          isMenuOpen ? "max-h-96 opacity-100 pb-9" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col text-mainText font-ubermove font-medium tracking-wide text-base px-14 py-2 text-right">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`inline-block pt-3 cursor-pointer transition-colors ${
                  (
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href)
                  )
                    ? "border-b border-borderColor"
                    : "hover:border-b border-borderColor"
                }`}
                style={{ paddingBottom: "4px" }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Backdrop overlay: blurs and disables interaction with content below the menu */}
      <div
        aria-hidden="true"
        onClick={() => setIsMenuOpen(false)}
        className={`md:hidden absolute left-0 top-full w-full h-[calc(100vh-5rem)] backdrop-blur-sm bg-mainBg/30 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
    </nav>
  );
};

export default Navbar;
