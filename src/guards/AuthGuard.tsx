"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { useAppSelector } from "@/providers/redux";
import PATH from "@/utils/router-path";

type Props = {
  children: ReactNode;
};

const AuthGuard = ({ children }: Props) => {
  const { user } = useAppSelector((s) => s.authReducer);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ===== Redirect unauthenticated users =====
  useEffect(() => {
    if (!user) {
      const params = new URLSearchParams(searchParams);
      if (pathname !== "/") {
        params.set("returnUrl", pathname);
      }
      router.replace(`${PATH.signIn}?${params.toString()}`);
    }
  }, [user, pathname, router, searchParams]);

  // ===== Redirect logged-in users =====
  useEffect(() => {
    if (user) {
      router.replace(PATH.dashboard);
    }
  }, [user, router]);

  // Loading state
  if (!user) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center">
        <span className="animate-pulse text-gray-500">Loading...</span>
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
