import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "CULIVIO â€” Discover the joy of cooking", description: "Discover Indian and global recipes with Velvoria AI." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

