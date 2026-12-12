import type { PageParams, PaginatedResponse } from "@/domain/types/pagination"

const PAGE_LIMIT = 50

export const fetchAllPages = async <Page extends PaginatedResponse>(
  fetchPage: (params: PageParams) => Promise<Page>,
) => {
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
