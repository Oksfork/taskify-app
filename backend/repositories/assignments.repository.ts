import type { PoolClient } from "pg";
import type { AssignmentData, AssignmentInput } from "../types/assignment.ts";

export async function insertAssignment(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<{id: number}>(`INSERT INTO tasks_x_users (task_id, user_id) VALUES ($1, $2) RETURNING task_id, user_id`, [assignment.task_id, assignment.user_id]);
    const assignmentData = rows[0];
    if(!assignmentData){
        throw new Error('Cannot create assignment');
    }
    return assignmentData;
}

export async function findAssignmentById(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<AssignmentData>(`SELECT task_id, user_id, deleted_at FROM tasks_x_users WHERE task_id = $1 AND user_id = $2`, [assignment.task_id, assignment.user_id]);
    return rows[0] ?? null;
}

export async function removeAssignment(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<AssignmentData>(`UPDATE tasks_x_users SET deleted_at = NOW() WHERE task_id = $1 AND user_id = $2 RETURNING task_id, user_id`, [assignment.task_id, assignment.user_id]);
    const assignmentDeleted = rows[0];
    if(!assignmentDeleted){
        throw new Error('Cannot delete assignment');
    }
    return assignmentDeleted;
}

export async function reassignAssignment(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<AssignmentData>(`UPDATE tasks_x_users SET deleted_at = NULL WHERE task_id = $1 AND user_id = $2 RETURNING task_id, user_id`, [assignment.task_id, assignment.user_id]);
    const assignmentReassigned = rows[0];
    if(!assignmentReassigned){
        throw new Error('Cannot reassign assignment');
    }
    return assignmentReassigned;
}

export async function canAssignTask(pool: PoolClient, taskId: number, userId: number){
    const { rows } = await pool.query<{exists: boolean}>(`SELECT EXISTS(
    SELECT tasks.id
    FROM tasks
    JOIN projects_x_users
      ON projects_x_users.project_id = tasks.project_id
     AND projects_x_users.user_id = $2
    WHERE tasks.id = $1
      AND tasks.deleted_at IS NULL
      AND projects_x_users.deleted_at IS NULL
        )`, [taskId, userId]);
    const exists = rows[0].exists;
    return exists;
}