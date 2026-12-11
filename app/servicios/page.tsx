import type { Metadata } from "next"
import Image from "next/image"
import { ArrowRight, Mail, Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  addons,
  contact,
  faqs,
  hero,
  packages,
  problems,
  steps,
} from "@/config/services"

import { HeroShowcase } from "./_components/hero-showcase"
import { PackageCard } from "./_components/package-card"
import { ServiceIcon } from "./_components/service-icon"
import { SiteNav } from "./_components/site-nav"
import { ToolsMarquee } from "./_components/tools-marquee"

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Paquetes de marketing digital para organizar tu negocio y dejarlo listo para vender en internet.",
}

const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`
const container = "mx-auto w-full max-w-6xl px-4 sm:px-6"
const cta =
  "bg-accent text-accent-foreground hover:bg-accent/85 hover:text-accent-foreground"

function Avatar({ size }: { size: number }) {
  return (
    <Image
      src="/start/avatar.webp"
      alt="Sebastián Díaz"
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  )
}

export default function ServiciosPage() {
  return (
    <main className="brand-servicios flex flex-1 flex-col overflow-x-clip pt-4">
      <SiteNav mailto={mailto} />
      <section id="inicio" className="scroll-mt-24 pt-12 pb-10 sm:pt-20">
        <div
          className={`${container} grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}
        >
          <div className="flex flex-col items-start gap-7">
            <div className="rise-in flex items-center gap-3">
              <Avatar size={44} />
              <p className="text-sm">
                <span className="font-semibold">{hero.greeting}</span>
                <span className="block text-muted-foreground">
                  {hero.eyebrow}
                </span>
              </p>
            </div>
            <h1
              style={{ "--rise-delay": "0.08s" } as React.CSSProperties}
              className="rise-in text-5xl leading-[0.95] font-bold sm:text-6xl xl:text-7xl"
            >
              {hero.title}
            </h1>
            <p
              style={{ "--rise-delay": "0.16s" } as React.CSSProperties}
              className="rise-in max-w-xl text-lg text-muted-foreground"
            >
              {hero.description}
            </p>
            <div
              style={{ "--rise-delay": "0.24s" } as React.CSSProperties}
              className="rise-in flex flex-wrap gap-3"
            >
              <a
                href={mailto}
                className={cn(buttonVariants({ size: "lg" }), cta)}
              >
                {hero.cta}
                <ArrowRight data-icon="inline-end" aria-hidden />
              </a>
              <a
                href="#paquetes"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
          <HeroShowcase />
        </div>
        <div className={`${container} mt-16 sm:mt-20`}>
          <ToolsMarquee />
        </div>
      </section>

      <section id="problemas" className="bg-primary py-20 text-primary-foreground sm:py-28">
        <div className={`reveal ${container} flex flex-col gap-12`}>
          <h2 className="max-w-3xl text-4xl leading-none font-bold sm:text-6xl">
            ¿Te suena familiar?
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {problems.map((problem) => (
              <li
                key={problem.text}
                className="flex gap-4 rounded-xl border border-primary-foreground/15 p-6"
              >
                <ServiceIcon
                  name={problem.icon}
                  className="bg-primary-foreground/10 text-accent-soft"
                />
                <p className="text-[0.9375rem] text-primary-foreground/85">
                  {problem.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="paquetes" className="scroll-mt-24 py-20 sm:py-28">
        <div className={`reveal ${container} flex flex-col gap-16`}>
          <div className="flex flex-col gap-4">
            <h2 className="max-w-3xl text-4xl leading-none font-bold sm:text-6xl">
              Tres paquetes, un camino
            </h2>
            <p className="max-w-xl text-lg text-muted-foreground">
              Empezá por lo que necesitás hoy: primero ordenamos, después
              vendemos, después crecemos.
            </p>
          </div>
          <div className="grid items-stretch gap-10 md:grid-cols-3 md:gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section id="extras" className="bg-muted py-20 sm:py-24">
        <div className={`reveal ${container} flex flex-col gap-10`}>
          <h2 className="text-3xl font-bold sm:text-4xl">Extras para sumar</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {addons.map((addon) => (
              <li
                key={addon.name}
                className="flex items-start gap-4 rounded-xl bg-card p-5"
              >
                <ServiceIcon name={addon.icon} />
                <div className="flex-1">
                  <p className="font-semibold">{addon.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {addon.description}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold tabular-nums">
                  {addon.price}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="proceso" className="scroll-mt-24 py-20 sm:py-28">
        <div className={`reveal ${container} flex flex-col gap-14`}>
          <h2 className="text-3xl font-bold sm:text-4xl">Cómo trabajamos</h2>
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-0">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col gap-3 sm:border-l sm:border-border sm:px-8 sm:first:border-l-0 sm:first:pl-0"
              >
                <span className="font-(family-name:--font-display) text-7xl leading-none font-bold text-accent">
                  {index + 1}
                </span>
                <p className="text-xl font-semibold">{step.title}</p>
                <p className="text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="preguntas" className="scroll-mt-24 pb-20 sm:pb-28">
        <div
          className={`reveal ${container} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <div className="flex flex-col border-t border-border">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-border py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 max-w-prose text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-primary py-20 text-primary-foreground sm:py-28">
        <div className={`reveal ${container} flex flex-col items-start gap-8`}>
          <Avatar size={72} />
          <h2 className="max-w-3xl text-4xl leading-none font-bold sm:text-6xl">
            Hagamos que tu negocio esté listo para vender
          </h2>
          <p className="max-w-xl text-lg text-primary-foreground/75">
            Escribime y te cuento qué paquete te conviene. La primera charla es
            gratis.
          </p>
          <a href={mailto} className={cn(buttonVariants({ size: "lg" }), cta)}>
            <Mail data-icon="inline-start" aria-hidden />
            {contact.email}
          </a>
        </div>
      </section>
    </main>
  )
}
