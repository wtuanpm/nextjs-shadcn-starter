import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { apiClient } from "@/shared/lib/api-client";

export const authConfig = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // TODO: Remove mock data when backend API is ready
        // Mock authentication for development
        const USE_MOCK_AUTH =
          process.env.USE_MOCK_AUTH === "true" || !process.env.BACKEND_API_URL;

        if (USE_MOCK_AUTH) {
          // Mock user data - accept any email/password for development
          // In production, remove this and use the real API
          console.log("🔧 Using mock authentication (development mode)");

          const email = credentials.email as string;
          return {
            id: "mock-user-123",
            email: email,
            name: email.split("@")[0], // Use email prefix as name
            accessToken: "mock-access-token-" + Date.now(),
            refreshToken: "mock-refresh-token-" + Date.now(),
          };
        }

        try {
          // Server-to-server communication with core backend
          const response = await apiClient.post("/auth/login", {
            email: credentials.email,
            password: credentials.password,
          });

          if (response.ok) {
            const data = await response.json();
            // Return user object that will be stored in the session
            return {
              id: data.user.id,
              email: data.user.email,
              name: data.user.name,
              accessToken: data.accessToken, // Backend JWT
              refreshToken: data.refreshToken,
            };
          }

          return null;
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Initial sign in
      if (user) {
        const userWithTokens = user as typeof user & {
          accessToken: string;
          refreshToken: string;
        };
        token.accessToken = userWithTokens.accessToken;
        token.refreshToken = userWithTokens.refreshToken;
        token.userId = user.id;
      }

      // Token refresh logic
      if (trigger === "update" && session) {
        // Handle session updates if needed
        return { ...token, ...session };
      }

      // Check if token is expired and refresh if needed
      const tokenExpiry = token.exp;
      const now = Math.floor(Date.now() / 1000);

      if (tokenExpiry && tokenExpiry < now + 60) {
        // Token expires in less than 60 seconds, refresh it
        try {
          const refreshed = await refreshAccessToken(
            token.refreshToken as string
          );
          if (refreshed) {
            token.accessToken = refreshed.accessToken;
            token.refreshToken = refreshed.refreshToken;
            token.exp = refreshed.exp;
          } else {
            // Refresh failed, invalidate session
            return null;
          }
        } catch {
          return null;
        }
      }

      return token;
    },
    async session({ session, token }) {
      // Attach user data and tokens to session (server-side only)
      if (token && session.user) {
        session.user.id = token.userId as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        // Tokens are NOT exposed to the client
        // They remain server-side only
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt", // Use JWT strategy (no database session required)
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
} satisfies NextAuthConfig;

// Helper function to refresh access token
async function refreshAccessToken(refreshToken: string) {
  // TODO: Remove mock refresh when backend API is ready
  const USE_MOCK_AUTH =
    process.env.USE_MOCK_AUTH === "true" || !process.env.BACKEND_API_URL;

  if (USE_MOCK_AUTH) {
    // Mock token refresh for development
    return {
      accessToken: "mock-access-token-" + Date.now(),
      refreshToken: "mock-refresh-token-" + Date.now(),
      exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
    };
  }

  try {
    const response = await apiClient.post("/auth/refresh", {
      refreshToken,
    });

    if (response.ok) {
      const data = await response.json();
      return {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        exp: Math.floor(Date.now() / 1000) + data.expiresIn,
      };
    }
    return null;
  } catch {
    return null;
  }
}

// Export NextAuth handler and auth functions
export const { handlers, signIn, signOut, auth } = NextAuth(authConfig);
