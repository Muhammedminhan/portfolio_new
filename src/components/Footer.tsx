export default function Footer() {
  return (
    <footer className="border-t border-slate-800/50 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-2 text-slate-600 text-xs sm:flex-row sm:justify-between sm:text-sm">
        <p className="font-mono text-center">
          © {new Date().getFullYear()} Muhammed Minhan M
        </p>
        <p className="font-mono text-center">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
