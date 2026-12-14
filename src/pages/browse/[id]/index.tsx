import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";

import { dataKomik } from "@datas/dataKomik";

import { ComicDetailDesktop } from "@components/browsedetail/ComicDetailDesktop";
import { InfoComicDesktop } from "@components/browsedetail/InfoComicDesktop";

export default function BrowseIDPage() {
  const router = useRouter();
  const { browseID } = router.query;

  const dataKomikID = dataKomik.find((item) => item.id === Number(browseID));

  return (
    <>
      <Head>
        <title>{dataKomikID?.name}</title>
      </Head>

      <main className="mt-32 px-5 sm:px-20 xl:px-32 mb-20 flex">
        <ComicDetailDesktop />

        <div>
          <InfoComicDesktop />
        </div>
      </main>
    </>
  );
}
