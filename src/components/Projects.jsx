import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import SectionHeading from "./SectionHeading"
import { Github, ExternalLink, Star, GitFork, ArrowUpRight } from "lucide-react"

const GITHUB_USERNAME = "Srinivas-2410"

/**
 * Raw npm names make poor labels (`@prisma/client`, `@hookform/resolvers`).
 * Only packages in this map are shown, so the tag row stays readable.
 */
const TECH_LABELS = {
  react: "React",
  "react-dom": "React",
  "react-native": "React Native",
  next: "Next.js",
  nuxt: "Nuxt",
  vue: "Vue",
  svelte: "Svelte",
  "@sveltejs/kit": "SvelteKit",
  angular: "Angular",
  express: "Express",
  fastify: "Fastify",
  koa: "Koa",
  flask: "Flask",
  django: "Django",
  fastapi: "FastAPI",
  streamlit: "Streamlit",
  mongoose: "Mongoose",
  mongodb: "MongoDB",
  mysql: "MySQL",
  mysql2: "MySQL",
  pg: "Postgres",
  prisma: "Prisma",
  "@prisma/client": "Prisma",
  axios: "Axios",
  tailwindcss: "Tailwind",
  vite: "Vite",
  typescript: "TypeScript",
  expo: "Expo",
  three: "Three.js",
  "@react-three/fiber": "Three.js",
  "framer-motion": "Framer Motion",
  zod: "Zod",
  "react-router-dom": "React Router",
  "socket.io": "Socket.IO",
  "socket.io-client": "Socket.IO",
  "chart.js": "Chart.js",
  "react-chartjs-2": "Chart.js",
  firebase: "Firebase",
  "@supabase/supabase-js": "Supabase",
  "openai": "OpenAI",
  "langchain": "LangChain",
}

function normalizeTech(deps = {}) {
  const out = []
  for (const dep of Object.keys(deps)) {
    const label = TECH_LABELS[dep]
    if (label && !out.includes(label)) out.push(label)
  }
  return out
}

function ProjectSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-14" />
      </div>
      <Skeleton className="mt-4 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-4/5" />
      <div className="mt-5 flex gap-2">
        <Skeleton className="h-5 w-14" />
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-12" />
      </div>
      <div className="mt-5 flex gap-2 border-t border-border pt-4">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  )
}

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
        )
        if (!response.ok) throw new Error("Failed to fetch repositories")
        const data = await response.json()

        const reposWithTech = await Promise.all(
          data.map(async (repo) => {
            try {
              const pkgResponse = await fetch(
                `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo.name}/main/package.json`
              )
              if (pkgResponse.ok) {
                const pkgData = await pkgResponse.json()
                const technologies = normalizeTech(pkgData.dependencies || {})
                return { ...repo, technologies }
              }
            } catch {
              // no package.json in this repo
            }
            return repo
          })
        )

        setRepos(reposWithTech)
      } catch (err) {
        setError("Could not fetch repositories.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  return (
    <section className="container flex min-h-[calc(100vh-120px)] max-w-6xl flex-col justify-center py-10 sm:py-14">
      <SectionHeading
        index="03"
        label="projects"
        title="Selected work"
        description="Pulled live from GitHub — recent public repositories, the stack each one uses, and where to find it."
        actions={
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mono-ui group inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            view all
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        }
      />

      {loading && (
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[...Array(6)].map((_, index) => (
            <ProjectSkeleton key={index} />
          ))}
        </div>
      )}

      {error && !loading && (
        <p className="mono-ui mt-10 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-[12px] text-destructive">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {repos.map((repo, index) => (
            <article
              key={repo.id}
              className="group relative flex flex-col rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:border-border-strong hover:shadow-plivo"
            >
              {/* header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-baseline gap-2.5">
                  <span className="mono-ui text-[10px] tabular-nums text-muted-foreground/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="truncate text-[15px] font-medium text-foreground">
                    {repo.name}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3 text-muted-foreground/70">
                  {repo.stargazers_count > 0 && (
                    <span className="mono-ui inline-flex items-center gap-1 text-[11px] tabular-nums">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                  )}
                  {repo.forks_count > 0 && (
                    <span className="mono-ui inline-flex items-center gap-1 text-[11px] tabular-nums">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  )}
                </div>
              </div>

              {/* description */}
              <p className="mt-3 line-clamp-2 min-h-[2.75rem] text-[13.5px] leading-relaxed text-muted-foreground">
                {repo.description || "No description provided."}
              </p>

              {/* stack */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {repo.technologies
                  ?.slice(0, 4)
                  .map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                {repo.technologies?.length > 4 && (
                  <Badge variant="secondary">+{repo.technologies.length - 4}</Badge>
                )}
                {!repo.technologies && repo.language && (
                  <Badge variant="outline">{repo.language}</Badge>
                )}
              </div>

              {/* actions */}
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => window.open(repo.html_url, "_blank", "noopener")}
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </Button>

                {repo.homepage && (
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => window.open(repo.homepage, "_blank", "noopener")}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live demo
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
