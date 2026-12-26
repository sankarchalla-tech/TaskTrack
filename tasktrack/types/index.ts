export type ProjectStatus = "COMPLETED" | "IN_PROGRESS" | "PENDING";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  dueDate?: Date;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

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
};

export type ProjectFormState = {
  error?: string;
  errors?: {
    title?: string[];
    description?: string[];
    status?: string[];
    dueDate?: Date;
  };
  values?: {
    title: string;
    description: string;
    status: ProjectStatus;
    dueDate: string;
  };
};

export type ProjectFormValues = {
  title: string;
  description: string;
  status: ProjectStatus;
  dueDate: string;
};
