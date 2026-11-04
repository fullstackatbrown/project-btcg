import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | BTCG",
};

const contactLinks = [
  {
    href: "mailto:btcg@brown.edu",
    label: "Email us",
    value: "btcg@brown.edu",
    external: false,
    icon: (
      <>
        <rect x="2" y="4.5" width="20" height="15" rx="3" />
        <path d="M3 6l9 7 9-7" />
      </>
    ),
  },
  {
    href: "https://www.instagram.com/brownbtcg/",
    label: "Follow us on Instagram",
    value: "@brownbtcg",
    external: true,
    icon: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1.2"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
];

export default function Contact() {
  return (
    <main
      className="w-full flex-1 bg-white"
      style={{
        fontFamily:
          "var(--font-plus-jakarta-sans), Arial, Helvetica, sans-serif",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-[24px] pt-[48px] pb-[96px] lg:px-[120px]">
        <div className="flex flex-col overflow-hidden rounded-[36px] bg-[#F7F1EF] lg:min-h-[842px] lg:flex-row">
          <section className="flex flex-col items-start justify-center gap-[28px] bg-[#39231D] p-[32px] sm:p-[48px] lg:w-[41.667%] lg:shrink-0 lg:p-[64px]">
            <span className="rounded-full bg-[#F3E3E0] px-[16px] py-[8px] text-[13px] leading-[16px] font-bold tracking-[0.08em] text-[#B0030E]">
              CONTACT
            </span>

            <h1 className="text-[40px] leading-[1.04] font-extrabold tracking-[-0.03em] text-white lg:text-[56px]">
              Contact Us!
            </h1>

            <p className="text-[18px] leading-[28px] font-normal text-[#E8DFDB]">
              Whether you have a project for a student team or want to join
              the Brown Technology Consulting Group, we want to hear from
              you.
            </p>
          </section>

          <section className="flex min-w-0 flex-1 flex-col justify-center p-[24px] sm:p-[40px] lg:p-[56px]">
            <div className="flex flex-col gap-[22px]">
              <h2 className="text-[34px] leading-[40px] font-extrabold tracking-[-0.02em] text-[#39231D]">
                Get in touch
              </h2>

              <p className="text-[15px] leading-[22px] text-[#7A6560]">
                We’d love to hear from you! Drop us an email or follow along
                on Instagram.
              </p>

              <ul className="flex flex-col gap-[16px]">
                {contactLinks.map(
                  ({ href, label, value, external, icon }) => (
                    <li key={href}>
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-[12px] rounded-[20px] border-[1.5px] border-[#E8DFDB] bg-white px-[16px] py-[20px] transition-colors hover:border-[#B0030E] sm:gap-[18px] sm:pr-[26px] sm:pl-[22px]"
                      >
                        <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full bg-[#F3E3E0] text-[#B0030E] sm:size-[52px]">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                            className="size-[20px]"
                          >
                            {icon}
                          </svg>
                        </span>

                        <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
                          <span className="text-[14px] leading-[18px] font-bold text-[#39231D]">
                            {label}
                          </span>
                          <span className="break-words text-[16px] leading-[28px] font-semibold text-[#B0030E] sm:text-[20px]">
                            {value}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className="shrink-0 text-[22px] leading-[28px] font-semibold text-[#B0030E]"
                        >
                          →
                        </span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
