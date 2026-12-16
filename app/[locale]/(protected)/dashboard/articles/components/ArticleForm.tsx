"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Loader2, Upload, X, Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "@/i18n/routing";
import { ArticleDetailDto, ArticleMutationPayload } from "@/types/article";

interface ArticleFormProps {
  initialData?: ArticleDetailDto | null;
  onSubmit: (payload: ArticleMutationPayload) => Promise<void>;
  loading: boolean;
  title: string;
}

const formatDatetimeLocal = (iso?: string | null): string => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export default function ArticleForm({ initialData, onSubmit, loading, title }: ArticleFormProps) {
  const router = useRouter();

  const initialTags = (initialData?.tags || [])
    .map((t) => (typeof t === "string" ? t : t.name || ""))
    .filter(Boolean)
    .join(", ");

  const [articleTitle, setArticleTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [categoryName, setCategoryName] = useState(initialData?.categoryName || "");
  const [tagsInput, setTagsInput] = useState(initialTags);

  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState(initialData?.coverImageUrl || "");
  const [coverImageAlt, setCoverImageAlt] = useState(initialData?.coverImageAlt || "");
  const [removeCoverImage, setRemoveCoverImage] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialData?.coverImageUrl || null);

  const [isPublished, setIsPublished] = useState<boolean>(initialData?.isPublished ?? true);
  const [publishedAt, setPublishedAt] = useState<string>(formatDatetimeLocal(initialData?.publishedAt));

  const [focusKeyword, setFocusKeyword] = useState(initialData?.focusKeyword || "");
  const [relatedKeywords, setRelatedKeywords] = useState(
    Array.isArray(initialData?.relatedKeywords) ? initialData.relatedKeywords.join(", ") : ""
  );
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(initialData?.metaDescription || "");
  const [metaKeywords, setMetaKeywords] = useState(initialData?.metaKeywords || "");
  const [canonicalUrl, setCanonicalUrl] = useState(initialData?.canonicalUrl || "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverImageFile(file);
    setRemoveCoverImage(false);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setCoverImageFile(null);
    setCoverImageUrl("");
    setPreviewUrl(null);
    if (initialData?.coverImageUrl) {
      setRemoveCoverImage(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleTitle.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ArticleMutationPayload = {
      Title: articleTitle.trim(),
      Content: content,
      Slug: slug.trim() || undefined,
      Excerpt: excerpt.trim() || undefined,
      CoverImageFile: coverImageFile,
      CoverImageUrl: !coverImageFile && coverImageUrl.trim() ? coverImageUrl.trim() : undefined,
      CoverImageAlt: coverImageAlt.trim() || undefined,
      RemoveCoverImage: initialData ? removeCoverImage : undefined,
      CategoryName: categoryName.trim() || undefined,
      FocusKeyword: focusKeyword.trim() || undefined,
      RelatedKeywords: relatedKeywords.trim() || undefined,
      MetaTitle: metaTitle.trim() || undefined,
      MetaDescription: metaDescription.trim() || undefined,
      MetaKeywords: metaKeywords.trim() || undefined,
      CanonicalUrl: canonicalUrl.trim() || undefined,
      IsPublished: isPublished,
      PublishedAt: publishedAt ? new Date(publishedAt).toISOString() : undefined,
      Tags: parsedTags,
    };

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => router.push("/dashboard/articles")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        <Button type="submit" disabled={loading} className="gap-2 min-w-[130px]">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {loading ? "Saving..." : "Save Article"}
        </Button>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Article Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="article-title">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="article-title"
                maxLength={300}
                placeholder="Enter article title"
                value={articleTitle}
                onChange={(e) => setArticleTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="article-slug">Slug</Label>
              <Input
                id="article-slug"
                maxLength={350}
                placeholder="auto-generated-if-empty"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="article-category">Category Name</Label>
              <Input
                id="article-category"
                maxLength={150}
                placeholder="e.g. Dental Care"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="article-tags">Tags (comma-separated)</Label>
              <Input
                id="article-tags"
                placeholder="e.g. dentistry, implants, hygiene"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="article-excerpt">Excerpt</Label>
            <Textarea
              id="article-excerpt"
              maxLength={1000}
              rows={2}
              placeholder="Short summary of the article..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="article-content">
              Content <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="article-content"
              rows={10}
              placeholder="Write article content (HTML or plain text)..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 items-center">
            <div className="flex items-center gap-3">
              <Switch
                id="article-published"
                checked={isPublished}
                onCheckedChange={setIsPublished}
              />
              <Label htmlFor="article-published" className="cursor-pointer">
                Published
              </Label>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="article-published-at">Published At</Label>
              <Input
                id="article-published-at"
                type="datetime-local"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cover Image */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Cover Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <Input
              id="article-cover-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById("article-cover-upload")?.click()}
              className="gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload Cover Image
            </Button>

            {previewUrl && (
              <Button type="button" variant="outline" size="sm" onClick={handleRemoveImage} className="gap-1 text-destructive">
                <X className="w-4 h-4" />
                Remove Image
              </Button>
            )}
          </div>

          {previewUrl && (
            <div className="relative w-full max-w-md h-48 rounded-lg overflow-hidden border border-default-200 bg-default-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt={coverImageAlt || "Cover preview"} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="article-cover-url">Cover Image URL (optional)</Label>
              <Input
                id="article-cover-url"
                maxLength={1000}
                placeholder="https://..."
                value={coverImageUrl}
                onChange={(e) => {
                  setCoverImageUrl(e.target.value);
                  if (!coverImageFile) setPreviewUrl(e.target.value || null);
                  setRemoveCoverImage(false);
                }}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="article-cover-alt">Cover Image Alt Text</Label>
              <Input
                id="article-cover-alt"
                maxLength={300}
                placeholder="Describe the cover image"
                value={coverImageAlt}
                onChange={(e) => setCoverImageAlt(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SEO */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">SEO Metadata</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="article-focus-keyword">Focus Keyword</Label>
            <Input
              id="article-focus-keyword"
              maxLength={200}
              value={focusKeyword}
              onChange={(e) => setFocusKeyword(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="article-related-keywords">Related Keywords</Label>
            <Input
              id="article-related-keywords"
              maxLength={1000}
              value={relatedKeywords}
              onChange={(e) => setRelatedKeywords(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="article-meta-title">Meta Title</Label>
            <Input
              id="article-meta-title"
              maxLength={300}
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="article-meta-keywords">Meta Keywords</Label>
            <Input
              id="article-meta-keywords"
              maxLength={1000}
              value={metaKeywords}
              onChange={(e) => setMetaKeywords(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="article-meta-description">Meta Description</Label>
            <Textarea
              id="article-meta-description"
              maxLength={500}
              rows={2}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="article-canonical-url">Canonical URL</Label>
            <Input
              id="article-canonical-url"
              maxLength={1000}
              placeholder="https://..."
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
