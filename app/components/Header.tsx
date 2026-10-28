import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 w-full bg-white font-sans"
      style={
        { "--header-u": "clamp(0.6px, 100vw / 1440, 1px)" } as CSSProperties
      }
    >
      <div
        className="flex flex-wrap items-center justify-between gap-y-4"
        style={{
          minHeight: "calc(104 * var(--header-u))",
          paddingLeft: "calc(85 * var(--header-u))",
          paddingRight: "calc(94 * var(--header-u))",
        }}
      >
        <Link href="/" aria-label="BTCG home" className="flex items-center">
          <span
            className="bg-linear-to-b from-[#2F1717] to-[#3F1414] bg-clip-text font-bold text-transparent"
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              width: "calc(155 * var(--header-u))",
              fontSize: "calc(45 * var(--header-u))",
              lineHeight: "calc(59 * var(--header-u))",
            }}
          >
            BTCG
          </span>

          <Image
            src="/bear-mark.png"
            alt=""
            width={1254}
            height={772}
            priority
            style={{
              marginLeft: "calc(-24 * var(--header-u))",
              height: "calc(64 * var(--header-u))",
              width: "calc(104 * var(--header-u))",
            }}
          />
        </Link>

        <nav aria-label="Main">
          <ul
            className="flex items-center justify-between font-medium text-black"
            style={{
              width: "calc(371 * var(--header-u))",
              fontSize: "calc(25 * var(--header-u))",
              lineHeight: "calc(30 * var(--header-u))",
            }}
          >
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition-colors hover:text-[#a11d12]"
                >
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
