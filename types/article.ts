export interface TagDto {
  id?: string;
  name?: string;
  slug?: string;
  articleCount?: number;
  articlesCount?: number;
}

export interface ArticleListItemDto {
  id: string;
  title?: string | null;
  slug?: string | null;
  excerpt?: string | null;
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
  categoryName?: string | null;
  focusKeyword?: string | null;
  isPublished: boolean;
  publishedAt?: string;
  viewCount: number;
  tags?: (TagDto | string)[] | null;
}

export interface ArticleDetailDto extends ArticleListItemDto {
  content?: string | null;
  relatedKeywords?: string[] | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
  canonicalUrl?: string | null;
  createdAt?: string;
  updatedAt?: string | null;
  latestArticles?: ArticleListItemDto[] | null;
  relatedArticles?: ArticleListItemDto[] | null;
}

export interface PagedArticlesDto {
  items?: ArticleListItemDto[] | null;
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetArticlesParams {
  Search?: string;
  Tag?: string;
  Category?: string;
  IncludeUnpublished?: boolean;
  Page?: number;
  PageSize?: number;
}

export interface ArticleMutationPayload {
  Title: string;
  Content: string;
  Slug?: string;
  Excerpt?: string;
  CoverImageFile?: File | null;
  CoverImageUrl?: string;
  CoverImageAlt?: string;
  RemoveCoverImage?: boolean;
  CategoryName?: string;
  FocusKeyword?: string;
  RelatedKeywords?: string;
  MetaTitle?: string;
  MetaDescription?: string;
  MetaKeywords?: string;
  CanonicalUrl?: string;
  IsPublished?: boolean;
  PublishedAt?: string;
  Tags?: string[];
}
