import Link from "next/link"

function Navbar() {
  return (
    <nav>
        <span>TaskTrack</span>
        <div className="flex gap-4 items-center justify-between">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
        </div>
    </nav>
  )
}

export default Navbar
