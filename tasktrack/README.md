## Getting started 

1. Clone the repository
git clone https://github.com/Sankarchalla-tech/TaskTrack.git
cd TaskTrack

2. Install dependencies
npm install

3. Configure environment variables
Create .env.local and add your MongoDB Atlas connection string:
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/tasktrack?retryWrites=true&w=majority

4. Run the development server
npm run dev



# TaskTrack
A full-stack project and task tracking web app built with Next.js, TypeScript, and MongoDB Atlas.

## Features (v1)
Create, view, and organize projects on a dashboard and /projects list.

View a project detail page (/projects/[id]) with its associated tasks.

Create tasks with title, priority (LOW, MEDIUM, HIGH), and optional due date.

Update task status (TODO, IN_PROGRESS, DONE) and delete tasks with server-side validation.

Streaming loading states and route revalidation after mutations.

## Planned Features
Edit existing projects and task details (title, priority, due date).

Filter and search tasks by status, priority, or keyword.

Authentication and per-user project ownership.

Activity history and due-date reminders.

## Tech Stack
Frontend & Framework: React, Next.js (App Router)

Language: TypeScript, Zod, Tanstack

Database & ODM: MongoDB, MongoDB Atlas, Mongoose

Styling: Tailwind CSS

Version Control: Git & GitHub (HTTPS + Git Credential Manager)