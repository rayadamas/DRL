import "./globals.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import LayoutClient from "@/components/layout-client";

const SITE_URL = "https://drl.bio";
const SITE_TITLE = "Diamond Ray Louden | Sales Engineering & Applied AI";
const SITE_DESCRIPTION =
  "Between the people who build the systems and the leaders who answer for them. Sales engineering, identity and access, and applied AI, from Chicago.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Diamond Ray Louden",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "drl.bio",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="dark !scroll-smooth overflow-x-clip"
      suppressHydrationWarning
    >
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans text-swiss-text relative overflow-x-clip pt-28 sm:pt-36`}
      >
        <LayoutClient>{children}</LayoutClient>
        <Analytics />
      </body>
    </html>
  );
}
