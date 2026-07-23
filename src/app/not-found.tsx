import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="pl">
      <body className="min-h-full font-sans antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#121212] px-4 text-center">
          <h1 className="mb-4 text-6xl font-bold text-white">404</h1>
          <p className="mb-8 text-white/60">Page not found / Strona nie znaleziona</p>
          <Link
            href="/"
            className="rounded-full bg-[#3478f6] px-8 py-3 font-semibold text-white transition hover:bg-[#2563eb]"
          >
            Home
          </Link>
        </div>
      </body>
    </html>
  );
}
