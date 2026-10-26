import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { NotificationsProvider } from "@/lib/notifications-store";

export const metadata: Metadata = {
  title: "Romu - Content Studio",
  description: "Romu Content Studio Dashboard for Meditation & Breathing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="stylesheet" href="/fonts/jost.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast:
                "!bg-card !text-foreground !border !border-card-border !rounded-xl !shadow-md",
              title: "!text-foreground !font-medium",
              description: "!text-muted-foreground",
              success: "!border-status-complete/40",
              error: "!border-status-failed/40",
              actionButton: "!bg-primary !text-primary-foreground",
              cancelButton:
                "!bg-cancel !text-cancel-foreground !border !border-cancel-border",
            },
          }}
        />
        <NotificationsProvider>{children}</NotificationsProvider>
      </body>
    </html>
  );
}
