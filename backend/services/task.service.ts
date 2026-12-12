import { withTransaction } from "../infra/db/transaction.ts";
import type { TaskInput } from "../types/task.ts";
import * as TaskRepository from "../repositories/task.repository.ts";

export async function createTask(task: TaskInput){
    const taskData = await withTransaction(async (pool) => {
        return await TaskRepository.insertTask(pool, task);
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

export async function updateTask(id: number, task: TaskInput){
    const taskData = await withTransaction(async (pool) => {
        return await TaskRepository.updateTask(pool, id, task);
    })
    return {
        task: taskData
    }
}

export async function deleteTask(id: number){
    const taskData = await withTransaction(async (pool) => {
        return await TaskRepository.deleteTask(pool, id);
    })
    return {
        task: taskData
    }
}