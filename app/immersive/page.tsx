import type { Metadata } from "next";
import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Intro from "@/components/intro";
import LogoBadges from "@/components/logo-badges";
import PortfolioValue from "@/components/portfolio-value";
import Projects from "@/components/projects";
import Raci from "@/components/raci";
import Showreel from "@/components/showreel";
import Skills from "@/components/skills";
import ImmersiveStage, { type StageSection } from "@/components/immersive/stage";

export const metadata: Metadata = {
  title: "Immersive",
  robots: { index: false, follow: false },
};

const sections: StageSection[] = [
  { id: "home", label: "Home", nav: "Home", content: <Intro /> },
  {
    id: "reel",
    label: "Reel",
    nav: "Home",
    content: (
      <>
        <Showreel />
        <LogoBadges />
      </>
    ),
  },
  { id: "about", label: "About", nav: "About", content: <About /> },
  {
    id: "portfolio",
    label: "Portfolio",
    nav: "Portfolio",
    content: <PortfolioValue />,
  },
  { id: "projects", label: "Projects", nav: "Projects", content: <Projects /> },
  { id: "skills", label: "Skills", nav: "Skills", content: <Skills /> },
  { id: "engage", label: "Engage", nav: "Engage", content: <Raci /> },
  {
    id: "experience",
    label: "Experience",
    nav: "Experience",
    content: <Experience />,
  },
  {
    id: "contact",
    label: "Contact",
    nav: "Contact",
    content: (
      <>
        <Contact />
        <Footer />
      </>
    ),
  },
];

export default function ImmersivePage() {
  return <ImmersiveStage sections={sections} />;
}
