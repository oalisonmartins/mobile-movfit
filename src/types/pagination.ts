export interface PageParams {
  limit: number
  offset: number
}

export interface PaginatedResponse {
  pagination: PageParams & { hasMore: boolean }
}
