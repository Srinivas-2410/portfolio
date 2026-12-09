import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SectionHeading from "./SectionHeading"
import { Code, Database, Cloud, FileCode2 } from "lucide-react"
import {
  FaReact,
  FaNode,
  FaPython,
  FaJava,
  FaGit,
  FaGithub,
  FaDocker,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa"
import { SiMongodb, SiMysql, SiVercel } from "react-icons/si"

const skillCategories = {
  frontend: {
    name: "Frontend",
    icon: <Code className="h-3.5 w-3.5" />,
    skills: [
      { name: "HTML", icon: <FaHtml5 className="h-5 w-5" /> },
      { name: "CSS", icon: <FaCss3Alt className="h-5 w-5" /> },
      { name: "JavaScript", icon: <FileCode2 className="h-5 w-5" /> },
      { name: "React", icon: <FaReact className="h-5 w-5" /> },
    ],
  },
  backend: {
    name: "Backend",
    icon: <Database className="h-3.5 w-3.5" />,
    skills: [
      { name: "Node.js", icon: <FaNode className="h-5 w-5" /> },
      { name: "Python", icon: <FaPython className="h-5 w-5" /> },
      { name: "Java", icon: <FaJava className="h-5 w-5" /> },
      { name: "MongoDB", icon: <SiMongodb className="h-5 w-5" /> },
      { name: "MySQL", icon: <SiMysql className="h-5 w-5" /> },
    ],
  },
  tools: {
    name: "Tools & DevOps",
    icon: <Cloud className="h-3.5 w-3.5" />,
    skills: [
      { name: "Git", icon: <FaGit className="h-5 w-5" /> },
      { name: "GitHub", icon: <FaGithub className="h-5 w-5" /> },
      { name: "Docker", icon: <FaDocker className="h-5 w-5" /> },
      { name: "Vercel", icon: <SiVercel className="h-5 w-5" /> },
    ],
  },
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend")

  return (
    <section className="container flex min-h-[calc(100vh-120px)] max-w-5xl flex-col justify-center py-10 sm:py-14">
      <SectionHeading
        index="02"
        label="skills"
        title="Tools I reach for"
        description="The stack I build with day to day — from markup and components through to databases and deploys."
      />

      <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mt-10">
        <TabsList className="grid h-11 w-full grid-cols-3 sm:w-auto sm:inline-grid">
          {Object.entries(skillCategories).map(([key, category]) => (
            <TabsTrigger key={key} value={key}>
              {category.icon}
              <span className="ml-1.5">{category.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(skillCategories).map(([key, category]) => (
          <TabsContent key={key} value={key}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {category.skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group flex flex-col rounded-lg border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-strong hover:bg-surface-2"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                      {skill.icon}
                    </span>
                    <span className="mono-ui text-[10px] tabular-nums text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="mt-6 block text-[13.5px] font-medium text-foreground">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>

            <p className="mono-ui mt-4 text-[11px] text-muted-foreground/60">
              {category.skills.length} tools · {category.name.toLowerCase()}
            </p>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
