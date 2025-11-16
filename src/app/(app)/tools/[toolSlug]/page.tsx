import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getToolBySlug } from "@/entities/tool/api";

interface ToolPageProps {
  params: Promise<{ toolSlug: string }>;
}

export default async function ToolPage({ params }: ToolPageProps) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const { toolSlug } = await params;
  const tool = await getToolBySlug(toolSlug);

  if (!tool) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">{tool.name}</h1>
      <p className="text-muted-foreground mb-8">{tool.description}</p>
      <div className="mt-8">
        <p className="text-sm text-muted-foreground">
          Tool implementation coming soon...
        </p>
      </div>
    </div>
  );
}

