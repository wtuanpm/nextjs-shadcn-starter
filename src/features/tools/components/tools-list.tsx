"use client";

import { useQuery } from "@tanstack/react-query";
import { getTools } from "@/entities/tool/api";
import { Tool } from "@/entities/tool/types";
import { Skeleton } from "@/shared/ui/skeleton";
import { ToolCard } from "./tool-card";

interface ToolsListProps {
  initialData: Tool[];
  category?: string;
}

export function ToolsList({ initialData, category }: ToolsListProps) {
  const { data: tools, isLoading } = useQuery({
    queryKey: ["tools", category],
    queryFn: () => getTools({ category }),
    initialData: category ? undefined : initialData, // Use initialData only for first load
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-48" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tools?.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  );
}
