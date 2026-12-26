// import { projects } from "@/lib/data";
import { Project,ProjectStatus } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectById } from "@/lib/projects";

const statusStyles: Record<ProjectStatus, string> = {
//   ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  IN_PROGRESS: "bg-amber-50 text-amber-800 ring-amber-600/20",
  COMPLETED: "bg-sky-50 text-sky-700 ring-sky-600/20",
  PENDING: "bg-zinc-100 text-zinc-600 ring-zinc-500/20",
};

async function ProjectDetailsPage({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const searchedProject: Project | undefined = await getProjectById(id)

  if (!searchedProject) {
    notFound();
  }

  const badgeClass =
    statusStyles[searchedProject?.status] ??
    "bg-zinc-100 text-zinc-700 ring-zinc-500/20";

  const formattedDueDate = searchedProject?.dueDate
    ? new Date(searchedProject.dueDate).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <section className="mx-auto my-6 max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Project Details
          </p>
          <h1 className="mt-1 break-words text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {searchedProject.title}
          </h1>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${badgeClass}`}
        >
          {searchedProject.status}
        </span>
      </div>

      <dl className="mt-5 grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <dt className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Description
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {searchedProject.description || (
              <span className="italic text-zinc-400">
                No description provided.
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Due Date
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
            {formattedDueDate ?? (
              <span className="italic font-normal text-zinc-400">
                No due date
              </span>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 ">
        <Link
          href="/projects"
          className="group inlne-flex w-fit item-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover-bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          >
            &larr;
          </span>
          <span>Back to projects</span>
        </Link>
      </div>
    </section>
  );
}

export default ProjectDetailsPage;
