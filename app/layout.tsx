import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PawsPerfect — Mobile Pet Grooming",
  description: "Salon-Quality Grooming at Your Doorstep. Book a mobile pet grooming visit today!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
