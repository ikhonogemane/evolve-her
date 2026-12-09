import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Evolve Her | Where vision meets sisterhood", template: "%s | Evolve Her" },
  description:
    "A women-centred community in Kimberley for growth, connection and becoming. Monthly experiences, workshops and sisterhood.",
};

// Sets the saved light or dark mode before the page paints, so it never flashes.
const themeScript = `try{if(localStorage.getItem('eh-mode')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
