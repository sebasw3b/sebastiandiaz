import type { Metadata } from "next"
import { ArrowRight, Mail, X } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  addons,
  contact,
  faqs,
  hero,
  packages,
  problems,
  steps,
} from "@/config/services"

import { PackageCard } from "./_components/package-card"

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Paquetes de marketing digital para organizar tu negocio y dejarlo listo para vender en internet.",
}

const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`

export default function ServiciosPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-4 py-12 sm:px-6 sm:py-20">
      <section className="flex flex-col items-start gap-6">
        <p className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl sm:text-6xl">{hero.title}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {hero.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={mailto} className={buttonVariants({ size: "lg" })}>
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
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl">¿Te suena familiar?</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {problems.map((problem) => (
            <li
              key={problem}
              className="flex gap-3 rounded-lg border border-border bg-card p-5 text-sm"
            >
              <X
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
              {problem}
            </li>
          ))}
        </ul>
      </section>

      <section id="paquetes" className="flex scroll-mt-8 flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl sm:text-3xl">Tres paquetes, un camino</h2>
          <p className="max-w-2xl text-muted-foreground">
            Empezá por lo que necesitás hoy: primero ordenamos, después
            vendemos, después crecemos.
          </p>
        </div>
        <div className="grid gap-6 pt-3 md:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl">Extras para sumar</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {addons.map((addon) => (
            <li
              key={addon.name}
              className="flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-5"
            >
              <div>
                <p className="font-medium">{addon.name}</p>
                <p className="text-sm text-muted-foreground">
                  {addon.description}
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium">{addon.price}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl">Cómo trabajamos</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2">
              <span className="text-4xl font-semibold text-accent">
                {index + 1}
              </span>
              <p className="font-medium">{step.title}</p>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl">Preguntas frecuentes</h2>
        <dl className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-lg border border-border bg-card p-5"
            >
              <dt className="font-medium">{faq.question}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col items-start gap-5 rounded-lg bg-primary p-8 text-primary-foreground sm:p-12">
        <h2 className="max-w-xl text-3xl sm:text-4xl">
          Hagamos que tu negocio esté listo para vender
        </h2>
        <p className="max-w-xl opacity-80">
          Escribime y te cuento qué paquete te conviene. La primera charla es
          gratis.
        </p>
        <a
          href={mailto}
          className={buttonVariants({ size: "lg", variant: "secondary" })}
        >
          <Mail data-icon="inline-start" aria-hidden />
          {contact.email}
        </a>
      </section>
    </main>
  )
}
