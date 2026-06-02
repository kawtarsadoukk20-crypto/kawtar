import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-void py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/logo.png"
              alt="IS LIGHTING"
              width={140}
              height={56}
              className="logo-on-dark h-12 w-auto"
            />
            <p className="mt-6 max-w-sm text-slate-500">{company.tagline}</p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer navigation">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-cyan-glow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Reach us
            </h3>
            <ul className="mt-4 space-y-2 text-slate-400">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-cyan-glow transition-colors"
                >
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.phone}`}
                  className="hover:text-cyan-glow transition-colors"
                >
                  {company.phone}
                </a>
              </li>
              <li className="text-sm leading-relaxed">{company.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/5 pt-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>Industrial electrical engineering — Casablanca, Morocco</p>
        </div>
      </div>
    </footer>
  );
}
