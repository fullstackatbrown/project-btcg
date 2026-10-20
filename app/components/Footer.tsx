import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-white font-sans">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-12 lg:px-24">
        {/* Left: logo and full name */}
        <div>
          <Link href="/" className="flex items-center gap-6">
            <span className="text-4xl font-bold tracking-tight text-btcg-ink">BTCG</span>
            <Image src="/images/btcg-bear.png" alt="" width={70} height={43} />
          </Link>
          <p className="mt-4 text-xl font-medium text-black">Brown Technology Consulting Group</p>
        </div>

        {/* Right: nav */}
        <nav aria-label="Footer">
          <ul className="flex items-center gap-6 text-xl font-medium text-black sm:mt-3">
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
    </footer>
  );
}
