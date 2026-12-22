import { LocalizedText } from "@/components/shared/localized-text";
import { AboutContainer } from "@/components/about/about-primitives";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

interface BlogHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

/** The page's only H1. Used by /blog and by category archives. */
export function BlogHero({ title, subtitle, eyebrow }: BlogHeroProps) {
  return (
    <header className="pt-10 pb-8 md:pt-20 md:pb-12">
      <AboutContainer>
        <div className="flex max-w-2xl flex-col gap-4">
          {eyebrow ? (
            <LocalizedText
              as="p"
              text={eyebrow}
              className="text-sm font-semibold text-muted-foreground"
            />
          ) : null}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">خانه</BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              {eyebrow ? (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/blog">بلاگ</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : (
                <BreadcrumbItem>
                  <BreadcrumbPage>بلاگ</BreadcrumbPage>
                </BreadcrumbItem>
              )}
            </BreadcrumbList>
          </Breadcrumb>
          <LocalizedText
            as="h1"
            text={title}
            className="text-3xl leading-[1.4] font-semibold text-balance sm:text-4xl md:text-5xl"
          />
          {subtitle ? (
            <LocalizedText
              as="p"
              text={subtitle}
              className="text-base leading-8 text-muted-foreground md:text-lg"
            />
          ) : null}
        </div>
      </AboutContainer>
    </header>
  );
}
