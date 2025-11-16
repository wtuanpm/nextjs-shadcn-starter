"use client";

import { redirect } from "next/navigation";
import { ConfirmDialog } from "./confirm-dialog";
import { usePathname } from "next/navigation";

interface SignOutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  //   const { auth } = useAuthStore();
  const currentPath = usePathname();
  const handleSignOut = () => {
    // auth.reset();
    redirect(`/login?redirect=${currentPath}`);
  };
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Sign out"
      desc="Are you sure you want to sign out? You will need to sign in again to access your account."
      confirmText="Sign out"
      destructive
      handleConfirm={handleSignOut}
      className="sm:max-w-sm"
    />
  );
}
