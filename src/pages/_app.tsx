import "../styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "@hooks/useDarkMode";
import { useResize } from "@hooks/useResize";

import { useEffect, useState } from "react";

import { NavbarComponent } from "@components/navbar/NavbarComponent";
import { NavbarBottom } from "@components/navbar/NavbarBottom";
import { FooterComponent } from "@components/FooterComponent";

export default function App({ Component, pageProps }: AppProps) {
  const [mounted, setMounted] = useState(false);
  const resize = useResize();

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
      <NavbarComponent />
      <Component {...pageProps} />

      <FooterComponent />

      {resize === null ? null : resize < 1024 && <NavbarBottom />}
    </ThemeProvider>
  );
}
