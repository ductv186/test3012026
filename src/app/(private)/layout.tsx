import AuthGuard from "@/guards/AuthGuard";
import { ReactNode } from "react";

const PrivateLayout = ({ children }: { children: ReactNode }) => {
  return <AuthGuard>{children}</AuthGuard>;
};

export default PrivateLayout;
