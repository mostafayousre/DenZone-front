"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Search, Eye, Pencil, Trash2, X, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";
import useGetAllArticles from "@/services/articles/getAllArticles";
import useGetLatestArticles from "@/services/articles/getLatestArticles";
import useGetArticleTags from "@/services/articles/getArticleTags";
import useDeleteArticle from "@/services/articles/deleteArticle";
import { formatDateToDMY } from "@/utils";

const PAGE_SIZE = 10;

export default function ArticlesPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [debouncedCategory] = useDebounce(categoryFilter, 400);
  const [includeUnpublished, setIncludeUnpublished] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    articles,
    loading,
    totalCount,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    getAllArticles,
  } = useGetAllArticles();
  const { latestArticles, getLatestArticles } = useGetLatestArticles();
  const { tags, getArticleTags } = useGetArticleTags();
  const { deleteArticle, loading: deleting } = useDeleteArticle();

  const fetchList = (pageToFetch: number) => {
    getAllArticles({
      Search: debouncedSearch || undefined,
      Tag: selectedTag !== "all" ? selectedTag : undefined,
      Category: debouncedCategory || undefined,
      IncludeUnpublished: includeUnpublished,
      Page: pageToFetch,
      PageSize: PAGE_SIZE,
    });
  };

  useEffect(() => {
    getLatestArticles(3);
    getArticleTags(undefined, false);
  }, [getLatestArticles, getArticleTags]);

  useEffect(() => {
    setCurrentPage(1);
    fetchList(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, selectedTag, debouncedCategory, includeUnpublished]);

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    fetchList(nextPage);
  };

  const handleDelete = async (id: string, articleTitle?: string | null) => {
    if (!window.confirm(`Delete article "${articleTitle || id}"?`)) return;
    const res = await deleteArticle(id);
    if (res.success) {
      toast.success("Article deleted successfully");
      fetchList(currentPage);
      getLatestArticles(3);
    } else {
      toast.error(res.error || "Failed to delete article");
    }
  };

  return (
    <div className="space-y-6">
      {/* Latest Articles Strip */}
      {latestArticles.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-primary" />
              Latest Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/dashboard/articles/${item.id}`}
                  className="p-3 rounded-lg border border-default-200 hover:border-primary transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="font-medium text-sm line-clamp-1">{item.title || "Untitled"}</div>
                    {item.excerpt && (
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.excerpt}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{item.categoryName || "General"}</span>
                    <span>{item.viewCount} views</span>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Articles Table Card */}
      <Card>
        <div className="p-5 border-b border-default-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative w-full sm:w-64">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ps-9 pe-8"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <Input
              placeholder="Filter by category..."
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full sm:w-44"
            />

            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Filter by tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                {tags.map((tag, idx) => {
                  const tagName = typeof tag === "string" ? tag : tag.name || tag.slug || "";
                  if (!tagName) return null;
                  return (
                    <SelectItem key={tag.id || tagName || idx} value={tagName}>
                      {tagName}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Switch
                id="include-unpublished"
                checked={includeUnpublished}
                onCheckedChange={setIncludeUnpublished}
              />
              <Label htmlFor="include-unpublished" className="text-xs cursor-pointer">
                Include Drafts
              </Label>
            </div>
          </div>

          <Link href="/dashboard/add-article">
            <Button className="gap-2 w-full sm:w-auto">
              <Plus className="w-4 h-4" />
              Add Article
            </Button>
          </Link>
        </div>

        <CardContent className="pt-5">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="border border-default-200 rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-default-200">
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Published At</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {articles.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                        No articles found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    articles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell className="font-medium max-w-[260px]">
                          <div className="flex items-center gap-3">
                            {article.coverImageUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={article.coverImageUrl}
                                alt={article.coverImageAlt || article.title || ""}
                                className="w-10 h-10 rounded object-cover flex-shrink-0 border"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="truncate font-semibold">{article.title || "Untitled"}</div>
                              {article.slug && (
                                <div className="text-xs text-muted-foreground truncate">/{article.slug}</div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{article.categoryName || "-"}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1 max-w-[180px]">
                            {(article.tags || []).slice(0, 3).map((t, idx) => {
                              const label = typeof t === "string" ? t : t.name || "";
                              return label ? (
                                <Badge key={idx} color="secondary" className="text-[10px]">
                                  {label}
                                </Badge>
                              ) : null;
                            })}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge color={article.isPublished ? "success" : "warning"}>
                            {article.isPublished ? "Published" : "Draft"}
                          </Badge>
                        </TableCell>
                        <TableCell>{article.viewCount ?? 0}</TableCell>
                        <TableCell>
                          {article.publishedAt ? formatDateToDMY(article.publishedAt) : "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-center gap-1.5">
                            <Link
                              href={`/dashboard/articles/${article.id}`}
                              className="p-1.5 rounded-full bg-warning/20 text-warning hover:bg-warning hover:text-warning-foreground transition-colors"
                              title="View Article"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href={`/dashboard/edit-article/${article.id}`}
                              className="p-1.5 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                              title="Edit Article"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              disabled={deleting}
                              onClick={() => handleDelete(article.id, article.title)}
                              className="p-1.5 rounded-full bg-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors cursor-pointer"
                              title="Delete Article"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
            <span>
              Total: {totalCount} | Page {currentPage} of {Math.max(1, totalPages)}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={!hasPreviousPage && currentPage <= 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!hasNextPage && currentPage >= totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
