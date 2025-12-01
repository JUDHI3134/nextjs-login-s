import type { Metadata } from "next";
import { Outfit } from "next/font/google";
// @ts-ignore - allow side-effect CSS import without type declarations
import "./globals.css";
import ClientProvider from "@/ClientProvider";
import UserContext from "@/context/UserContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400","500","600"]
});


export const metadata: Metadata = {
  title: "Login system",
  description: "Login system using Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased`}
      >
        <ClientProvider>
          <UserContext>
        {children}
          </UserContext>
        </ClientProvider>

      </body>
    </html>
  );
}
