import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/lib/context";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is already logged in
  const userId = await getCurrentUserId();

  // If logged in, redirect to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  // Otherwise, show the auth page (sign-in or sign-up)
  return <>{children}</>;
}
