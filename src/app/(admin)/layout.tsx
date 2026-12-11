import type { Metadata } from "next";
import KeystaticApp from "./keystatic/KeystaticApp";

// Окремий кореневий layout адмінки: без шапки, футера й стилів сайту.
export const metadata: Metadata = {
  title: "Keystatic",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
