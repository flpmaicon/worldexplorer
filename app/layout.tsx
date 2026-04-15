import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorldExplorer",
  description: "Portal de consulta de países do mundo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gray-950 text-white font-sans">
        {children}
      </body>
    </html>
  );
}
