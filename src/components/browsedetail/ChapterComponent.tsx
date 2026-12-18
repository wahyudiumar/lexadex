import Link from "next/link";

import { EyeIcon } from "lucide-react";

export function ChapterComponent({
  comicID = 0,
  chapters = 0,
  titleChapter = "",
  views = 0,
}) {
  return (
    <Link
      href={`./${comicID}/chapter/${chapters}`}
      className="flex items-center justify-between px-4 py-4"
    >
      <div className="flex items-center gap-x-3">
        <p className="">Ch.{chapters}</p>
        <h6>
          {titleChapter.length > 50
            ? titleChapter.substring(0, 50) + "..."
            : titleChapter}
        </h6>
      </div>

      <div className="flex items-center text-sm gap-x-6">
        <p className="flex items-center gap-x-1 text-neutral-600 dark:text-neutral-400">
          <EyeIcon className="w-5 h-5 text-amber-600" />
          {views}
        </p>
        <p className="text-neutral-600 dark:text-neutral-400">4 hari lalu</p>
      </div>
    </Link>
  );
}
