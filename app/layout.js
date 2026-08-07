import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "St Mark's Hall Nursery School | Primrose Hill, London",
  description:
    "A nurturing, playful nursery school in the heart of Primrose Hill, blending long-trusted teaching methods with fresh modern thinking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
