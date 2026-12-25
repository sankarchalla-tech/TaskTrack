import mongoose from "mongoose";
import { connectDB } from "../lib/db";
import { ProjectModel } from "../models/Project";
import { TaskModel } from "../models/Task";

async function seed() {
  await connectDB();

  // Deletes ALL projects and tasks. Use only with practice data.
  await TaskModel.deleteMany({});
  await ProjectModel.deleteMany({});

  // TODO 1: create one project with ProjectModel.create({...})
  const project = await ProjectModel.create({
    title: "TaskTrack",
    description: "A project and task tracker built with Next.js and MongoDB.",
    status: "PENDING",
    dueDate: new Date("2027-01-31T00:00:00.000Z"),
  });
  
  // TODO 2: create two tasks, using the project's _id as projectId
  const createdTasks = await TaskModel.insertMany([
    {
      title: "Design categories schema",
      status: "TODO",
      priority: "HIGH",
      projectId: project._id,
    },
    {
      title: "Build monthly summary chart",
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      projectId: project._id,
    },
  ]);

  // TODO 3: log how many tasks you created
  console.log(`Created project "${project.title}" (${project._id}) and ${createdTasks.length} tasks.`);

  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});