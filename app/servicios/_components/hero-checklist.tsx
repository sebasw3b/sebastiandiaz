import { Check } from "lucide-react"

import { checklist } from "@/config/services"

export function HeroChecklist() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">{checklist.title}</p>
        <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs whitespace-nowrap font-medium text-accent-foreground">
          {checklist.badge}
        </span>
      </div>
      <ul className="mt-6 flex flex-col divide-y divide-border">
        {checklist.items.map((item, index) => (
          <li key={item} className="flex items-center gap-4 py-4">
            <span
              className="check-in grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"
              style={
                {
                  "--check-delay": `${0.5 + index * 0.45}s`,
                } as React.CSSProperties
              }
            >
              <Check className="size-4" strokeWidth={3} aria-hidden />
            </span>
            <span className="text-[0.9375rem]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
