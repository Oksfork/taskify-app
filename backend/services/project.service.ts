import { NotFoundError } from '../http/domain/errors.ts';
import { withTransaction } from '../infra/db/transaction.ts';
import * as ProjectsRepository from '../repositories/project.repository.ts';
import * as StatusRepository from '../repositories/status.repository.ts';
import type { ProjectInput } from "../types/project.ts";
import type { BoardTask } from '../types/task.ts';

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

export async function getProjectsIAmMemberOf(userId: number){
    const projects = await withTransaction(async (pool) => {
        return await ProjectsRepository.getProjectUsers(pool, userId);
    });
    return {
        projects
    }
}

export async function getProjectBoard(id: number){
    const board = await withTransaction(async (pool) => {

        const taskById = new Map<number, BoardTask>();
        const project = await ProjectsRepository.getProjectById(pool, id);
        const users = await ProjectsRepository.getProjectUsers(pool, id);
        const tasks = await ProjectsRepository.getProjectTaskWithAssignedUsers(pool, id);
        const statuses = await StatusRepository.getActiveStatuses(pool);

        
        for(const _t of tasks) {
           let task = taskById.get(_t.id);
           if(!task){
             task = {
                id: _t.id,
                title: _t.title,
                description: _t.description,
                status_code: _t.status_code,
                is_priority: _t.is_priority,
                position: _t.position,
                due_date: _t.due_date,
                assignees: []
             };
             taskById.set(task.id, task);
           }
           if(_t.user_id != null){
                const member = users.find((user) => user.id == _t.user_id);
                if(member){
                    task.assignees.push({  
                        id: member.id,
                        email: member.email,
                        name: member.name,
                    });
                }
           }
        }

        const columns = statuses.map((status) => {
            return {
                ...status,
                task: [...taskById.values()].filter((task) => task.status_code == status.code)
            }
        });

        if (!project || !users || !tasks || !statuses) {
            throw new NotFoundError('Project not found');
        }

        return {
            project,
            users,
            columns
        }
        
    });
    return {
        board
    }
}