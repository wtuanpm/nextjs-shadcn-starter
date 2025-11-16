import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getCategories } from "@/entities/category/api";
import { getTools } from "@/entities/tool/api";
import { ToolsList } from "@/features/tools/components/tools-list";

interface ToolsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const { category } = await searchParams;

  // Server-side data fetching
  const [categories, initialTools] = await Promise.all([
    getCategories(),
    getTools({ category }),
  ]);

  return (
    <div className="mx-auto">
      <h1 className="text-3xl font-bold mb-6">AI Tools</h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Suspense fallback={<div>Loading tools...</div>}>
            <ToolsList initialData={initialTools} category={category} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
