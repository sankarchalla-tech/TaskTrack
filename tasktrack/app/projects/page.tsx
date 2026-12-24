import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

function Projectspage() {

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
        Projects
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Manage and open your active workspaces.
      </p>
    </div>
    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
      {projects.length} {projects.length === 1 ? "project" : "projects"}
    </span>
  </div>

  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map((item) => (
      <ProjectCard key={item.id} project={item} />
    ))}
  </div>
</div>
  )
}

export default Projectspage
