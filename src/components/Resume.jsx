import { Button } from "@/components/ui/button"
import CornerFrame from "./CornerFrame"
import { FileText, Download, ArrowUpRight } from "lucide-react"

export default function Resume() {
  return (
    <section className="container flex min-h-[calc(100vh-120px)] max-w-4xl flex-col justify-center py-10 sm:py-14">
      <div className="relative overflow-hidden rounded-lg border border-border bg-background px-5 py-14 text-center sm:px-10 sm:py-20">
        <CornerFrame />

        <div className="animate-rise">
          <div className="flex items-center justify-center gap-3">
            <span className="mono-ui text-[11px] tabular-nums text-muted-foreground/70">04</span>
            <span className="h-px w-5 bg-border" />
            <span className="label text-muted-foreground">resume</span>
            <span className="h-px w-5 bg-border" />
          </div>

          <h2 className="mt-6 text-[2rem] leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[2.75rem]">
            The one-page version
          </h2>

          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Everything above, condensed — experience, projects, and the stack,
            formatted to be readable in about ninety seconds.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="group w-full sm:w-auto">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="h-4 w-4" />
                View resume
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <a href="/resume.pdf" download>
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </Button>
          </div>

          <p className="mono-ui mt-6 text-[11px] text-muted-foreground/60">
            pdf · single page
          </p>
        </div>
      </div>
    </section>
  )
}
