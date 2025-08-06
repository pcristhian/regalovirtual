import "./globals.css";
import { Dancing_Script, Caveat } from 'next/font/google';


export const metadata = {
  title: "Para Rociom",
  description: "Regalo Virtual",
};

// Configura las fuentes
const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
  font: 'cursive',
});

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${dancingScript.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}