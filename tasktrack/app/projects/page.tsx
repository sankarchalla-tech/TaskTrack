import ProjectCard from "@/components/ProjectCard";
// import { projects } from "@/lib/data";
import Link from "next/link";
import { getProjects } from '@/lib/projects'

async function Projectspage() {
    const projects = await getProjects();

    // if(projects.length === 0) 
    // {
    //   return <p>No Projects yet.</p>
    // }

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
      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 ">
        <Link
          href="/projects/new/"
          className="group inlne-flex w-fit item-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover-bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          >
          </span>
          <span>New Project</span>
        </Link>
      </div>
    </div>
  );
}

export default Projectspage;
