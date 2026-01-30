"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PATH from "../utils/router-path";
import { useAppSelector } from "@/providers/redux";

type Props = {
  children: ReactNode;
};

const GuestOnlyRoute = ({ children }: Props) => {
  const { user } = useAppSelector((s) => s.authReducer);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const isSignUpPage = pathname === PATH.signUp;

  useEffect(() => {
    if (user && !isSignUpPage) {
      if (isSignUpPage) {
        return;
      }

      const newSearchParams = new URLSearchParams(searchParams);
      const returnUrl = newSearchParams.get("returnUrl") || PATH.dashboard;

      newSearchParams.delete("returnUrl");
      router.replace(`${returnUrl}?${newSearchParams.toString()}`);
    }
  }, [user, router, pathname, searchParams]);

  if (user && !isSignUpPage) {
    return "Loading...";
  }

  return <>{children}</>;
};

export default GuestOnlyRoute;
