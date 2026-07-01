import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Aryavrat Pure" width={68} height={54} priority />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold text-stone-900">आर्यावर्त</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-emerald-700">
              Aryavrat Pure
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-stone-700">
          <Link href="/#products" className="hover:text-emerald-700">
            Products
          </Link>
          <Link href="/about" className="hover:text-emerald-700">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
