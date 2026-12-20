import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useMemo } from "react";

import { useResize } from "@hooks/useResize";

import { dataKomik } from "@datas/dataKomik";
import { dataChapters } from "@datas/dataChapters";

import { ChapterComponent } from "@components/browsedetail/ChapterComponent";
import { ComicValueComponent } from "@components/browsedetail/ComicValueComponent";
// import { CompositeListContextValue } from "@base-ui/react/internals/composite";
// import { ComicDetailPopupMobile } from "@components/browsedetail/ComicDetailPopupMobile";
import { ComicDetailDesktop } from "@components/browsedetail/ComicDetailDesktop";
import { InfoComicDesktop } from "@components/browsedetail/InfoComicDesktop";

export default function BrowseIDPage() {
  const resize = useResize();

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

      <main className="mt-32 px-5 md:px-20 lg:px-32 mb-10 sm:mb-20 lg:flex gap-x-7">
        {resize === null
          ? null
          : resize < 1024 && (
              <>
                <div className="relative w-full h-80">
                  <Image
                    src={`${komikArr?.images}`}
                    alt={`${komikArr?.name}`}
                    className="object-contain"
                    fill
                  />
                </div>

                {/* <div className="bg-white border border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 py-3 mt-6 rounded-md px-4">
                  <h2 className="text-xl md:text-2xl font-bold">
                    {komikArr?.name}
                  </h2>
                  <h6 className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Debitis, non!
                  </h6>

                  <div className="flex items-center gap-x-2 my-3">
                    <span className="text-xs rounded-sm bg-[#527553] px-3 py-1 text-neutral-200">
                      RANK #400
                    </span>
                    <span className="text-xs rounded-sm bg-[#3A506B] px-3 py-1 text-neutral-200">
                      NEW
                    </span>
                  </div>

                  <p className="text-neutral-600 dark:text-neutral-300 text-base">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Deserunt tenetur saepe corrupti nobis. Expedita soluta,
                    quibusdam consequatur obcaecati vel nesciunt.
                  </p>
                </div> */}
              </>
            )}

        {resize === null
          ? null
          : resize > 1024 && (
              <ComicDetailDesktop
                name={komikArr?.name}
                images={komikArr?.images}
              />
            )}

        <div className="w-full">
          {/* {resize === null
            ? null
            : resize > 1024 && ( */}
          <InfoComicDesktop
            name={komikArr?.name}
            description={komikArr?.description}
          />
          {/* )} */}

          {resize === null ? null : resize < 1024 && <ComicValueComponent />}

          <div className="sm:bg-white sm:border border-neutral-300 dark:border-neutral-700 sm:dark:bg-neutral-800 py-6 rounded-lg sm:mt-6">
            <div className="sm:px-4">
              <h4>Chapter {chapterArr.length}</h4>
              <input
                type="text"
                className="w-full py-2.5 mt-4 nb-4 rounded-md px-4 text-base dark:text-neutral-300 outline-none bg-neutral-100 border border-neutral-100 dark:border-neutral-700 dark:bg-neutral-900"
                placeholder="Search Chapters..."
              />
            </div>

            <ul className="py-4 max-h-96 overflow-y-auto">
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
