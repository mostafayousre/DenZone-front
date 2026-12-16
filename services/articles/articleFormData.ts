import { ArticleMutationPayload } from "@/types/article";

/**
 * Serializes an ArticleMutationPayload into FormData for multipart/form-data requests.
 */
export function buildArticleFormData(payload: ArticleMutationPayload): FormData {
  const formData = new FormData();

  formData.append("Title", payload.Title);
  formData.append("Content", payload.Content);

  if (payload.Slug !== undefined && payload.Slug !== "") formData.append("Slug", payload.Slug);
  if (payload.Excerpt !== undefined && payload.Excerpt !== "") formData.append("Excerpt", payload.Excerpt);
  if (payload.CoverImageFile) formData.append("CoverImageFile", payload.CoverImageFile);
  if (payload.CoverImageUrl !== undefined && payload.CoverImageUrl !== "") formData.append("CoverImageUrl", payload.CoverImageUrl);
  if (payload.CoverImageAlt !== undefined && payload.CoverImageAlt !== "") formData.append("CoverImageAlt", payload.CoverImageAlt);
  if (payload.RemoveCoverImage !== undefined) formData.append("RemoveCoverImage", String(payload.RemoveCoverImage));
  if (payload.CategoryName !== undefined && payload.CategoryName !== "") formData.append("CategoryName", payload.CategoryName);
  if (payload.FocusKeyword !== undefined && payload.FocusKeyword !== "") formData.append("FocusKeyword", payload.FocusKeyword);
  if (payload.RelatedKeywords !== undefined && payload.RelatedKeywords !== "") formData.append("RelatedKeywords", payload.RelatedKeywords);
  if (payload.MetaTitle !== undefined && payload.MetaTitle !== "") formData.append("MetaTitle", payload.MetaTitle);
  if (payload.MetaDescription !== undefined && payload.MetaDescription !== "") formData.append("MetaDescription", payload.MetaDescription);
  if (payload.MetaKeywords !== undefined && payload.MetaKeywords !== "") formData.append("MetaKeywords", payload.MetaKeywords);
  if (payload.CanonicalUrl !== undefined && payload.CanonicalUrl !== "") formData.append("CanonicalUrl", payload.CanonicalUrl);
  if (payload.IsPublished !== undefined) formData.append("IsPublished", String(payload.IsPublished));
  if (payload.PublishedAt !== undefined && payload.PublishedAt !== "") formData.append("PublishedAt", payload.PublishedAt);

  if (payload.Tags && payload.Tags.length > 0) {
    payload.Tags.forEach((tag) => {
      const trimmed = tag.trim();
      if (trimmed) formData.append("Tags", trimmed);
    });
  }

  return formData;
}

export function extractApiError(err: any, fallback: string): string {
  const apiErrors = err?.response?.data?.errors;
  if (apiErrors && typeof apiErrors === "object") {
    const firstKey = Object.keys(apiErrors)[0];
    const firstMsg = apiErrors[firstKey]?.[0];
    if (firstMsg) return `${firstKey}: ${firstMsg}`;
  }
  return err?.response?.data?.message || err?.message || fallback;
}
