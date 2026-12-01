import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relay — Your AI-powered calling workforce",
  description:
    "Automate customer conversations with realistic AI voice agents that understand context and work around the clock. Meet your new AI-powered calling workforce.",
  applicationName: "Relay",
  openGraph: {
    title: "Relay — Your AI-powered calling workforce",
    description:
      "A thoughtful calling workforce that moves your business forward.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
