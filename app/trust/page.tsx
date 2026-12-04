import type { Metadata } from "next";
import ScrollyTrust from "@/components/scrolly/trust";

export const metadata: Metadata = {
  title: "Trust Is A Record",
  description:
    "LinkedIn that starts conversations, for the role or the clients you’re after: what you post, how often, and what happens after someone looks.",
  alternates: { canonical: "/trust" },
  openGraph: {
    type: "website",
    url: "https://drl.bio/trust",
    title: "Trust Is A Record | Diamond Ray Louden",
    description:
      "Land the role. Land the client. Your LinkedIn should be starting both conversations.",
    siteName: "drl.bio",
  },
  twitter: {
    card: "summary",
    title: "Trust Is A Record | Diamond Ray Louden",
    description:
      "Land the role. Land the client. Your LinkedIn should be starting both conversations.",
  },
};

export default function Trust() {
  return <ScrollyTrust />;
}
