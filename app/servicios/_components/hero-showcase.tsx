import { showcase } from "@/config/services"

import { HeroChecklist } from "./hero-checklist"

function ProfileMock() {
  const { profile } = showcase
  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="size-12 rounded-full bg-accent" />
        <div className="text-sm">
          <p className="font-semibold">{profile.name}</p>
          <p className="text-muted-foreground">{profile.handle}</p>
        </div>
      </div>
      <ul className="text-xs leading-relaxed text-muted-foreground">
        {profile.bio.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <ul className="flex gap-3">
        {profile.highlights.map((h) => (
          <li
            key={h}
            className="flex flex-col items-center gap-1 text-[0.625rem] text-muted-foreground"
          >
            <span className="size-9 rounded-full border-2 border-accent bg-muted" />
            {h}
          </li>
        ))}
      </ul>
      <div className="grid flex-1 grid-cols-3 gap-1">
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={
              i % 4 === 0 ? "rounded-sm bg-accent/80" : "rounded-sm bg-muted"
            }
          />
        ))}
      </div>
    </div>
  )
}

function CatalogMock() {
  const { catalog } = showcase
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl border border-primary bg-primary p-5 text-primary-foreground">
      <p className="font-semibold">{catalog.title}</p>
      <ul className="flex flex-1 flex-col gap-2">
        {catalog.items.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-3 rounded-md bg-primary-foreground/8 p-2.5"
          >
            <span className="size-10 shrink-0 rounded-sm bg-accent-soft/40" />
            <div className="min-w-0 flex-1 text-xs">
              <p className="truncate font-medium">{item.name}</p>
              <p className="text-primary-foreground/60 tabular-nums">
                {item.price}
              </p>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-1 text-[0.625rem] font-medium text-accent-foreground">
              {catalog.action}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HeroShowcase() {
  return (
    <div
      className="fan relative mx-auto grid w-full max-w-md place-items-center py-6"
      aria-hidden
    >
      <div className="fan-card fan-left absolute inset-y-8 hidden w-[62%] sm:block">
        <ProfileMock />
      </div>
      <div className="fan-card fan-right absolute inset-y-8 hidden w-[62%] sm:block">
        <CatalogMock />
      </div>
      <div className="relative w-full sm:w-[74%]">
        <HeroChecklist />
      </div>
    </div>
  )
}
