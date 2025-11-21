import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Gearhead Hub",
  description: "Share your rides, specs, mods, meetups, and connect.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10 bg-black/20 backdrop-blur sticky top-0 z-50">
          <div className="container flex items-center justify-between py-3">
            <Link href="/" className="font-extrabold text-xl">
              Gearhead <span className="text-accent">Hub</span>
            </Link>
            <nav className="flex items-center gap-2">
              <Link href="/" className="nav-link">
                Feed
              </Link>
              <Link href="/meetups" className="nav-link">
                Meetups
              </Link>
              <Link href="/profile" className="nav-link">
                Profile
              </Link>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container py-10 text-center text-white/60">
          Built for car guys, gearheads, and riders.
        </footer>
      </body>
    </html>
  );
}

