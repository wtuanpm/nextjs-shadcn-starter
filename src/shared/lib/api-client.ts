const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

if (!BACKEND_API_URL || !BACKEND_API_KEY) {
  console.warn(
    "Backend API configuration missing. Some features may not work."
  );
}

class ApiClient {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = BACKEND_API_URL || "";
    this.apiKey = BACKEND_API_KEY || "";
  }

  private async request(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<Response> {
    if (!this.baseUrl) {
      throw new Error("Backend API URL not configured");
    }

    const url = `${this.baseUrl}${endpoint}`;

    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    };

    // Add API key if available
    if (this.apiKey) {
      headers["X-API-Key"] = this.apiKey;
    }

    // Handle FormData vs JSON
    if (options.body instanceof FormData) {
      // Don't set Content-Type for FormData, browser will set it with boundary
      delete headers["Content-Type"];
    } else if (options.body && typeof options.body === "object") {
      headers["Content-Type"] = "application/json";
    }

    return fetch(url, {
      ...options,
      headers,
    });
  }

  async get(endpoint: string, options?: RequestInit) {
    return this.request(endpoint, { ...options, method: "GET" });
  }

  async post(endpoint: string, body?: unknown, options?: RequestInit) {
    const bodyData =
      body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;

    return this.request(endpoint, {
      ...options,
      method: "POST",
      body: bodyData,
    });
  }

  async put(endpoint: string, body?: unknown, options?: RequestInit) {
    const bodyData =
      body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;

    return this.request(endpoint, {
      ...options,
      method: "PUT",
      body: bodyData,
    });
  }

  async delete(endpoint: string, options?: RequestInit) {
    return this.request(endpoint, { ...options, method: "DELETE" });
  }
}

export const apiClient = new ApiClient();
