import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Menu, Sun, Moon, Mail, ChevronUp, ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Resume from "./components/Resume"
import Contact from "./components/Contact"

export default function App() {
  const [activeSection, setActiveSection] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light")

  const goTo = (index) => {
    setActiveSection(index)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const sections = [
    { name: "About", component: <About onContact={() => goTo(4)} /> },
    { name: "Skills", component: <Skills /> },
    { name: "Projects", component: <Projects /> },
    { name: "Resume", component: <Resume /> },
    { name: "Contact", component: <Contact /> },
  ]

  const socialLinks = [
    { icon: <FaGithub className="h-4 w-4" />, url: "https://github.com/Srinivas-2410", label: "GitHub" },
    { icon: <FaLinkedin className="h-4 w-4" />, url: "https://linkedin.com/in/srinivas-k-s", label: "LinkedIn" },
    { icon: <Mail className="h-4 w-4" />, url: "mailto:srinivasks@gmail.com", label: "Email" },
  ]

  const MobileDrawer = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border pb-5">
        <Avatar className="h-10 w-10 border border-border">
          <AvatarImage src="/image.png" alt="Srinivas K S" />
          <AvatarFallback className="mono-ui text-[11px]">SK</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium">Srinivas K S</h3>
          <p className="mono-ui truncate text-[11px] text-muted-foreground">
            full-stack developer
          </p>
        </div>
      </div>

      <nav className="mt-4 flex flex-col">
        {sections.map((section, index) => (
          <button
            key={section.name}
            onClick={() => goTo(index)}
            className={cn(
              "flex items-center justify-between border-b border-border/60 py-3.5 text-left transition-colors",
              activeSection === index
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="text-[15px]">{section.name}</span>
            <span className="mono-ui text-[10px] tabular-nums text-muted-foreground/60">
              {String(index + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-8">
        <p className="label mb-3 text-muted-foreground">connect</p>
        <div className="flex gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
          isScrolled
            ? "border-border bg-background/85 backdrop-blur-xl"
            : "border-transparent bg-background/60 backdrop-blur-md"
        )}
      >
        <div className="container flex h-[60px] items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[19rem] border-border bg-background p-6">
                <MobileDrawer />
              </SheetContent>
            </Sheet>

            <button
              onClick={() => goTo(0)}
              className="group flex items-center gap-2.5"
              aria-label="Srinivas K S — home"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-foreground text-background">
                <span className="mono-ui text-[11px] font-semibold leading-none">s</span>
              </span>
              <span className="font-sora text-[15px] tracking-[-0.02em] text-foreground">
                Srinivas K S
              </span>
            </button>
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Sections">
            {sections.map((section, index) => (
              <span key={section.name} className="flex items-center gap-1.5">
                {index > 0 && (
                  <span className="mono-ui select-none text-[12px] text-border" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  onClick={() => goTo(index)}
                  aria-current={activeSection === index ? "page" : undefined}
                  className={cn(
                    "mono-ui text-[12.5px] transition-colors duration-150",
                    activeSection === index
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {section.name}
                </button>
              </span>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>

            <Button
              onClick={() => goTo(4)}
              className="hidden sm:inline-flex"
              aria-label="Go to contact"
            >
              Get in touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 pt-[60px]">
        <div key={activeSection} className="animate-rise">
          {sections[activeSection].component}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="mono-ui text-[11px] text-muted-foreground">
            © 2026 Srinivas K S
          </p>
          <p className="mono-ui text-[11px] text-muted-foreground/70">
            built with react · vite · tailwind
          </p>
          <a
            href="https://github.com/Srinivas-2410/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="mono-ui group inline-flex items-center gap-1 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            source
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </footer>

      {/* Scroll to top */}
      <Button
        variant="outline"
        size="icon"
        aria-label="Scroll to top"
        className={cn(
          "fixed bottom-6 right-6 z-40 bg-background/80 shadow-plivo backdrop-blur transition-all duration-300",
          isScrolled
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp className="h-4 w-4" />
      </Button>
    </div>
  )
}
