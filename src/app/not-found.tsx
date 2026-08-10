import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] md:min-h-[70vh] flex flex-col items-center justify-center bg-cardBg text-mainText text-center px-4 font-barlow">
      <h1 className="text-5xl md:text-6xl mb-4 font-ubermove">404</h1>
      <h2 className="text-lg md:text-xl mb-4 font-ubermove">Page Not Found</h2>
      <p className="text-base md:text-lg mb-8 font-ubermove">
        Sorry, the page you are looking for does not exist.
        <br />
        You can go back to the{" "}
        <Link
          href="/"
          className="border-b border-mainText transition-colors tracking-wide pb-0.5"
        >
          homepage
        </Link>
        .
      </p>
    </div>
  );
}
