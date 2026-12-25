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
      <div className="relative rounded-lg min-w-40 sm:min-w-40 md:min-w-40 h-56">
        <Image
          src={images}
          alt={name}
          className="rounded-lg lg:object-fill"
          fill
        />
      </div>

      <div className="w-full sm:w-96 min-w-0">
        <h6 className="text-base font-bold leading-tight line-clamp-2">
          {name}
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
              </div>
              <p className="text-xs">9 hours</p>
            </Link>
          ))}
        </div>
      </div>
    </Link>
  );
}
