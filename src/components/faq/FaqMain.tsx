"use client";

import { useState } from "react";
import Link from "next/link";
import type { FaqCategory } from "@/types/faq";
import ArrowIcon from "@/components/icons/ArrowIcon";

interface FaqMainProps {
  categories: FaqCategory[];
}

const FaqMain = ({ categories }: FaqMainProps) => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-mainBg text-mainText min-h-screen">
      <div className="relative bg-cover bg-center flex items-center justify-center md:pt-20 md:pb-16 py-8 md:mt-14">
        <div className="text-center z-10">
          <p className="text-sm md:text-base font-ubermove tracking-widest uppercase mb-8">
            What you need to know
          </p>
          <h1 className="text-3xl md:text-5xl font-ubermove tracking-wide px-4">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-0 -mt-4 md:mt-0">
        {categories.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-ubermove text-mainText">No FAQs available at the moment.</p>
          </div>
        ) : (
          categories.map((category, categoryIndex) => (
            <div key={category.id ?? categoryIndex} className="mb-16">
              <div className="flex items-center mb-6 mt-20">
                <h2 className="text-sm md:text-sm font-ubermove tracking-widest uppercase">
                  {categoryIndex + 1}. {category.name}
                </h2>
              </div>
              <div className="space-y-0">
                {category.faqs?.map((faq, faqIndex) => {
                  const key = `${category.id}-${faq.id}`;
                  const isOpen = openItems[key];
                  return (
                    <div key={faq.id ?? faqIndex} className="border-b border-borderLight">
                      <button
                        onClick={() => toggleItem(key)}
                        className="w-full py-6 md:py-8 flex items-start justify-between text-left"
                      >
                        <h3 className="text-lg md:text-lg font-ubermove tracking-wide text-mainText pr-4">
                          {faq.question}
                        </h3>
                        <div className="flex-shrink-0">
                          <svg
                            className={`w-5 h-5 text-mainText transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                        </div>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                      >
                        <div className="pb-8">
                          <p className="text-base md:text-lg font-ubermove text-secondaryText tracking-wide leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        <div className="md:my-24 my-12 text-center">
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-ubermove tracking-wide mb-4">
              Still have questions?
            </h3>
            <p className="text-base md:text-sm font-ubermove text-secondaryText tracking-wide mb-8">
              We&apos;re here to help! Reach out to us directly.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-2.5 bg-btnBg border-1.5 border-mainText text-btnText tracking-wider text-sm hover:underline transition-colors duration-300 font-ubermove rounded-md font-bold"
          >
            Contact Us
            <ArrowIcon className="h-2.5 ml-2 mt-[1.2px]" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FaqMain;
