import { tools } from "@/config/services"

export function ToolsMarquee() {
  const items = [...tools.items, ...tools.items]

  return (
    <div className="flex items-center gap-8 border-y border-border py-6">
      <p className="hidden max-w-28 shrink-0 text-xs leading-snug text-muted-foreground sm:block">
        {tools.label}
      </p>
      <div className="marquee relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <p className="sr-only">
          {tools.label}: {tools.items.join(", ")}
        </p>
        <ul
          aria-hidden
          className="marquee-track flex w-max items-center gap-10"
        >
          {items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center gap-10 text-xl font-semibold tracking-tight whitespace-nowrap text-foreground/70"
            >
              {item}
              <span className="size-1.5 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
