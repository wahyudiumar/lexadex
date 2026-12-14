import Image from "next/image";
import Link from "next/link";

export function ComicDetailDesktop() {
  return (
    <div className="w-[373px]">
      <div className="relative h-[530px] w-full">
        <Image
          src="https://mangadex.org/covers/547b5366-e71a-400d-b48e-7d4447ac1cf3/5317a9fc-7d54-4279-9b6d-44d530cd83a9.jpg"
          alt=""
          className="rounded-xl object-contain md:object-fill"
          fill
        />
      </div>

      <div className="grid grid-cols-3 justify-center mt-5 py-4 bg-neutral-100 border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 rounded-lg">
        <div className="text-center">
          <h6 className="text-xl font-bold dark:text-yellow-500">2.0</h6>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Rating
          </p>
        </div>
        <div className="text-center border-x border-neutral-300 dark:border-neutral-600">
          <h6 className="text-xl font-bold dark:text-green-500">200</h6>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Views
          </p>
        </div>
        <div className="text-center">
          <h6 className="text-xl font-bold dark:text-blue-500">100</h6>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Bookmark
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-x-4">
        <div className="py-2 px-2 border border-neutral-200 dark:border-neutral-700 rounded-md">
          <label className="text-sm text-neutral-600 dark:text-neutral-400">
            Status
          </label>
          <h5 className="font-bold text-yellow-500">ONGOING</h5>
        </div>
        <div className="py-2 px-2 border border-neutral-200 dark:border-neutral-700 rounded-md">
          <label className="text-sm text-neutral-600 dark:text-neutral-400">
            Format
          </label>
          <h5 className="font-bold text-yellow-500">MANHWA</h5>
        </div>
      </div>

      <div className="mt-3">
        <Link
          href=""
          className="text-xs py-1 px-2 rounded-sm border border-neutral-400 dark:text-neutral-300"
        >
          Action
        </Link>
      </div>
    </div>
  );
}
