"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PATH from "../utils/router-path";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace(PATH.home);
  }, []);

  return "Loading...";
}
