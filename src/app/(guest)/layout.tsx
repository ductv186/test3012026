import GuestOnlyRoute from "@/guards/GuestOnlyRoute";
import { ReactNode } from "react";

const GuestOnlyLayout = ({ children }: { children: ReactNode }) => {
  return <GuestOnlyRoute>{children}</GuestOnlyRoute>;
};

export default GuestOnlyLayout;
