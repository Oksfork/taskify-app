import type { PoolClient } from "pg";
import type { ProjectInput } from "../types/project.ts";

export async function insertProject(pool: PoolClient, project: ProjectInput){
    const  { rows } = await pool.query<{id: number}>(`INSERT INTO projects (name) VALUES ($1) RETURNING id`, [project.name]);
    const projectData = rows[0];
    if(!projectData){
        throw new Error('Cannot create project');
    }
    return projectData
}

export async function getAllProjects(pool: PoolClient){
    const { rows } = await pool.query<{id: number, name: string}>(`SELECT id, name FROM projects WHERE deleted_at IS NULL`);
    return rows;
}

export async function getProjectById(pool: PoolClient, id: number){
    const { rows } = await pool.query<{id: number, name: string}>(`SELECT id, name FROM projects WHERE id = $1 AND deleted_at IS NULL`, [id]);
    const projectData = rows[0];
    if(!projectData){
        throw new Error('Project not found');
    }
    return projectData;
}

export async function updateProject(pool: PoolClient, id: number, project: ProjectInput){
    const { rows } = await pool.query<{id: number, name: string}>(`UPDATE projects SET name = $1 WHERE id = $2 RETURNING id, name`, [project.name, id]);
    const projectData = rows[0];
    if(!projectData){
        throw new Error('Project not found');
    }
    return projectData;
}

export async function deleteProject(pool: PoolClient, id: number){
    const { rows } = await pool.query<{id: number, name: string}>(`UPDATE projects SET deleted_at = NOW() WHERE id = $1 RETURNING id, name`, [id]);
    const projectData = rows[0];
    if(!projectData){
        throw new Error('Project not found');
    }
    return projectData;
}