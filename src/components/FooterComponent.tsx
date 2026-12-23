import Image from "next/image";

import { useTheme } from "next-themes";

import LogoDarkImage from "@public/lexadex-dark.png";
import LogoLightImage from "@public/lexadex-light.png";

export function FooterComponent() {
  const { resolvedTheme } = useTheme();

  return (
    <footer className="bg-white border border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 min-h-20 mx-auto flex flex-col items-center py-10 w-full">
      {resolvedTheme === "dark" ? (
        <Image
          src={LogoLightImage}
          alt="Lexadex Icon"
          className="w-48 md:w-60"
        />
      ) : (
        <Image
          src={LogoDarkImage}
          alt="Lexadex Icon"
          className="w-48 md:w-60"
        />
      )}
      <div className="h-0.5 w-3/4 md:w-1/2 bg-neutral-500 dark:bg-neutral-900 my-3" />

      <p className="text-xs md:text-sm">&copy;2026 LexadexToon - Indonesian</p>
    </footer>
  );
}
