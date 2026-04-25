import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiran Shrestha",
  description: "AI/ML, Computer Vision, AR/MR portfolio of Kiran Shrestha.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body> 
        <div className="container">{children}</div>
      </body>
    </html>
  );
}