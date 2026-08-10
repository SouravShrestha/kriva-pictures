"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import texts from "@/resources/texts";
import FooterGallery from "./FooterGallery";
import ArrowIcon from "../icons/ArrowIcon";
import { FacebookIcon } from "../icons/FacebookIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import { EmailIcon } from "../icons/EmailIcon";
import { PhoneIcon } from "../icons/PhoneIcon";
import { MapIcon } from "../icons/MapIcon";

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
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href={texts.footer.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-borderColor hover:text-mainText transition-colors"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              </div>

              {/* Contact Info */}
              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center gap-3">
                  <EmailIcon className="w-5 h-5 text-borderColor shrink-0" />
                  <a
                    href={`mailto:${texts.footer.email}`}
                    className="font-ubermove text-sm tracking-wide text-borderColor hover:text-mainText transition-colors"
                  >
                    {texts.footer.email}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 text-borderColor shrink-0" />
                  <a
                    href={`tel:${texts.footer.phone}`}
                    className="font-ubermove text-sm tracking-wide text-borderColor hover:text-mainText transition-colors"
                  >
                    {texts.footer.phone}
                  </a>
                </div>

                {/* Address */}
                <a
                  href={texts.footer.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-mainText transition-colors"
                >
                  <MapIcon className="w-5 h-5 text-borderColor shrink-0 mt-0.5" />
                  <span className="font-ubermove text-sm tracking-wide text-borderColor">
                    {texts.footer.address[0]}, {texts.footer.address[1]}
                  </span>
                </a>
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
