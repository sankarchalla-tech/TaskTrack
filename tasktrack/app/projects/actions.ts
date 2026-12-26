'use server';

import { ProjectFormValues } from '@/types/index'
import { connectDB } from '@/lib/db';
import { ProjectModel } from '@/models/Project';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export default async function createProject(values: ProjectFormValues) {
    const { title, description, status, dueDate } = values;
    await connectDB()
    await ProjectModel.create({
        title,
        description: description || undefined,
        status,
        dueDate: dueDate || undefined,
    });

    revalidatePath("/projects");
    redirect('/projects');
}