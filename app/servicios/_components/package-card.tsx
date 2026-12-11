import { Check } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { contact, type ServicePackage } from "@/config/services"
import { cn } from "@/lib/utils"

export function PackageCard({ pkg }: { pkg: ServicePackage }) {
  const href = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Paquete ${pkg.name}`
  )}`

  return (
    <article
      className={cn(
        "relative flex flex-col gap-6 rounded-lg border border-border bg-card p-6 text-card-foreground",
        pkg.highlighted && "border-accent ring-2 ring-accent"
      )}
    >
      {pkg.highlighted && (
        <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          Más elegido
        </span>
      )}
      <header className="flex flex-col gap-2">
        <h3 className="text-xl">{pkg.name}</h3>
        <p className="font-medium">{pkg.tagline}</p>
        <p className="text-sm text-muted-foreground">{pkg.audience}</p>
      </header>
      <div>
        <p className="text-3xl font-semibold tracking-tight">{pkg.price}</p>
        <p className="text-sm text-muted-foreground">{pkg.priceNote}</p>
      </div>
      <ul className="flex flex-1 flex-col gap-3 text-sm">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check className="mt-0.5 size-4 text-accent" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href={href}
        className={buttonVariants({
          variant: pkg.highlighted ? "default" : "outline",
        })}
      >
        Quiero este paquete
      </a>
    </article>
  )
}
