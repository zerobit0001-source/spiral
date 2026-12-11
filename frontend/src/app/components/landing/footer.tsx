import { Link2, Mail, Phone } from "lucide-react";
import { navLinks, siteConfig, type ContactPoint } from "@/config/landing";
import { Container, focusRingOnDark } from "./ui";
import Link from "next/link";
import Image from "next/image";

const contactIcons: Record<ContactPoint["kind"], typeof Phone> = {
  phone: Phone,
  email: Mail,
  link: Link2,
};

export function Footer() {
  const year = new Date().toLocaleDateString("fa-IR", { year: "numeric" });

  return (
    <footer className="border-t border-cream/15 bg-brand pt-16 text-cream">
      <Container>
        <div className="grid gap-10 pb-12 md:grid-cols-3">
          {/* Brand: original white mark on the Forest Green background. */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logos/png/white/ml-white-256.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12"
              />
              <span className="text-lg font-bold text-cream">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-8 text-cream/80">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="پیوندهای فوتر">
            <h2 className="text-sm font-bold text-cream">دسترسی سریع</h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded text-sm text-cream/80 hover:text-cream ${focusRingOnDark}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div id="contact-info" className="ml-section">
            <h2 className="text-sm font-bold text-cream">تماس با ما</h2>

            {siteConfig.contacts.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {siteConfig.contacts.map((contact) => {
                  const Icon = contactIcons[contact.kind];
                  const external = /^https?:\/\//.test(contact.href);
                  return (
                    <li key={contact.id}>
                      <a
                        href={contact.href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={`flex items-center gap-2 rounded text-sm text-cream/80 hover:text-cream ${focusRingOnDark}`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-caramel"
                        />
                        <span>{contact.label}:</span>
                        <span dir="ltr" className="text-cream">
                          {contact.value}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-4 rounded-xl border border-dashed border-cream/30 p-4 text-sm leading-7 text-cream/80">
                راه‌های ارتباطی هنوز تنظیم نشده‌اند. اطلاعات واقعی رو در
                <span dir="ltr" className="mx-1 font-mono text-xs">
                  src/config/landing.ts
                </span>
                (بخش contacts) وارد کن.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-cream/15 py-6 text-center text-xs text-cream/75">
          <Link
            target="_blank"
            href={"https://amirrezaabdollahi.vercel.app/?source=menulanghue"}
            className={`rounded ${focusRingOnDark}`}
          >
            ©
          </Link>{" "}
          {year} {siteConfig.name}. تمامی حقوق محفوظ است.
        </div>
      </Container>
    </footer>
  );
}
