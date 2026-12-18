import Head from "next/head";
import { useRouter } from "next/router";
import { useMemo } from "react";

import { dataKomik } from "@datas/dataKomik";
import { dataChapters } from "@datas/dataChapters";

import { ChapterComponent } from "@components/browsedetail/ChapterComponent";
import { ComicDetailDesktop } from "@components/browsedetail/ComicDetailDesktop";
import { InfoComicDesktop } from "@components/browsedetail/InfoComicDesktop";

export default function BrowseIDPage() {
  const router = useRouter();
  const { browseID } = router.query;

  const komikArr = useMemo(() => {
    if (!router.isReady || !browseID) return undefined;

    return dataKomik.find((item) => item.id === Number(browseID));
  }, [router.isReady, browseID]);

  const chapterArr = useMemo(() => {
    if (!komikArr) return [];

    return dataChapters
      .filter((chapter) => chapter.comicID === komikArr?.id)
      .sort((a, b) => b.chapter - a.chapter);
  }, [komikArr]);

  return (
    <>
      <Head>
        <title>{komikArr?.name}</title>
      </Head>

      <main className="mt-32 px-5 sm:px-20 xl:px-32 mb-20 flex gap-x-7">
        <ComicDetailDesktop name={komikArr?.name} images={komikArr?.images} />

        <div className="w-full">
          <InfoComicDesktop
            name={komikArr?.name}
            description={komikArr?.description}
          />

          <div className="bg-white dark:bg-neutral-800 py-6 rounded-lg mt-6">
            <div className="px-4">
              <h4>Chapter {chapterArr.length}</h4>
              <input
                type="text"
                className="w-full py-2.5 mt-4 nb-4 rounded-md px-4 text-base dark:text-neutral-300 outline-none bg-neutral-100 border border-neutral-100 dark:border-neutral-700 dark:bg-neutral-900"
                placeholder="Search Chapters..."
              />
            </div>

            <ul className="py-4">
              {chapterArr.map((chapter, chapterIndex) => (
                <li
                  key={`${chapter.chapter}${chapterIndex + 1}`}
                  className="border-b-2 border-neutral-200 dark:border-neutral-700"
                >
                  <ChapterComponent
                    comicID={komikArr?.id}
                    chapters={chapter.chapter}
                    titleChapter={chapter.titleChapter}
                    views={chapter.views}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
