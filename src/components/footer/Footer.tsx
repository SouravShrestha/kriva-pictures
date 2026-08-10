"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import texts from "@/resources/texts";
import FooterGallery from "./FooterGallery";
import ArrowIcon from "../icons/ArrowIcon";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
];

const INFORMATION_LINKS = [
  { to: "/contact", label: "Book a Session" },
  { to: "/packages", label: "Pricing" },
];

interface FooterProps {
  footerImages?: string[];
}

const Footer = ({ footerImages = [] }: FooterProps) => {
  const pathname = usePathname();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(texts.footer.email);
  };

  return (
    <footer className="w-full mt-20">
      {/* Main Footer */}
      <div className="w-full text-mainText">
        <div className=" max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Left: CTA */}
            <div className="md:col-span-5">
              <span className="font-ubermove text-xs uppercase tracking-wider text-borderColor">
                Contact Us
              </span>
              <h2 className="font-ubermove text-lg md:text-2xl mt-4 tracking-wide text-mainText">
                Let&rsquo;s discuss your
                <br />
                vision with us.
              </h2>

              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-10
               justify-start">
                <a
                  href={texts.footer.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-borderColor hover:text-mainText transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
                <a
                  href={texts.footer.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-borderColor hover:text-mainText transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                      strokeWidth={2}
                    />
                    <circle cx="12" cy="12" r="4" strokeWidth={2} />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1.5"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>
              </div>

              {/* Contact Info */}
              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-borderColor shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  <a
                    href={`mailto:${texts.footer.email}`}
                    className="font-ubermove text-sm tracking-wide text-borderColor hover:text-mainText transition-colors"
                  >
                    {texts.footer.email}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-borderColor shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <a
                    href={`tel:${texts.footer.phone}`}
                    className="font-ubermove text-sm tracking-wide text-borderColor hover:text-mainText transition-colors"
                  >
                    {texts.footer.phone}
                  </a>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-borderColor shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <span className="font-ubermove text-sm tracking-wide text-borderColor">
                    {texts.footer.address[0]}, {texts.footer.address[1]}
                  </span>
                </div>
              </div>

              {/* Schedule CTA Button */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-10 px-6 py-3 bg-btnBg rounded-md text-sm font-ubermove tracking-wide text-btnText hover:opacity-90 transition-colors font-bold"
              >
                Schedule a visit now
                <ArrowIcon className="h-2.5 ml-1 mt-[1.2px]" />
              </Link>
            </div>

            {/* Right: Links Columns */}
            <div className="md:col-span-7 grid grid-cols-2 gap-8 md:pl-12">
              {/* Quick Links */}
              <div>
                <span className="font-ubermove text-[11px] md:text-xs uppercase tracking-wider text-borderColor">
                  Quick Links
                </span>
                <ul className="mt-6 space-y-4">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.to}>
                      <Link
                        href={link.to}
                        className={`font-ubermove text-sm tracking-wide transition-colors hover:text-mainText cursor-pointer ${
                          (
                            link.to === "/"
                              ? pathname === "/"
                              : pathname.startsWith(link.to)
                          )
                            ? "text-mainText border-b border-borderColor"
                            : "text-borderColor hover:border-b border-borderColor"
                        }`}
                        style={{ paddingBottom: "4px" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Information */}
              <div>
                <span className="font-ubermove text-[11px] md:text-xs uppercase tracking-wider text-borderColor">
                  Information
                </span>
                <ul className="mt-6 space-y-4">
                  {INFORMATION_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.to}
                        className={`font-ubermove text-sm tracking-wide transition-colors hover:text-mainText cursor-pointer ${
                          (
                            link.to === "/"
                              ? pathname === "/"
                              : pathname.startsWith(link.to)
                          )
                            ? "text-mainText border-b border-borderColor"
                            : "text-borderColor hover:border-b border-borderColor"
                        }`}
                        style={{ paddingBottom: "4px" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Gallery */}
        <div className="w-full overflow-hidden mt-8">
          <FooterGallery images={footerImages} />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 max-w-7xl mx-auto px-6 md:px-12 pb-8">
          <span className="font-ubermove text-xs tracking-wide text-borderColor">
            &copy; Kriva Pictures 2026. All Rights Reserved.
          </span>
          <span className="font-ubermove text-xs tracking-wide text-borderColor">Photos by Kriva Pictures</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
