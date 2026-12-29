"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState("");
  useEffect(() => { setMenu(false); setOpen(""); }, [path]);
  const current = (h: string) => (h === "/" ? path === "/" : path.startsWith(h.split("#")[0]));
  return (
    <header className="bg-white" onKeyDown={(e) => e.key === "Escape" && (setOpen(""), setMenu(false))}>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 p-4">
        <Link href="/" onClick={() => setMenu(false)}><img src="/logo.png" alt="Thrive & Flourish home" className="h-16 w-auto" /></Link>
        <div className="flex gap-2">
          <Link href="/help" className="rounded-lg bg-ink px-3 py-2 text-white">Get help now</Link>
          <button className="rounded-lg border border-ink px-3 py-2 lg:hidden" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>Menu</button>
        </div>
        <nav id="nav" aria-label="Main" className={`${menu ? "block" : "hidden"} w-full lg:block`}>
          <ul className="flex flex-col gap-1 lg:flex-row lg:gap-6">
            {nav.map((n) => (
              <li key={n.label} className="relative">
                {n.items ? (
                  <button className={`py-2 ${current(n.href) ? "border-b-4 border-gold" : ""}`} aria-expanded={open === n.label} onClick={() => setOpen(open === n.label ? "" : n.label)}>{n.label} <span aria-hidden>▾</span></button>
                ) : (
                  <Link className={`inline-block py-2 ${current(n.href) ? "border-b-4 border-gold" : ""}`} aria-current={current(n.href) ? "page" : undefined} href={n.href}>{n.label}</Link>
                )}
                {n.items && open === n.label && (
                  <ul className="card z-10 lg:absolute lg:w-64 lg:shadow-lg">
                    {n.items.map(([label, href]) => <li key={label}><Link className="block py-2" href={href} onClick={() => { setOpen(""); setMenu(false); }}>{label}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
