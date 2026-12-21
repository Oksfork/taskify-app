import type { FastifyReply, FastifyRequest } from "fastify";
import * as TaskService from "../../services/task.service.ts";
import type { TaskInput } from "../../types/task.ts";

export async function postInsertTask(request: FastifyRequest, reply: FastifyReply){
    const taskInput = request.body as TaskInput;
    const changeBy = Number(request.user.sub);
    const taskData = await TaskService.createTask(taskInput, changeBy);
    return reply.status(201).send(taskData);
}

export async function getTaskById(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const taskData = await TaskService.getTaskById(parseInt(id));
    return reply.status(200).send(taskData);
}

export async function getTasksByProjectId(request: FastifyRequest, reply: FastifyReply){
    const { project_id } = request.params as { project_id: number };
    const tasksData = await TaskService.getTasksByProjectId(project_id);
    return reply.status(200).send(tasksData);
}

export async function putUpdateTask(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const taskInput = request.body as TaskInput;
    const changeBy = Number(request.user.sub);
    const taskData = await TaskService.updateTask(parseInt(id), taskInput, changeBy);
    return reply.status(200).send(taskData);
}

export async function deleteTask(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const changeBy = Number(request.user.sub);
    const taskData = await TaskService.deleteTask(parseInt(id), changeBy);
    return reply.status(200).send(taskData);
}