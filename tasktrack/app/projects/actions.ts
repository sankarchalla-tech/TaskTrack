'use server';

import { formSchema,ProjectFormValues } from '@/lib/validations'
import { connectDB } from '@/lib/db';
import { ProjectModel } from '@/models/Project';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import z from 'zod'

export default async function createProject(values: ProjectFormValues) {
    const parsed = formSchema.safeParse(values);

    if(!parsed.success) {
        return {
            ok: false as const,
            error:parsed.error.issues[0]?.message ?? "Invalid project data.",
            fieldErrors: z.flattenError(parsed.error).fieldErrors
        }
    }
    const {title,description,status,dueDate} = parsed.data;
    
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