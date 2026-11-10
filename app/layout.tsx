import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tome | Intelligence at Your Fingertips",
  description:
    "Turn your ideas into strategies that watch the markets and trade for you.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="light h-full bg-surface-background max-md:bg-surface-primary"
      style={{ colorScheme: "light" }}
    >
      <body className="h-dvh overflow-hidden bg-surface-background font-sans text-text-primary max-md:bg-surface-primary">
        {children}
      </body>
    </html>
  );
}
