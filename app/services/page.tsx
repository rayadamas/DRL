import type { Metadata } from "next";
import ScrollyServices from "@/components/scrolly/services";

const DESCRIPTION =
  "Websites, project management, Obsidian systems, job search operations, DJ booking, custom playlists, and wellness accountability. Every engagement is confidential and priced on a call.";

export const metadata: Metadata = {
  title: "Services",
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "https://drl.bio/services",
    title: "Services | Diamond Ray Louden",
    description: "Built, booked, and kept on schedule. Seven ways to work with me.",
    siteName: "drl.bio",
  },
  twitter: {
    card: "summary",
    title: "Services | Diamond Ray Louden",
    description: "Built, booked, and kept on schedule. Seven ways to work with me.",
  },
};

export default function Services() {
  return <ScrollyServices />;
}
