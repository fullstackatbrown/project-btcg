import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];


export default function Header() {
  return (
    <header className="w-full bg-white font-sans">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-4 px-6 py-6 sm:px-12 lg:px-24">
        <Link href="/" className="flex items-center gap-6 sm:gap-10">
          <span className="text-4xl font-bold tracking-tight text-[#2b1717] sm:text-5xl">
            BTCG
          </span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-xl font-medium text-black sm:gap-10 sm:text-3xl">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-[#a11d12]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
