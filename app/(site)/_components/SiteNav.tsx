import Link from "next/link";

const links = [
  { href: "/elements", label: "Elements" },
  { href: "/trends", label: "Trends" },
  { href: "/#how", label: "How it works" },
];

export default function SiteNav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2 font-display text-lg tracking-[0.18em] text-mint">
          <span className="h-2 w-2 rounded-full bg-mint" />
          Elementa
        </Link>

        <ul className="hidden items-center gap-7 text-[0.68rem] uppercase tracking-[0.22em] text-foreground/60 sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="transition-colors hover:text-mint" href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/elements"
          className="rounded-full border border-mint/40 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-mint transition-colors hover:bg-mint hover:text-background"
        >
          Open the table
        </Link>
      </nav>
    </header>
  );
}
