"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { AppNav } from "@/components/ui/AppNav";
import { usePathname } from "next/navigation";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideNav = pathname === "/" || pathname.startsWith("/onboarding") ||
    pathname.includes("/studio") || pathname.includes("/preview") ||
    pathname.startsWith("/showroom") || pathname.startsWith("/bot-simulator");

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {!hideNav && <AppNav />}
      <div className={!hideNav ? "pb-24 xl:pb-0" : ""}>{children}</div>
      <Toaster position="bottom-right" richColors />
    </ThemeProvider>
  );
}
