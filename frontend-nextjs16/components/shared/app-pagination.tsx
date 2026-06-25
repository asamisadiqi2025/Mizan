"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface AppPaginationProps {
  total: number;
  limit?: number;
}

export default function AppPagination({
  total,
  limit = 10,
}: AppPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSkip = Number(searchParams.get("skip") ?? 0);

  const currentPage = Math.floor(currentSkip / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  function goToPage(page: number) {
    const skip = (page - 1) * limit;

    const params = new URLSearchParams(searchParams.toString());
    params.set("skip", String(skip));
    params.set("limit", String(limit));

    // 👇 اینجا مهم‌ترین قسمت real-time sync
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <Pagination>
      <PaginationContent>

        <PaginationItem>
          <PaginationPrevious
            onClick={() => goToPage(Math.max(currentPage - 1, 1))}
          />
        </PaginationItem>

        {Array.from({ length: totalPages }).map((_, i) => {
          const page = i + 1;

          return (
            <PaginationItem key={page}>
              <PaginationLink
                isActive={page === currentPage}
                onClick={() => goToPage(page)}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            onClick={() =>
              goToPage(Math.min(currentPage + 1, totalPages))
            }
          />
        </PaginationItem>

      </PaginationContent>
    </Pagination>
  );
}