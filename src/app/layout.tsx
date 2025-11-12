import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ícaro Borges - Portfolio",
  description: "Portfolio of Ícaro Borges, a software engineer with a passion for creating great products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
