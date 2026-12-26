import type { PoolClient } from "pg";
import type { ProjectInput, ProjectRecord } from "../types/project.ts";
import type { TaskRecord, TaskWithAssignedUsersRecord } from "../types/task.ts";
import type { UserData } from "../types/user.ts";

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

export async function getProjectTasks(pool: PoolClient, id: number) {
    const { rows } = await pool.query<TaskRecord>(`SELECT id, project_id, title, description, status_id, is_priority, position, due_date FROM tasks WHERE project_id = $1 AND deleted_at IS NULL`, [id]);
    return rows;
}

export async function getProjectUsers(pool: PoolClient, id: number) {
    const { rows } = await pool.query<UserData>(`SELECT id, email, name, deleted_at FROM users WHERE id IN (SELECT user_id FROM projects_x_users WHERE project_id = $1 AND deleted_at IS NULL)`, [id]);
    return rows;
}

export async function getMyProjects(pool: PoolClient, id: number){
    const { rows } = await pool.query<Array<ProjectRecord>>(`
        SELECT p.id, p.name, p.created_at 
        FROM projects p
        JOIN projects_x_users pxu ON pxu.project_id = p.id
        WHERE pxu.user_id = $1 AND p.deleted_at IS NULL
    `, [id]);
    return rows;
}

export async function getProjectTaskWithAssignedUsers(pool: PoolClient, id: number) {
    const { rows } = await pool.query<TaskWithAssignedUsersRecord>(`
       SELECT t.id, t.title, t.description, s.code AS status_code,
       t.is_priority, t.position, t.due_date,
       u.id AS user_id
FROM tasks t
JOIN status s ON s.id = t.status_id
LEFT JOIN tasks_x_users txu
  ON txu.task_id = t.id
 AND txu.deleted_at IS NULL
LEFT JOIN users u ON u.id = txu.user_id
WHERE t.project_id = $1
  AND t.deleted_at IS NULL
ORDER BY t.position DESC
        `, [id]);
    return rows;
}
