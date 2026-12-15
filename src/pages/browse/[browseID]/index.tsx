import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";

import { dataKomik } from "@datas/dataKomik";

import { ComicDetailDesktop } from "@components/browsedetail/ComicDetailDesktop";
import { InfoComicDesktop } from "@components/browsedetail/InfoComicDesktop";

export default function BrowseIDPage() {
  const router = useRouter();
  const { browseID } = router.query;

  if (!router.isReady) return null;
  const dataKomikID = dataKomik.find((item) => item.id === Number(browseID));

  return (
    <>
      <Head>
        <title>{dataKomikID?.name}</title>
      </Head>

      <main className="mt-32 px-5 sm:px-20 xl:px-32 mb-20 flex gap-x-7">
        <ComicDetailDesktop
          name={dataKomikID?.name}
          images={dataKomikID?.images}
        />

        <div className="w-full">
          <InfoComicDesktop
            name={dataKomikID?.name}
            description={dataKomikID?.description}
          />
        </div>
      </main>
    </>
  );
}
