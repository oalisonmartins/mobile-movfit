import type {
  PageParams,
  PaginatedResponse,
} from "@/infrastructure/http/types/pagination"

const PAGE_LIMIT = 50

export async function fetchAllPages<Page extends PaginatedResponse>(
  fetchPage: (params: PageParams) => Promise<Page>,
) {
  const pages = [await fetchPage({ limit: PAGE_LIMIT, offset: 0 })]

  while (pages[pages.length - 1].pagination.hasMore) {
    pages.push(
      await fetchPage({
        limit: PAGE_LIMIT,
        offset: pages.length * PAGE_LIMIT,
      }),
    )
  }

  return pages
}
