import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import SectionHeading from "./SectionHeading"
import { Send, Mail, ArrowUpRight, Check, AlertCircle } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

const links = [
  {
    label: "Email",
    value: "srinivasks@gmail.com",
    href: "mailto:srinivasks@gmail.com",
    icon: <Mail className="h-3.5 w-3.5" />,
  },
  {
    label: "GitHub",
    value: "Srinivas-2410",
    href: "https://github.com/Srinivas-2410",
    icon: <FaGithub className="h-3.5 w-3.5" />,
  },
  {
    label: "LinkedIn",
    value: "srinivas-k-s",
    href: "https://linkedin.com/in/srinivas-k-s",
    icon: <FaLinkedin className="h-3.5 w-3.5" />,
  },
]

export default function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })

      if (res.ok) {
        setFields({ name: "", email: "", message: "" })
        setStatus({ type: "success", message: "Message sent — thanks, I'll reply soon." })
      } else {
        const errorData = await res.json().catch(() => ({}))
        setStatus({
          type: "error",
          message: errorData.error || "Something went wrong. Please try again.",
        })
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message
          ? `Could not send: ${error.message}`
          : "Could not send the message. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const set = (key) => (e) => setFields({ ...fields, [key]: e.target.value })

  return (
    <section className="container flex min-h-[calc(100vh-120px)] max-w-5xl flex-col justify-center py-10 sm:py-14">
      <SectionHeading
        index="05"
        label="contact"
        title="Let's build something"
        description="Open to full-stack work, collaborations, and interesting problems. The form goes straight to my inbox."
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* left: direct links */}
        <div className="lg:col-span-5">
          <div className="rounded-lg border border-border">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-surface ${
                  index > 0 ? "border-t border-border" : ""
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="text-muted-foreground transition-colors group-hover:text-foreground">
                    {link.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="label block text-muted-foreground/70">
                      {link.label}
                    </span>
                    <span className="mono-ui mt-1.5 block truncate text-[12.5px] text-foreground">
                      {link.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            ))}
          </div>

          <p className="mono-ui mt-4 text-[11px] text-muted-foreground/60">
            email goes to the same inbox as the form
          </p>
        </div>

        {/* right: form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-border bg-surface/60 p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label mb-2 block text-muted-foreground">
                  name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={fields.name}
                  onChange={set("name")}
                  autoComplete="name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="label mb-2 block text-muted-foreground">
                  email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@domain.com"
                  value={fields.email}
                  onChange={set("email")}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="label mb-2 block text-muted-foreground">
                message
              </label>
              <Textarea
                id="message"
                placeholder="What are you working on?"
                value={fields.message}
                onChange={set("message")}
                required
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? (
                  "Sending…"
                ) : (
                  <>
                    Send message
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </Button>

              {status && (
                <p
                  role="status"
                  className={`mono-ui inline-flex items-center gap-1.5 text-[11px] ${
                    status.type === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"
                  }`}
                >
                  {status.type === "success" ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <AlertCircle className="h-3 w-3" />
                  )}
                  {status.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
