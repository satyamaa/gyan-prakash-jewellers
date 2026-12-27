import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Gyan Prakash & Sons Jewellers | A Legacy of Trust",
  description: "Discover timeless gold, diamond, bridal and silver jewellery at Gyan Prakash & Sons Jewellers, Bela Pratapgarh, Uttar Pradesh.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}