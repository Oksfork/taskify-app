import { withTransaction } from '../infra/db/transaction.ts';
import * as ProjectsRepository from '../repositories/project.repository.ts';
import type { ProjectInput } from "../types/project.ts";

export async function insertProject(input: ProjectInput){
    const project = await withTransaction(async (pool) => {
        return await ProjectsRepository.insertProject(pool, input);
    });
    return {
        project
    }
}

export async function getAllProjects(){
    const projects = await withTransaction(async (pool) => {
        return await ProjectsRepository.getAllProjects(pool);
    });
    return {
        projects
    }
}

export async function getProjectById(id: number){
    const project = await withTransaction(async (pool) => {
        return await ProjectsRepository.getProjectById(pool, id);
    });
    return {
        project
    }
}

export async function updateProject(id: number, input: ProjectInput){
    const project = await withTransaction(async (pool) => {
        return await ProjectsRepository.updateProject(pool, id, input);
    });
    return {
        project
    }
}

export async function deleteProject(id: number){
    const project = await withTransaction(async (pool) => {
        return await ProjectsRepository.deleteProject(pool, id);
    });
    return {
        project
    }
}