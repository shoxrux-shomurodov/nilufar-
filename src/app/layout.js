import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Nilufar uchun sayt 💜",
  description: "Romantik portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body className="bg-pink-50 text-gray-900 font-sans">
        <nav className="flex justify-center gap-6 p-4 bg-pink-200 shadow-md">
          <Link href="/" className="text-black" >🏠 Bosh sahifa</Link>
          <Link href="/gallery"  className="text-black" >🌸 Galereya</Link>
          <Link href="/letter"  className="text-black" >💌 Maktub</Link>
        </nav>
        <main className="min-h-screen flex flex-col items-center justify-center p-6">
          {children}
        </main>
        <footer className="text-center p-4 bg-pink-400">
          <p>© 2025 Nilufar uchun maxsus 💜</p>
        </footer>
      </body>
    </html>
  );
}
