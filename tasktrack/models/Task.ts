import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

type TaskDocument = InferSchemaType<typeof taskSchema>;

const taskSchema = new Schema(
    {
        projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true, index: true },
        title : { type : String, required: true, trim: true},
        description : { type : String},
        status : { type : String, enum: ["TODO", "IN_PROGRESS", "DONE"], required: true, default: "TODO"},
        priority : { type : String, enum: ["LOW","MEDIUM","HIGH"], default: "LOW"},
        dueDate : { type : Date},
    },
    { timestamps : true},
);

export const TaskModel = (models.Task as Model<TaskDocument>) || model("Task", taskSchema);