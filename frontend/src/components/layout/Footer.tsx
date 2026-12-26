import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { Container } from "@/components/shared/Container";

export function Footer() {
  const f = c.footer;
  const hasContact = f.contact.phone || f.contact.email || f.contact.address;
  const colTitle = "mb-4 text-sm font-semibold";
  const link =
    "text-sm text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer className="border-t border-border bg-card">
      <Container className="grid gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <p className="font-english text-lg font-semibold tracking-[0.18em]">
            {c.brand.name}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
            {f.description}
          </p>
        </div>

        <nav aria-label={c.a11y.footerNav}>
          <h2 className={colTitle}>{f.navigationTitle}</h2>
          <ul className="space-y-3">
            {c.header.navigation.map((i) => (
              <li key={i.href}>
                <Link className={link} href={i.href}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={colTitle}>{f.storeTitle}</h2>
          <ul className="space-y-3">
            {f.storeLinks.map((i) => (
              <li key={i.href}>
                <Link className={link} href={i.href}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          {hasContact && (
            <div className="mt-8">
              <h2 className={colTitle}>{f.contactTitle}</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {f.contact.phone && <li>{f.contact.phone}</li>}
                {f.contact.email && <li>{f.contact.email}</li>}
                {f.contact.address && <li>{f.contact.address}</li>}
              </ul>
            </div>
          )}
          {f.social.length > 0 && (
            <div className="mt-8">
              <h2 className={colTitle}>{f.socialTitle}</h2>
              <ul className="space-y-3">
                {f.social.map((s) => (
                  <li key={s.href}>
                    <a className={link} href={s.href} rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        {f.copyright}
      </div>
    </footer>
  );
}
