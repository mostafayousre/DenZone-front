"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "@/i18n/routing";
import useGetArticleById from "@/services/articles/getArticleById";
import useUpdateArticle from "@/services/articles/updateArticle";
import { ArticleMutationPayload } from "@/types/article";
import ArticleForm from "../../articles/components/ArticleForm";

export default function EditArticlePage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const { article, loading: fetching, error, getArticleById } = useGetArticleById();
  const { updateArticle, loading: updating } = useUpdateArticle();

  useEffect(() => {
    if (id) {
      getArticleById(id, false);
    }
  }, [id, getArticleById]);

  const handleSubmit = async (payload: ArticleMutationPayload) => {
    const res = await updateArticle(id, payload);
    if (res.success) {
      toast.success("Article updated successfully");
      router.push("/dashboard/articles");
    } else {
      toast.error(res.error || "Failed to update article");
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="text-center py-12 text-destructive">
        {error || "Article not found"}
      </div>
    );
  }

  return <ArticleForm initialData={article} onSubmit={handleSubmit} loading={updating} title="Edit Article" />;
}
