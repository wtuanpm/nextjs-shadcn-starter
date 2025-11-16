import { apiClient } from "@/shared/lib/api-client";
import { Category } from "./types";

// Mock data for development
const MOCK_CATEGORIES: Category[] = [
  {
    id: "image",
    name: "Ảnh vui",
    slug: "image",
    description: "AI-powered image processing and transformation tools",
  },
  {
    id: "learning",
    name: "Tiếng Anh vui",
    slug: "learning",
    description: "English learning tools and resources",
  },
];

export async function getCategories(): Promise<Category[]> {
  // TODO: Remove mock data when backend API is ready
  const USE_MOCK_DATA =
    process.env.USE_MOCK_AUTH === "true" || !process.env.BACKEND_API_URL;

  if (USE_MOCK_DATA) {
    console.log("🔧 Using mock categories data (development mode)");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    return MOCK_CATEGORIES;
  }

  try {
    const response = await apiClient.get("/categories");

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    // Return empty array on error for graceful degradation
    return [];
  }
}
