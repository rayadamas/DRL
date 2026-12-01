import type { Metadata } from "next";
import ScrollyNotTechnical from "@/components/scrolly/not-technical";

export const metadata: Metadata = {
  title: "Not A Technical Problem",
  description:
    "Most stalled AI initiatives are not technical failures. They are business decisions nobody was assigned to make. Thirty minutes to find out which one yours is.",
  alternates: { canonical: "/not-technical" },
  openGraph: {
    type: "website",
    url: "https://drl.bio/not-technical",
    title: "Not A Technical Problem | Diamond Ray Louden",
    description:
      "Most stalled AI initiatives are not technical failures. They are business decisions nobody was assigned to make.",
    siteName: "drl.bio",
  },
  twitter: {
    card: "summary",
    title: "Not A Technical Problem | Diamond Ray Louden",
    description:
      "Most stalled AI initiatives are not technical failures. They are business decisions nobody was assigned to make.",
  },
};

export default function NotTechnical() {
  return <ScrollyNotTechnical />;
}
