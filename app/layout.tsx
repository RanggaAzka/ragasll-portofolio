import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageLoader } from "@/components/PageLoader";
import { BackToTop } from "@/components/BackToTop";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

const title = `${site.fullName} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.bio,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description: site.bio,
    type: "website",
    url: "/",
    siteName: `${site.fullName} — ${site.role}`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.bio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const email = socials.find((s) => s.id === "email")?.value;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  description: site.bio,
  url: site.url,
  ...(email ? { email } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogor",
    addressCountry: "ID",
  },
  sameAs: socials
    .filter((s) => s.external)
    .map((s) => s.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>
            <PageLoader />
            <CustomCursor />
            {children}
            <BackToTop />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
