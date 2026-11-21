import Image from "next/image";
import Link from "next/link";

const NAV_COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About BANFF" },
      { href: "/tyres", label: "Tyres" },
      { href: "/wheels", label: "BANFF Wheels" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 pt-section-mobile md:pt-section-tablet">
      <div className="mx-auto max-w-content px-6 pb-10 md:px-10">
        <div className="flex flex-col gap-12 border-b border-white/10 pb-12 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <Image
              src="/logo.png"
              alt="BANFF"
              width={140}
              height={47}
              className="h-8 w-auto brightness-0 invert"
            />
            <p className="max-w-xs text-sm text-white/60">
              Premium tyres built for the road ahead.
            </p>
          </div>

          <div className="flex gap-16">
            {NAV_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  {column.title}
                </span>
                {column.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <span>© {year} BANFF Tyres. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
