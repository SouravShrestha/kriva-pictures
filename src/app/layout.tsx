import type { Metadata } from "next";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import Footer from "@/components/footer/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import bannerService from "@/api/banner/bannerService";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.krivapictures.com.au"),
  title: {
    default: "Kriva Pictures - Professional Photography ACT",
    template: "%s - Kriva Pictures",
  },
  description:
    "Kriva Pictures - Professional photography services capturing life's most beautiful moments. Explore our portfolio of stunning visual storytelling.",
  keywords: [
    "Kriva Pictures",
    "photography",
    "professional photographer",
    "portrait",
    "wedding",
    "event photography",
    "visual storytelling",
  ],
  authors: [{ name: "Kriva Pictures" }],
  openGraph: {
    title: "Kriva Pictures - Professional Photography ACT",
    description:
      "Professional photography services capturing life's most beautiful moments.",
    type: "website",
    url: "https://www.krivapictures.com.au",
    images: [{ url: "/logo512.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kriva Pictures - Professional Photography ACT",
    description:
      "Professional photography services capturing life's most beautiful moments.",
    images: ["/logo512.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerImages = await bannerService.fetchImageUrls("kp-footer-banner");

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-mainBg min-h-screen text-mainText">
        <ThemeProvider>
          <NextTopLoader
            color="var(--color-mainText)"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl
            showSpinner={false}
            easing="ease"
            speed={200}
            shadow={false}
          />
          {children}
          <Footer footerImages={footerImages} />
        </ThemeProvider>
      </body>
    </html>
  );
}
