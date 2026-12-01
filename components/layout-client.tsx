"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import AmbientSound from "@/components/ambient-sound";
import { Toaster } from "react-hot-toast";
import ActiveSectionContextProvider from "@/context/active-section-context";

const GradientBackground = dynamic(
  () => import("@/components/gradient-background"),
  { ssr: false }
);

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <>
      <GradientBackground />

      <ActiveSectionContextProvider>
        <Header />
        {children}
        {pathname === "/immersive" ? null : <Footer />}
        <AmbientSound />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-card)",
              color: "var(--color-text)",
              border: "1px solid var(--color-border)",
            },
          }}
        />
      </ActiveSectionContextProvider>
    </>
  );
}
