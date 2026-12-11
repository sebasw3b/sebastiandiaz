import { Check } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { contact, type ServicePackage } from "@/config/services"
import { cn } from "@/lib/utils"

import { ServiceIcon } from "./service-icon"

export function PackageCard({ pkg }: { pkg: ServicePackage }) {
  const featured = pkg.highlighted
  const href = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Paquete ${pkg.name}`
  )}`

  return (
    <article
      className={cn(
        "relative flex flex-col gap-7 rounded-xl border p-7 transition-transform duration-300 hover:-translate-y-1.5",
        featured
          ? "border-primary bg-primary text-primary-foreground md:-my-6 md:py-12"
          : "border-border bg-card text-card-foreground"
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          Más elegido
        </span>
      )}
      <header className="flex flex-col gap-4">
        <ServiceIcon
          name={pkg.icon}
          className={cn(featured && "bg-accent text-accent-foreground")}
        />
        <div>
          <h3 className="text-2xl font-semibold">{pkg.name}</h3>
          <p
            className={cn(
              "mt-1 text-sm",
              featured ? "text-primary-foreground/70" : "text-muted-foreground"
            )}
          >
            {pkg.audience}
          </p>
        </div>
      </header>

      <div>
        <p className="font-(family-name:--font-display) text-5xl leading-none font-semibold tracking-tight tabular-nums">
          {pkg.price}
        </p>
        <p
          className={cn(
            "mt-2 text-sm",
            featured ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          {pkg.priceNote}
        </p>
      </div>

      <p className="font-medium">{pkg.tagline}</p>

      <ul className="flex flex-1 flex-col gap-3 text-sm">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span
              className={cn(
                "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full",
                featured
                  ? "bg-accent-soft text-primary"
                  : "bg-accent text-accent-foreground"
              )}
            >
              <Check className="size-3" strokeWidth={3} aria-hidden />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={href}
        className={cn(
          buttonVariants({ variant: featured ? "default" : "outline" }),
          featured &&
            "bg-accent text-accent-foreground hover:bg-accent/85 hover:text-accent-foreground"
        )}
      >
        Quiero este paquete
      </a>
    </article>
  )
}
