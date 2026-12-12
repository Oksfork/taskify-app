import type { PoolClient } from "pg";
import type { TaskData, TaskInput, TaskRecord } from "../types/task.ts";

export async function insertTask(pool: PoolClient, task: TaskInput){
    const { rows } = await pool.query<{id: number}>(`INSERT INTO tasks (project_id, title, description, status_id, is_priority, position, due_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`, [task.project_id, task.title, task.description, task.status_id, task.is_priority, task.position, task.due_date]);
    const taskData = rows[0];
    if(!taskData){
        throw new Error('Cannot create task');
    }
    return taskData;
}

export async function findTaskById(pool: PoolClient, id: number){
    const { rows } = await pool.query<TaskRecord>(`SELECT * FROM tasks WHERE id = $1 AND deleted_at IS NULL`, [id]);
    const taskData = rows[0];
    if(!taskData){
        throw new Error('Task not found');
    }
    return taskData;
}

export async function findTasksByProjectId(pool: PoolClient, projectId: number){
    const { rows } = await pool.query<TaskData>(`SELECT * FROM tasks WHERE project_id = $1 AND deleted_at IS NULL`, [projectId]);
    return rows;
}

export async function updateTask(pool: PoolClient, id: number, task: TaskInput){
    const { rows } = await pool.query<{id: number}>(`UPDATE tasks SET project_id = $1, title = $2, description = $3, is_priority = $4, position = $5, due_date = $6 WHERE id = $7 RETURNING id`, [task.project_id, task.title, task.description, task.is_priority, task.position, task.due_date, id]);
    const taskUpdated = rows[0];
    if(!taskUpdated){
        throw new Error('Cannot update task');
    }
    return taskUpdated;
}

export async function updateTaskStatus(pool: PoolClient, id: number, statusId: number){
    const { rows } = await pool.query<{id: number}>(`UPDATE tasks SET status_id = $1 WHERE id = $2 RETURNING id`, [statusId, id]);
    const taskUpdated = rows[0];
    if(!taskUpdated){
        throw new Error('Cannot update task');
    }
    return taskUpdated;
}

export async function deleteTask(pool: PoolClient, id: number){
    const { rows } = await pool.query<{id: number}>(`UPDATE tasks SET deleted_at = NOW() WHERE id = $1 RETURNING id`, [id]);
    const taskDeleted = rows[0];
    if(!taskDeleted){
        throw new Error('Cannot delete task');
    }
    return taskDeleted;
}