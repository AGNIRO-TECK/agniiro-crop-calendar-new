import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Sprout, Plus } from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AGNIRO Crop Calendar",
  description: "Interactive crop calendar and AI planting advisor for Uganda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            <header className="border-b">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sprout className="h-8 w-8 text-green-500" />
                  <h1 className="text-2xl font-bold">AGNIRO Crop Calendar</h1>
                </div>
                <nav className="flex items-center gap-4">
                  <Link href="/">
                    <Button variant="ghost">Calendar</Button>
                  </Link>
                  <Link href="/crops">
                    <Button variant="ghost">My Crops</Button>
                  </Link>
                  <Link href="/ai-advisor">
                    <Button variant="ghost">AI Advisor</Button>
                  </Link>
                  <Link href="/articles">
                    <Button variant="ghost">Articles</Button>
                  </Link>
                  <Link href="/add-crop">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Crop
                    </Button>
                  </Link>
                </nav>
              </div>
            </header>
            <main>{children}</main>
            <footer className="border-t mt-16">
              <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
                <p>AGNIRO Crop Calendar - Empowering Ugandan Farmers with AI</p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
