import { Project } from "@/types";
import Link from "next/link";

type ProjectCardProps = { project: Project };

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  IN_PROGRESS: "bg-amber-50 text-amber-800 ring-amber-600/20",
  COMPLETED: "bg-sky-50 text-sky-700 ring-sky-600/20",
  ARCHIVED: "bg-zinc-100 text-zinc-600 ring-zinc-500/20",
};

function ProjectSummaryCard({ project }: { project: Project }) {
  const badgeClass =
    statusStyles[project.status?.toUpperCase() ?? ""] ??
    "bg-zinc-100 text-zinc-700 ring-zinc-500/20";
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group mx-auto my-6 max-w-xl rounded-xl boarder boarder-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:boarder-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="">
        <Link href={`/projects/${project.id}/`} >
        <h2 className="">Project : {project.title}</h2>
        </Link>
        <p>Status : {project.status}</p>
        <span>
          Description : {project.description && <p>{project.description}</p>}
        </span>
      </div>
    </article>
  );
}
