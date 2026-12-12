import { withTransaction } from "../infra/db/transaction.ts";
import type { TaskInput, TaskRecord } from "../types/task.ts";
import * as TaskRepository from "../repositories/task.repository.ts";
import { insertTaskHistory } from "../repositories/task-history.repository.ts";

function requireChangeBy(changeBy: number){
    if(!Number.isInteger(changeBy)){
        throw new Error('change_by is required');
    }
}

function sameDate(left: Date | string, right: Date | string){
    return new Date(left).toISOString().slice(0, 10) === new Date(right).toISOString().slice(0, 10);
}

function fieldsChanged(current: TaskRecord, task: TaskInput){
    return current.project_id !== Number(task.project_id)
        || current.title !== task.title
        || current.description !== task.description
        || current.is_priority !== task.is_priority
        || current.position !== Number(task.position)
        || !sameDate(current.due_date, task.due_date);
}

export async function createTask(task: TaskInput, changeBy: number){
    requireChangeBy(changeBy);
    const taskData = await withTransaction(async (pool) => {
        const created = await TaskRepository.insertTask(pool, task);
        await insertTaskHistory(pool, {
            taskId: created.id,
            action: 'created',
            oldValues: null,
            newValues: task,
            changeBy,
        });
        return created;
    })
    return {
        task: taskData
    }
}

export async function getTaskById(id: number){
    const taskData = await withTransaction(async (pool) => {
        return await TaskRepository.findTaskById(pool, id);
    })
    return {
        task: taskData
    }
}

export async function getTasksByProjectId(projectId: number){
    const tasksData = await withTransaction(async (pool) => {
        return await TaskRepository.findTasksByProjectId(pool, projectId);
    })
    return {
        tasks: tasksData
    }
}

export async function updateTask(id: number, task: TaskInput, changeBy: number){
    requireChangeBy(changeBy);
    const result = await withTransaction(async (pool) => {
        const current = await TaskRepository.findTaskById(pool, id);
        const changes: string[] = [];

        if(current.status_id !== Number(task.status_id)){
            await TaskRepository.updateTaskStatus(pool, id, task.status_id);
            await insertTaskHistory(pool, {
                taskId: id,
                action: 'status_changed',
                oldValues: { status_id: current.status_id },
                newValues: { status_id: task.status_id },
                changeBy,
            });
            changes.push('status_changed');
        }

        if(fieldsChanged(current, task)){
            await TaskRepository.updateTask(pool, id, task);
            await insertTaskHistory(pool, {
                taskId: id,
                action: 'updated',
                oldValues: {
                    project_id: current.project_id,
                    title: current.title,
                    description: current.description,
                    is_priority: current.is_priority,
                    position: current.position,
                    due_date: current.due_date,
                },
                newValues: {
                    project_id: task.project_id,
                    title: task.title,
                    description: task.description,
                    is_priority: task.is_priority,
                    position: task.position,
                    due_date: task.due_date,
                },
                changeBy,
            });
            changes.push('updated');
        }

        return {
            task: { id },
            changes,
        };
    })
    return result;
}

export async function deleteTask(id: number, changeBy: number){
    requireChangeBy(changeBy);
    const taskData = await withTransaction(async (pool) => {
        const deleted = await TaskRepository.deleteTask(pool, id);
        await insertTaskHistory(pool, {
            taskId: id,
            action: 'deleted',
            oldValues: { deleted_at: null },
            newValues: { id },
            changeBy,
        });
        return deleted;
    })
    return {
        task: taskData
    }
}
