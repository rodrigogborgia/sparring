import Link from "next/link";

export default function TopAppBar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#131313]/70 backdrop-blur-xl flex justify-between items-center px-6 h-16">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-[#434656] cursor-pointer">menu</span>
        <Link href="/" className="font-headline font-bold tracking-tighter text-white uppercase text-xl md:text-2xl">
          STRATEGIST_OS
        </Link>
      </div>
      <div className="flex items-center gap-6">
        <nav className="hidden md:flex gap-8">
          <Link href="/biblioteca" className="font-headline tracking-tighter uppercase text-sm text-[#434656] hover:text-[#b6c4ff] transition-colors">Method</Link>
          <Link href="/simulador" className="font-headline tracking-tighter uppercase text-sm text-[#0057FF] hover:text-[#b6c4ff] transition-colors">Simulator</Link>
          <Link href="/progreso" className="font-headline tracking-tighter uppercase text-sm text-[#434656] hover:text-[#b6c4ff] transition-colors">Progress</Link>
        </nav>
        <div className="bg-[#2a2a2a] px-3 py-1 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#0057FF] animate-pulse"></div>
          <span className="font-headline tracking-tighter uppercase text-sm text-[#0057FF]">LIVE</span>
        </div>
      </div>
    </header>
  );
}
