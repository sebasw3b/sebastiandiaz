import {
  Bot,
  Camera,
  ClipboardCheck,
  LayoutTemplate,
  MessageCircle,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Store,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"

import type { ServiceIconName } from "@/config/services"
import { cn } from "@/lib/utils"

const icons: Record<ServiceIconName, LucideIcon> = {
  clipboard: ClipboardCheck,
  rocket: Rocket,
  trending: TrendingUp,
  store: Store,
  message: MessageCircle,
  camera: Camera,
  template: LayoutTemplate,
  bot: Bot,
  phone: Smartphone,
  search: Search,
  bag: ShoppingBag,
}

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName
  className?: string
}) {
  const Icon = icons[name]
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-md bg-muted text-accent",
        className
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
    </span>
  )
}
