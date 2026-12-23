import Image from "next/image";
import Link from "next/link";

import type { DataKomik } from "@type/komik";

export function CardUpdate({
  id = 0,
  name = "",
  images = "",
  chapter,
}: DataKomik) {
  return (
    <Link href={`/browse/${id}`} className="flex items-start gap-x-5" key={id}>
      <div className="relative rounded-lg w-56 h-56">
        <Image src={images} alt={name} className="rounded-lg" fill />
      </div>

      <div className="w-80">
        <h6 className="text-base font-bold">
          {name.length > 40 ? name.slice(0, 40) + "..." : name}
        </h6>
        <div className=" mt-4 flex flex-col gap-y-2">
          {chapter.map((chapters) => (
            <Link
              key={`${chapters}${chapters + 1}`}
              href={`/chapter/${chapters}`}
              className="flex justify-between items-center px-2 py-2 rounded-md dark:bg-neutral-800 dark:hover:bg-neutral-700 bg-neutral-200 hover:bg-neutral-300"
            >
              <div className="flex text-xs relative gap-x-0.5">
                <p>Chapter {chapters}</p>
                {/* <span className="text-[10px] -mt-1 font-semibold text-yellow-500">
                UP
              </span> */}
              </div>
              <p className="text-xs">9 hours</p>
            </Link>
          ))}
        </div>
      </div>
    </Link>
  );
}
