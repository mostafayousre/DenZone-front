"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Loader2, Pencil, Eye } from "lucide-react";
import { Link, useRouter } from "@/i18n/routing";
import useGetArticleById from "@/services/articles/getArticleById";
import { formatDateToDMY } from "@/utils";

export default function ArticleDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { article, loading, error, getArticleById } = useGetArticleById();

  useEffect(() => {
    if (id) {
      getArticleById(id, false);
    }
  }, [id, getArticleById]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="space-y-4 text-center py-12">
        <p className="text-destructive">{error || "Article not found"}</p>
        <Button variant="outline" onClick={() => router.push("/dashboard/articles")}>
          Back to Articles
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/dashboard/articles")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{article.title || "Untitled Article"}</h1>
            {article.slug && <p className="text-xs text-muted-foreground">/{article.slug}</p>}
          </div>
        </div>
        <Link href={`/dashboard/edit-article/${article.id}`}>
          <Button className="gap-2">
            <Pencil className="w-4 h-4" />
            Edit
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Badge color={article.isPublished ? "success" : "warning"}>
              {article.isPublished ? "Published" : "Draft"}
            </Badge>
            {article.categoryName && <Badge color="secondary">{article.categoryName}</Badge>}
            <span className="flex items-center gap-1 text-muted-foreground">
              <Eye className="w-4 h-4" />
              {article.viewCount} views
            </span>
            {article.publishedAt && (
              <span className="text-muted-foreground">
                Published: {formatDateToDMY(article.publishedAt)}
              </span>
            )}
          </div>

          {article.coverImageUrl && (
            <div className="w-full max-h-80 rounded-lg overflow-hidden border border-default-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImageUrl}
                alt={article.coverImageAlt || article.title || ""}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {article.excerpt && (
            <div className="p-4 rounded-lg bg-default-50 border border-default-200 text-sm italic text-muted-foreground">
              {article.excerpt}
            </div>
          )}

          <div className="prose max-w-none whitespace-pre-wrap text-sm leading-relaxed">
            {article.content}
          </div>

          {(article.tags || []).length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {article.tags?.map((tag, idx) => {
                const label = typeof tag === "string" ? tag : tag.name || "";
                return label ? (
                  <Badge key={idx} color="secondary">
                    #{label}
                  </Badge>
                ) : null;
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {(article.metaTitle || article.metaDescription || article.focusKeyword || article.canonicalUrl) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">SEO Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {article.focusKeyword && (
              <div>
                <span className="font-medium">Focus Keyword:</span> {article.focusKeyword}
              </div>
            )}
            {article.metaTitle && (
              <div>
                <span className="font-medium">Meta Title:</span> {article.metaTitle}
              </div>
            )}
            {article.metaDescription && (
              <div>
                <span className="font-medium">Meta Description:</span> {article.metaDescription}
              </div>
            )}
            {article.canonicalUrl && (
              <div>
                <span className="font-medium">Canonical URL:</span> {article.canonicalUrl}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
