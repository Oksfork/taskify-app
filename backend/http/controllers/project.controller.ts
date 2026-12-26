import type { FastifyRequest, FastifyReply } from 'fastify';
import * as ProjectsService from '../../services/project.service.ts';

export async function postCreateProject(request: FastifyRequest, reply: FastifyReply){
    const { name } = request.body as { name: string };
    const { project } = await ProjectsService.insertProject({ name });
    return reply.status(201).send(project);
}

export async function getAllProjects(_request: FastifyRequest, reply: FastifyReply){
    const { projects } = await ProjectsService.getAllProjects();
    return reply.status(200).send(projects);
}

export async function getProjectById(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const { project } = await ProjectsService.getProjectById(Number(id));
    return reply.status(200).send(project);
}

export async function putUpdateProject(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const { name } = request.body as { name: string };
    const { project } = await ProjectsService.updateProject(Number(id), { name });
    return reply.status(200).send(project);
}

export async function deleteProject(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const { project } = await ProjectsService.deleteProject(Number(id));
    return reply.status(200).send(project);
}

export async function getProjectBoard(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: string };
    const { board } = await ProjectsService.getProjectBoard(Number(id));
    return reply.status(200).send(board);
}

export async function getProjectsIAmMemberOf(request: FastifyRequest, reply: FastifyReply){
    const userId = request.user.sub;
    const { projects } = await ProjectsService.getProjectsIAmMemberOf(Number(userId));
    return reply.status(200).send(projects);
}