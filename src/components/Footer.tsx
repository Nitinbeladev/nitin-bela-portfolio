import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="px-5 pb-10">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row">
        <div>
          © {new Date().getFullYear()} {site.name} · Performance &amp; Digital Marketing Trainer · {site.location}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
