"use client";
import { RoleProvider } from "./role/RoleContext";
import { ThemeProvider } from "./theme/ThemeContext";
import { ToastProvider } from "./ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <RoleProvider>
        <ToastProvider>{children}</ToastProvider>
      </RoleProvider>
    </ThemeProvider>
  );
}
