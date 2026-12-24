  import { Project } from "@/types"
  
  export const projects: Project[] = [
  {
    id: "001",
    title: "TaskTrack",
    status: "IN_PROGRESS",
    dueDate: new Date("2027-01-31"),
    description: "A project and task tracker built with Next.js and MongoDB.",
    createdAt: new Date("2026-12-20"),
    updatedAt: new Date("2026-12-24"),
  },
  {
    id: "002",
    title: "Expense Tracker",
    status: "PENDING",
    description: "Track daily expenses and view monthly summaries.",
    createdAt: new Date("2026-12-22"),
    updatedAt: new Date("2026-12-22"),
  },
  {
    id: "003",
    title: "Portfolio Website",
    status: "COMPLETED",
    dueDate: new Date("2026-12-15"),
    createdAt: new Date("2026-11-01"),
    updatedAt: new Date("2026-12-14"),
  },
];