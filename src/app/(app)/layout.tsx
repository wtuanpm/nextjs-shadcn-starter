import { redirect } from "next/navigation";
import { auth } from "@/auth";

import { SidebarInset, SidebarProvider } from "@/shared/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import { TopNav } from "@/components/top-nav";
import { Search } from "@/components/search";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Main } from "@/components/main";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Server-side session validation
  const session = await auth();

  if (!session || !session.user) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header>
          <TopNav links={topNav} />
          <div className="ms-auto flex items-center space-x-4">
            <Search />
            <ProfileDropdown />
          </div>
        </Header>
        <Main>{children}</Main>
      </SidebarInset>
    </SidebarProvider>
  );
}

const topNav = [
  {
    title: "Overview",
    href: "dashboard/overview",
    isActive: true,
    disabled: false,
  },
  {
    title: "Customers",
    href: "dashboard/customers",
    isActive: false,
    disabled: true,
  },
  {
    title: "Products",
    href: "dashboard/products",
    isActive: false,
    disabled: true,
  },
  {
    title: "Settings",
    href: "dashboard/settings",
    isActive: false,
    disabled: true,
  },
];
