"use client";

import { useForm } from "@tanstack/react-form";
import createProject from '@/app/projects/actions'
import { formSchema, type ProjectFormValues } from '@/lib/validations'
import z from "zod";
import { useState} from 'react'

const defaultValues: ProjectFormValues = {
   title: "",
      description: "",
      status: "PENDING" as z.infer<typeof formSchema>["status"],
      dueDate: "",
}

export default function ProjectForm() {

  const [serverError, setServerError] = useState("");

  const { Field, handleSubmit } = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
     const result = await createProject(value);
      if(result?.error) setServerError(result.error);
    },
    validators: {
      onSubmit: formSchema,
    },
  });

  return (
    <form
      onSubmit={ (e) => {
        e.preventDefault();
         handleSubmit();
      }}
      className="mx-auto max-w-xl space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 mt-6 shadow-sm "
    >
      <Field name="title">
        {(field) => (
          <div>
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id={field.name}
              value={field.state.value ?? ""}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="e.g. Expense Tracker"
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:ring-zinc-800"
            />
            {field.state.meta.errors?.[0] && (
              <p className="mt-1 text-xs text-red-600">
                {String(field.state.meta.errors[0].message)}
              </p>
            )}
          </div>
        )}
      </Field>

      <Field name="description">
        {(field) => (
          <div>
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Description
            </label>
            <input
              id={field.name}
              value={field.state.value ?? ""}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="description"
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm- text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:ring-zinc-800"
            />
          </div>
        )}
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="status">
          {(field) => (
            <div className="">
              <label
                htmlFor={field.name}
                className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
              >
                Status
              </label>
              <select
                id={field.name}
                value={field.state.value ?? "PENDING"}
                onChange={(e) =>
                  field.handleChange(e.target.value as z.infer<typeof formSchema>["status"])
                }
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:ring-zinc-800"
              >
                <option value="PENDING">Pending</option>
                <option value="ACTIVE">Active</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
              {field.state.meta.errors?.[0] && (
                <p className="mt-1 text-xs text-red-600">
                  {String(field.state.meta.errors[0])}
                </p>
              )}
            </div>
          )}
        </Field>

        <Field name="dueDate">
          {(field) => (
            <div className="">
              <label
                htmlFor={field.name}
                className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
              >
                Due Date
              </label>
              <input
                id={field.name}
                type="date"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="dueDate"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:ring-zinc-800"
              />
            </div>
          )}
        </Field>
      </div>

      <div className="flex justify-end pt-2">
        {serverError && <p>{serverError}</p>}
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
