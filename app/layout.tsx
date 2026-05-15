import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus One Registration",
  description: "School registration and administration dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-slate-100 text-slate-950" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
