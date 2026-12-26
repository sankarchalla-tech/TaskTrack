import z from "zod";


export const formSchema = z.object({
  title: z.string().trim().min(1, "Enter a valid Title"),
  description: z.string(),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]),
  dueDate: z.string(),
});

export type ProjectFormValues = z.infer<typeof formSchema>;