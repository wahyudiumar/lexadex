import Head from "next/head";
import { useRouter } from "next/router";

import { CardUpdate } from "@components/update/CardUpdate";
import { PaginationUpdate } from "@components/update/PaginationUpdate";

import { dataKomik } from "@datas/dataKomik";

export default function UpdatesPage() {
  const router = useRouter();

  const ITEMS_PER_PAGE = 9;

  const currentPage = Math.min(
    Math.max(1, Number(router.query.page) || 1),
    Math.ceil(dataKomik.length / ITEMS_PER_PAGE),
  );

  const totalPages = Math.ceil(dataKomik.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentUpdates = dataKomik.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return (
    <>
      <Head>
        <title>Updates Komik Terbaru</title>
      </Head>

      <main className="mt-32 px-5 md:px-20 xl:px-32 mb-20">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
          {currentUpdates.map((item) => (
            <CardUpdate
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              images={item.images}
              genre={item.genre}
              chapter={item.chapter}
            />
          ))}
        </div>

        <div className="mt-8">
          <PaginationUpdate currentPage={currentPage} totalPages={totalPages} />
        </div>
      </main>
    </>
  );
}
