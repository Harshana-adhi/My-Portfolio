import type { Metadata, Viewport } from "next";
import { Antonio, Hanken_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { site } from "@/data/site";
import "./globals.css";

const head = Antonio({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name.join(" "), type: "website" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#121412" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name.join(" "),
  url: site.url,
  email: `mailto:${site.email}`,
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Kelaniya" },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="data-theme" forcedTheme="dark">
          <a className="sr-only-focus" href="#main">Skip to content</a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
