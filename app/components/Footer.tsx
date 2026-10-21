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
    <footer className="mt-auto w-full bg-white font-logo">
      <div className="flex w-full flex-col gap-8 px-[62px] py-10 sm:flex-row sm:items-start sm:justify-between">
        {/* Left: logo and full name */}
        <div className="h-[158.25px]">
          <Link href="/" className="flex items-center gap-[18px]">
            <span className="text-[45px] font-bold tracking-tight text-btcg-ink">BTCG</span>
            <Image src="/images/btcg-bear-footer-unstretched.png" alt="" width={100} height={65} />
          </Link>
          <p className="mt-0 font-sans text-[25px] font-medium text-black">Brown Technology Consulting Group</p>
        </div>

        {/* Right: nav */}
        <nav aria-label="Footer">
          <ul className="flex items-center gap-6 font-sans text-[25px] font-medium text-black sm:mt-3">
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
