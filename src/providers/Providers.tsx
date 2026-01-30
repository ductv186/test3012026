"use client";

// Type Imports
import { ReactNode } from "react";

// Context Imports
import ReduxProvider from "./redux/ReduxProvider";
import { ReactQueryProvider } from "./ReactQueryProvider";

// Initialize API interceptors
import "../services/interceptors";

// Initialize CSS
import "../app/globals.css";

type Props = {
  children: ReactNode;
};

const Providers = ({ children }: Props) => {
  return (
    <ReduxProvider>
      <ReactQueryProvider>{children}</ReactQueryProvider>
    </ReduxProvider>
  );
};

export default Providers;
