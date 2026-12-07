import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamza Sohail & Alishba Zahid",
  description:
    "Come celebrate this special moment with us at the Valima Reception of Hamza Sohail & Alishba Zahid.",
  openGraph: {
    title: "Hamza Sohail & Alishba Zahid",
    images: ["/original/assets/welcome-names.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#F9F0E0" }}>
        {children}
      </body>
    </html>
  );
}
