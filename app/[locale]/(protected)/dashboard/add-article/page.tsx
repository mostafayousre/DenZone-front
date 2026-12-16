"use client";

import { toast } from "sonner";
import { useRouter } from "@/i18n/routing";
import useCreateArticle from "@/services/articles/createArticle";
import { ArticleMutationPayload } from "@/types/article";
import ArticleForm from "../articles/components/ArticleForm";

export default function AddArticlePage() {
  const router = useRouter();
  const { createArticle, loading } = useCreateArticle();

  const handleSubmit = async (payload: ArticleMutationPayload) => {
    const res = await createArticle(payload);
    if (res.success) {
      toast.success("Article created successfully");
      router.push("/dashboard/articles");
    } else {
      toast.error(res.error || "Failed to create article");
    }
  };

  return <ArticleForm onSubmit={handleSubmit} loading={loading} title="Add New Article" />;
}
