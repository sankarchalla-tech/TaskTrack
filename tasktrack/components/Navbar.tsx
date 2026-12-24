import Link from "next/link"

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
  <nav
    aria-label="Primary"
    className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6"
  >
    <Link
      href="/"
      className="flex items-center gap-2 text-base font-semibold tracking-tight text-zinc-900 transition hover:opacity-80 dark:text-zinc-100"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
      <span>TaskTrack</span>
    </Link>

    <div className="flex items-center gap-1 sm:gap-2">
      <Link
        href="/"
        className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        Home
      </Link>
      <Link
        href="/projects"
        className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        Projects
      </Link>
    </div>
  </nav>
</header>
  )
}

export default Navbar
