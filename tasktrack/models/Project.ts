import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

type ProjectDocumet = InferSchemaType<typeof projectSchema>;

const projectSchema = new Schema(
    {
        title : { type : String, required: true, trim: true},
        description : { type : String},
        status : { type : String, enum: ["COMPLETED", "IN_PROGRESS", "PENDING"], required: true, default: "PENDING"},
        dueDate : { type : Date},
    },
    { timestamps : true},
);

export const ProjectModel = (models.Project as Model<ProjectDocumet>) || model("Project", projectSchema);