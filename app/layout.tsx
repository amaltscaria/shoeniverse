import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoeniverse - E-commerce Platform | Arun T Scaria",
  description: "A unified platform for users to customize shoes by selecting from various top brands, alongside exclusive handcrafted designs for a personalized experience.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👟</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
