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
    href: "https://www.instagram.com/yourhandle",
    label: "Follow us on Instagram",
    value: "@yourhandle",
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
    <main className="w-full flex-1 bg-white font-jakarta">
      <div className="mx-auto max-w-1440 px-24 pt-48 pb-96 lg:px-120">
        <div className="flex flex-col overflow-hidden rounded-[calc(36*var(--u))] bg-[#F7F1EF] lg:min-h-842 lg:flex-row">
          <section className="flex flex-col items-start justify-center gap-28 bg-[#39231D] p-64 lg:w-500 lg:shrink-0">
            <span className="rounded-full bg-[#F3E3E0] px-16 py-8 text-contact-pill font-bold text-[#B0030E]">
              CONTACT
            </span>
            <h1 className="text-contact-headline font-extrabold text-white">
              Let&apos;s talk
            </h1>
            <p className="text-contact-lead font-normal text-[#E8DFDB]">
              Have a project in mind or a question about what we do? We&apos;d
              love to hear from you. Send us a note or find us on Instagram.
            </p>
          </section>

          <section className="flex min-w-0 flex-1 flex-col justify-center p-56">
            <div className="flex flex-col gap-22">
              <h2 className="text-contact-title font-extrabold text-[#39231D]">
                Get in touch
              </h2>
              <p className="text-contact-subhead font-normal text-[#7A6560]">
                Reach out whichever way works best for you.
              </p>
              <ul className="flex flex-col gap-16">
                {contactLinks.map(({ href, label, value, external, icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="flex items-center gap-18 rounded-[calc(20*var(--u))] border-[1.5px] border-[#E8DFDB] bg-white py-20 pr-26 pl-22 transition-colors hover:border-[#B0030E]"
                    >
                      <span className="flex size-52 shrink-0 items-center justify-center rounded-full bg-[#F3E3E0]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#B0030E"
                          strokeWidth="2"
                          aria-hidden="true"
                          className="size-24"
                        >
                          {icon}
                        </svg>
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-4">
                        <span className="text-contact-label font-bold text-[#39231D]">
                          {label}
                        </span>
                        <span className="text-contact-link font-semibold text-[#B0030E]">
                          {value}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-contact-arrow font-semibold text-[#B0030E]"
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
