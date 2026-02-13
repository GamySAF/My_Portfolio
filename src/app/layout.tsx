import UltraNavbar from "@/components/Navbar"; // Make sure the path is correct
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {/* THE NAVBAR MUST BE HERE */}
          <UltraNavbar /> 
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}