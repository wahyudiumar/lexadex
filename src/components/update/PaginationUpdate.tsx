import { useRouter } from "next/router";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@components/shadcn/Pagination";

import { useResize } from "@hooks/useResize";

import { ChevronsLeftIcon, ChevronsRightIcon } from "lucide-react";

interface PaginationUpdateProps {
  currentPage: number;
  totalPages: number;
  maxVisible?: number;
}

// Fungsi untuk menentukan nomor halaman yang ditampilkan
function getPaginationRange(
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5,
) {
  const half = Math.floor(maxVisible / 2);

  let start = Math.max(1, currentPage - half);
  let end = start + maxVisible - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - maxVisible + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function PaginationUpdate({
  currentPage,
  totalPages,
  maxVisible = 5,
}: PaginationUpdateProps) {
  const router = useRouter();
  const resize = useResize();

  // Navigasi halaman
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    router.push(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          page,
        },
      },
      undefined,
      { shallow: true },
    );
  };

  // Nomor halaman yang akan ditampilkan
  const pages = getPaginationRange(currentPage, totalPages, maxVisible);

  return (
    <Pagination>
      <PaginationContent className="gap-2">
        {/* Previous Last Button */}
        {resize === null
          ? null
          : resize > 640 && (
              <PaginationItem>
                <PaginationLink
                  href="#"
                  aria-label="Previous Start page"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(1);
                  }}
                  className={` h-10 rounded-xl min-w-10 duration-0 ${
                    currentPage !== 1
                      ? "bg-neutral-200 dark:bg-neutral-700 cursor-pointer visible"
                      : "bg-neutral-400 dark:bg-neutral-800 cursor-not-allowed [&>svg]:text-neutral-600 invisible"
                  }`}
                >
                  <ChevronsLeftIcon className="h-5 w-5" />
                </PaginationLink>
              </PaginationItem>
            )}

        {/* Previous */}
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage - 1);
            }}
            className={`[&>span]:hidden h-10 rounded-xl min-w-10
            ${
              currentPage !== 1
                ? "bg-neutral-200 dark:bg-neutral-700 cursor-pointer"
                : "bg-neutral-400 dark:bg-neutral-800 cursor-not-allowed [&>svg]:text-neutral-600"
            }`}
          ></PaginationPrevious>
        </PaginationItem>

        {/* Page Numbers */}
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(page);
              }}
              className={`h-10 min-w-10 rounded-xl ${
                currentPage === page
                  ? "bg-yellow-400 text-neutral-900 dark:hover:text-neutral-900 hover:bg-yellow-500 border-transparent"
                  : "bg-neutral-200 dark:bg-neutral-700"
              }`}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Next */}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage + 1);
            }}
            className={`[&>span]:hidden h-10 rounded-xl min-w-10
            ${
              currentPage !== totalPages
                ? "bg-neutral-200 dark:bg-neutral-700 cursor-pointer"
                : "bg-neutral-400 dark:bg-neutral-800 cursor-not-allowed dark:[&>svg]:text-neutral-600"
            }
           `}
          />
        </PaginationItem>
        {/* Last Button */}
        {resize === null
          ? null
          : resize > 640 && (
              <PaginationItem>
                <PaginationLink
                  href="#"
                  aria-label="Last page"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(totalPages);
                  }}
                  className={` h-10 rounded-xl min-w-10 duration-0 ${
                    currentPage !== totalPages
                      ? "bg-neutral-200 dark:bg-neutral-700 cursor-pointer visible"
                      : "bg-neutral-400 dark:bg-neutral-800 cursor-not-allowed [&>svg]:text-neutral-600 invisible"
                  }`}
                >
                  <ChevronsRightIcon className="h-5 w-5" />
                </PaginationLink>
              </PaginationItem>
            )}
      </PaginationContent>
    </Pagination>
  );
}
