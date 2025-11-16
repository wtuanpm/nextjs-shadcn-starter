import { apiClient } from "@/shared/lib/api-client";
import { Tool } from "./types";

// Mock data for development
const MOCK_TOOLS: Tool[] = [
  {
    id: "1",
    name: "AI Image Trend",
    slug: "ai-image-trend",
    description:
      "Transform your images with AI-powered style trends. Upload an image and apply various artistic styles.",
    categoryId: "image",
    icon: "🎨",
    featured: true,
  },
  {
    id: "2",
    name: "Flashcard Creator",
    slug: "flashcard-creator",
    description:
      "Create AI-powered flashcards for efficient learning. Generate flashcards from any text or topic.",
    categoryId: "learning",
    icon: "📚",
    featured: true,
  },
  {
    id: "3",
    name: "AI Chat Helper",
    slug: "ai-chat-helper",
    description:
      "Get instant help with your English learning through AI-powered chat assistance.",
    categoryId: "learning",
    icon: "💬",
    featured: false,
  },
  {
    id: "4",
    name: "Grammar Checker",
    slug: "grammar-checker",
    description:
      "Check and improve your English grammar with AI-powered suggestions and corrections.",
    categoryId: "learning",
    icon: "✍️",
    featured: false,
  },
  {
    id: "5",
    name: "Vocabulary Builder",
    slug: "vocabulary-builder",
    description:
      "Expand your vocabulary with personalized word lists and practice exercises.",
    categoryId: "learning",
    icon: "📖",
    featured: false,
  },
  {
    id: "6",
    name: "Image Enhancer",
    slug: "image-enhancer",
    description:
      "Enhance image quality and resolution using advanced AI algorithms.",
    categoryId: "image",
    icon: "✨",
    featured: false,
  },
];

export async function getTools(filters?: {
  category?: string;
  featured?: boolean;
}): Promise<Tool[]> {
  // TODO: Remove mock data when backend API is ready
  const USE_MOCK_DATA =
    process.env.USE_MOCK_AUTH === "true" || !process.env.BACKEND_API_URL;

  if (USE_MOCK_DATA) {
    console.log("🔧 Using mock tools data (development mode)");

    let filteredTools = [...MOCK_TOOLS];

    // Apply category filter
    if (filters?.category) {
      filteredTools = filteredTools.filter(
        (tool) => tool.categoryId === filters.category
      );
    }

    // Apply featured filter
    if (filters?.featured) {
      filteredTools = filteredTools.filter((tool) => tool.featured === true);
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return filteredTools;
  }

  try {
    const params = new URLSearchParams();
    if (filters?.category) {
      params.set("category", filters.category);
    }
    if (filters?.featured) {
      params.set("featured", "true");
    }

    const response = await apiClient.get(`/tools?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch tools: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching tools:", error);
    // Return empty array on error for graceful degradation
    return [];
  }
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  // TODO: Remove mock data when backend API is ready
  const USE_MOCK_DATA =
    process.env.USE_MOCK_AUTH === "true" || !process.env.BACKEND_API_URL;

  if (USE_MOCK_DATA) {
    console.log("🔧 Using mock tool data (development mode)");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const tool = MOCK_TOOLS.find((t) => t.slug === slug);
    return tool || null;
  }

  try {
    const response = await apiClient.get(`/tools/${slug}`);

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch tool: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching tool:", error);
    return null;
  }
}
