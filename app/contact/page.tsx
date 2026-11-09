import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | BTCG",
};

const contactLinks = [
  {
    href: "mailto:hello@example.com",
    label: "Email us",
    value: "hello@example.com",
    icon: (
      <>
        <rect x="2" y="4.5" width="20" height="15" rx="3" />
        <path d="M3 6l9 7 9-7" />
      </>
    ),
  },
  {
    href: "https://www.instagram.com/brown_btcg/",
    label: "Follow us on Instagram",
    value: "@brown_btcg",
    external: true,
    icon: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="#B0030E" stroke="none" />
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
          "var(--font-plus-jakarta-sans, Arial), Helvetica, sans-serif",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-[24px] pt-[48px] pb-[96px] lg:px-[120px]">
        <div className="flex flex-col overflow-hidden rounded-[36px] bg-[#F7F1EF] lg:min-h-[842px] lg:flex-row">
          <section className="flex flex-col items-start justify-center gap-[28px] bg-[#39231D] p-[64px] lg:w-[500px] lg:shrink-0">
            <span className="rounded-full bg-[#F3E3E0] px-[16px] py-[8px] text-[13px] leading-[16px] tracking-[0.08em] font-bold text-[#B0030E]">
              CONTACT
            </span>
            <h1 className="text-[56px] leading-[58px] tracking-[-0.03em] font-extrabold text-white">
              Let&apos;s talk
            </h1>
            <p className="text-[18px] leading-[28px] font-normal text-[#E8DFDB]">
              Have a project in mind or a question about what we do? We&apos;d
              love to hear from you. Send us a note or find us on Instagram.
            </p>
          </section>

          <section className="flex min-w-0 flex-1 flex-col justify-center p-[56px]">
            <div className="flex flex-col gap-[22px]">
              <h2 className="text-[34px] leading-[40px] tracking-[-0.02em] font-extrabold text-[#39231D]">
                Get in touch
              </h2>
              <p className="text-[15px] leading-[22px] font-normal text-[#7A6560]">
                Reach out whichever way works best for you.
              </p>
              <ul className="flex flex-col gap-[16px]">
                {contactLinks.map(({ href, label, value, external, icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="flex items-center gap-[18px] rounded-[20px] border-[1.5px] border-[#E8DFDB] bg-white py-[20px] pr-[26px] pl-[22px] transition-colors hover:border-[#B0030E]"
                    >
                      <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#F3E3E0]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#B0030E"
                          strokeWidth="2"
                          aria-hidden="true"
                          className="size-[24px]"
                        >
                          {icon}
                        </svg>
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
                        <span className="text-[14px] leading-[18px] font-bold text-[#39231D]">
                          {label}
                        </span>
                        <span className="text-[20px] leading-[28px] font-semibold text-[#B0030E]">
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
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}