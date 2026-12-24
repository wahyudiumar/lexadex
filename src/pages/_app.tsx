import "../styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "@hooks/useDarkMode";
import { useTheme } from "next-themes";
import { useResize } from "@hooks/useResize";

import { NavbarDesktop } from "@components/navbar/NavbarDesktop";
import { NavbarMobile } from "@components/navbar/NavbarMobile";

import { useEffect, useState } from "react";

import { NavbarComponent } from "@components/navbar/NavbarComponent";
import { NavbarBottom } from "@components/navbar/NavbarBottom";
import { FooterComponent } from "@components/FooterComponent";

export default function App({ Component, pageProps }: AppProps) {
  const [mounted, setMounted] = useState(false);
  const resize = useResize();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button type="button" className="w-5 h-5" aria-label="Loading theme" />
    );
  }
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <header
        className={`w-full fixed shadow-sm border-b-0 top-0 h-20 z-50 ${resolvedTheme === "dark" ? "bg-[#121212]" : "bg-white"}`}
      >
        {resize === null ? null : resize > 1024 ? (
          <NavbarDesktop />
        ) : (
          <NavbarMobile />
        )}
      </header>
      <NavbarComponent />
      <Component {...pageProps} />

      <FooterComponent />

      {resize === null ? null : resize < 1024 && <NavbarBottom />}
    </ThemeProvider>
  );
}
