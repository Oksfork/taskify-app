import type { ProjectData } from "./project.ts";
import type { StatusData } from "./status.ts";
import type { UserBoard } from "./user.ts";

export type TaskInput = {
    project_id: number;
    title: string;
    description: string;
    status_id: number; 
    is_priority: boolean;
    position: number;
    due_date: Date;
}

export type TaskRecord = {
    id: number;
    project_id: number;
    title: string;
    description: string;
    status_id: number;
    is_priority: boolean;
    position: number;
    due_date: Date;
}

export type TaskData = {
    project: ProjectData;
    title: string;
    description: string;
    status: StatusData; 
    is_priority: boolean;
    position: number;
    due_date: Date;
}

export type TaskWithAssignedUsersRecord = {
    id: number;
    title: string;
    description: string;
    status_code: string;
    is_priority: boolean;
    position: number;
    due_date: Date;
    user_id: number;
    email: string;
    name: string;
}

export type BoardTask = {
    id: number,
    title: string,
    description: string,
    status_code: string,
    is_priority: boolean,
    position: number,
    due_date: Date,
    assignees: UserBoard[]
}