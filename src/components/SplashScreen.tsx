"use client";

// Removing the splash screen completely for a faster, modern feel.
// We just return children immediately.
export default function SplashScreen({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
