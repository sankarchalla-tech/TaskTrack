export type ProjectStatus = "COMPLETED" | "IN_PROGRESS" | "PENDING" | "ACTIVE"

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE"

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH"

export type Project = {
    id: string;
    title: string;
    status: ProjectStatus;
    dueDate?: Date;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

export type Task = {
    id: string;
    projectId: string;
    title: string;
    priority: TaskPriority;
    dueDate?: Date;
    status: TaskStatus;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}


const task01 : Task = {
    id: "01",
    projectId: "p-01",
    title: "testing Task",
    priority: "LOW",
    dueDate: new Date('2027-02-01'),
    status: "IN_PROGRESS",
    description: "Desc",
    createdAt: new Date(),
    updatedAt: new Date('2027-01-01'),
}

const SampleProject : Project = {
    id: "p-01",
    title: "Project001",
    status:"PENDING",
    dueDate: new Date(),
    description:"",
    createdAt: new Date(),
    updatedAt: new Date()
} 