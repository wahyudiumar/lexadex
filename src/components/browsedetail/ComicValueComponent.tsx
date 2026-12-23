export function ComicValueComponent() {
  return (
    <div className="grid grid-cols-3 justify-center mt-5 py-4 bg-white border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 rounded-lg">
      <div className="text-center">
        <h6 className="text-xl font-bold dark:text-yellow-500">2.0</h6>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">Rating</p>
      </div>
      <div className="text-center border-x border-neutral-300 dark:border-neutral-600">
        <h6 className="text-xl font-bold dark:text-green-500">200</h6>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">Views</p>
      </div>
      <div className="text-center">
        <h6 className="text-xl font-bold dark:text-blue-500">100</h6>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Bookmark
        </p>
      </div>
    </div>
  );
}
