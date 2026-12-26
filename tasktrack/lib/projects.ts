import { connectDB } from "@/lib/db";
import { connection } from "next/server";
import { ProjectModel } from "@/models/Project";
import { Project } from "@/types";
import { isValidObjectId } from "mongoose";

export async function getProjects(): Promise<Project[]> {
  await connection();
  await connectDB();

  const docs = await ProjectModel.find().sort({ createdAt: -1 }).lean();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    status: doc.status,
    description: doc.description ?? undefined,
    dueDate: doc.dueDate ?? undefined,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }));
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  if (!isValidObjectId(id)) {
    return undefined;
  }
  await connection();
  await connectDB();
  const doc = await ProjectModel.findById(id).lean();

  if (!doc) {
    return undefined;
  }

  return{
    id: doc._id.toString(),
    title: doc.title,
    status: doc.status,
    description: doc.description ?? undefined,
    dueDate: doc.dueDate ?? undefined,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}
