import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];


export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white font-sans">
      <div className="flex min-h-104 flex-wrap items-center justify-between pr-94 pl-85">
        <Link href="/" className="flex items-center">
          <span className="w-155 bg-linear-to-b from-[#2F1717] to-[#3F1414] bg-clip-text font-display text-logo font-bold text-transparent">
            BTCG
          </span>
          <Image
            src="/bear-mark.png"
            alt=""
            width={1254}
            height={772}
            priority
            className="-ml-24 h-64 w-104"
          />
        </Link>
        <nav aria-label="Main">
          <ul className="flex w-371 items-center justify-between text-nav font-medium text-black">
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
