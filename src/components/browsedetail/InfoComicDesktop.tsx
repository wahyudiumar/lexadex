import { useState } from "react";

import { ChevronDownIcon } from "lucide-react";

export function InfoComicDesktop({ name = "", description = "" }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-transparent sm:bg-white sm:border border-neutral-300 dark:border-neutral-700 sm:dark:bg-neutral-800 sm:p-6 rounded-lg mb-8 sm:mb-0 mt-6 lg:mt-0">
      <div>
        <h2 className="text-2xl font-semibold">{name}</h2>
        <div className="my-3 flex gap-x-3">
          <span className="text-xs rounded-md bg-[#527553] px-3 py-1 text-neutral-200">
            RANK #400
          </span>
          <span className="text-xs rounded-md bg-[#3A506B] px-3 py-1 text-neutral-200">
            NEW
          </span>
        </div>
        <p className="text-neutral-600 dark:text-neutral-300">
          {description.length > 100
            ? !showMore
              ? description.substring(0, 100) + "..."
              : description
            : description}
        </p>
      </div>

      <div className="flex flex-col items-end">
        <button
          type="button"
          onClick={() => setShowMore(!showMore)}
          className="mt-3 w-fit text-yellow-500 flex gap-x-1.5 items-center font-semibold text-sm"
        >
          Show more{" "}
          <ChevronDownIcon
            className={`w-5 h-fit ${showMore ? "rotate-180" : "rotate-0"}`}
          />
        </button>
      </div>
    </div>
  );
}
