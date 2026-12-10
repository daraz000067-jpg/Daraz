import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Darazdd — Smart Shopping, Better Deals",
  description: "বাংলাদেশের নির্ভরযোগ্য অনলাইন শপিং ও রিসেলিং মার্কেটপ্লেস।"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}</body></html>;
}