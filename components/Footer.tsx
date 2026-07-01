import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm">
        <Image
          src="/logo.png"
          alt="Aryavrat Pure"
          width={56}
          height={45}
          className="mx-auto"
        />
        <p className="mt-3 font-serif text-lg text-white">आर्यावर्त · Aryavrat Pure</p>
        <p className="mt-1 text-stone-400">The Legacy of Rajasthan</p>
        <p className="mt-4 text-xs text-stone-500">
          © {new Date().getFullYear()} Aryavrat Pure. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
