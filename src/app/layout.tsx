import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Dilshan S Retoucher | Professional Photo Retouching",
  description: "Professional photo retouching, high-end editing and album design.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
