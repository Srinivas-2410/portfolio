import { Button } from "@/components/ui/button"
import CornerFrame from "./CornerFrame"
import { Mail, Download, ArrowRight, ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

const socialLinks = [
  { icon: <FaGithub className="h-3.5 w-3.5" />, href: "https://github.com/Srinivas-2410", label: "GitHub" },
  { icon: <FaLinkedin className="h-3.5 w-3.5" />, href: "https://linkedin.com/in/srinivas-k-s", label: "LinkedIn" },
  { icon: <Mail className="h-3.5 w-3.5" />, href: "mailto:srinivasks@gmail.com", label: "Email" },
]

const facts = [
  { term: "stack", value: "react · node · python" },
  { term: "data", value: "mongodb · mysql" },
  { term: "deploy", value: "vercel · docker" },
]

export default function About({ onContact }) {
  return (
    <section className="relative isolate flex min-h-[calc(100vh-60px)] flex-col justify-center overflow-hidden">
      {/* backdrop */}
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[120px]" />

      <div className="container py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-lg border border-border bg-background/70 px-5 py-10 backdrop-blur-sm sm:px-10 sm:py-14">
          <CornerFrame />

          {/* kicker */}
          <div className="animate-rise flex items-center gap-3">
            <span className="mono-ui text-[11px] tabular-nums text-muted-foreground/70">01</span>
            <span className="h-px w-5 bg-border" />
            <span className="label text-muted-foreground">about</span>
            <span className="h-px flex-1 border-t border-dashed border-border" />
            <span className="label hidden text-muted-foreground/70 sm:inline">
              full-stack · web
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            {/* left: headline + copy + CTAs */}
            <div className="lg:col-span-7">
              <h1 className="animate-rise delay-1 text-[2.5rem] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[3.25rem] lg:text-[3.5rem]">
                Srinivas K S
                <span className="mt-1.5 block">
                  full-stack{" "}
                  <span className="underline decoration-primary/30 decoration-[0.09em] underline-offset-[0.13em]">
                    developer
                  </span>
                </span>
              </h1>

              <p className="animate-rise delay-2 mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                I build web products end to end — React interfaces on the front,
                Node and Python services behind them. I care about fast loads,
                tidy APIs, and interfaces that stay out of the way.
              </p>

              {/* CTAs */}
              <div className="animate-rise delay-3 mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={onContact} className="group">
                  Let&apos;s connect
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>

                <Button variant="outline" size="lg" asChild>
                  <a href="/resume.pdf" download>
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </Button>

                <span className="mono-ui ml-1 hidden text-[11px] text-muted-foreground/70 sm:inline">
                  pdf · one page
                </span>
              </div>

              {/* facts */}
              <dl className="animate-rise delay-4 mt-10 max-w-lg border-t border-border pt-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                  {facts.map((fact) => (
                    <div
                      key={fact.term}
                      className="flex items-baseline justify-between gap-4 sm:block"
                    >
                      <dt className="label text-muted-foreground/70">{fact.term}</dt>
                      <dd className="mono-ui text-[11.5px] leading-relaxed text-foreground/80 sm:mt-2">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </dl>

              {/* socials */}
              <div className="animate-rise delay-4 mt-8 flex flex-wrap items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="mono-ui group inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    {social.icon}
                    {social.label}
                    <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>

            {/* right: terminal panel */}
            <div className="animate-rise delay-3 lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-panel">
                <div className="flex h-8 items-center gap-2 border-b border-border px-3.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="mono-ui text-[11px] text-foreground/80">
                    srinivas@portfolio
                  </span>
                  <span className="mono-ui ml-auto text-[10px] text-muted-foreground">zsh</span>
                </div>

                <div className="mono-ui space-y-1 p-4 text-[12.5px] leading-[1.7]">
                  <p>
                    <span className="text-primary">~</span>
                    <span className="text-muted-foreground"> $ </span>
                    <span className="text-foreground">whoami</span>
                  </p>
                  <p className="text-muted-foreground">srinivas k s · full-stack developer</p>

                  <p className="pt-2">
                    <span className="text-primary">~</span>
                    <span className="text-muted-foreground"> $ </span>
                    <span className="text-foreground">ls projects/</span>
                  </p>
                  <p className="text-muted-foreground">
                    NammaMedic&nbsp;&nbsp;BugSmith&nbsp;&nbsp;pdf_chatbot
                  </p>

                  <p className="pt-2">
                    <span className="text-primary">~</span>
                    <span className="text-muted-foreground"> $ </span>
                    <span className="text-foreground">cat stack.json</span>
                  </p>
                  <pre className="whitespace-pre text-[11.5px] leading-[1.75] text-muted-foreground">
{`{
  frontend:  ["react", "tailwind"],
  backend:   ["node", "python"],
  databases: ["mongodb", "mysql"],
  tooling:   ["docker", "vercel"]
}`}
                  </pre>

                  <p className="pt-2">
                    <span className="text-primary">~</span>
                    <span className="text-muted-foreground"> $ </span>
                    <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-pulse bg-foreground/70" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
