import { buttonVariants } from "@/components/ui/button"
import { contact, nav } from "@/config/services"
import { cn } from "@/lib/utils"

export function SiteNav({ mailto }: { mailto: string }) {
  return (
    <header className="sticky top-4 z-50 px-4">
      <nav
        aria-label="Secciones"
        className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-border bg-card/85 py-2 pr-2 pl-5 backdrop-blur-md"
      >
        <a href="#inicio" className="text-[0.9375rem] font-semibold">
          {nav.name}
        </a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center sm:flex">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={mailto}
            aria-label={`${nav.cta}: ${contact.email}`}
            className={cn(buttonVariants({ size: "sm" }), "h-9 px-4")}
          >
            {nav.cta}
          </a>
        </div>
      </nav>
    </header>
  )
}
