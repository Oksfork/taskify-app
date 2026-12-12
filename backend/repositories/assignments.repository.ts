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
    const { rows } = await pool.query<AssignmentData>(`SELECT * FROM tasks_x_users WHERE task_id = $1 AND user_id = $2`, [assignment.task_id, assignment.user_id]);
    const assignmentData = rows[0];
    if(!assignmentData){
        return null;
    }
    return assignmentData;
}

export async function removeAssignment(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<AssignmentData>(`UPDATE tasks_x_users SET deleted_at = NOW() WHERE task_id = $1 AND user_id = $2 RETURNING task_id, user_id`, [assignment.task_id, assignment.user_id]);
    const assignmentDeleted = rows[0];
    if(!assignmentDeleted){
        throw new Error('Cannot delete assignment');
    }
    return assignmentDeleted;
}

export async function  reassignAssignment(pool: PoolClient, assignment: AssignmentInput){
    const { rows } = await pool.query<AssignmentData>(`UPDATE tasks_x_users SET deleted_at = NULL WHERE task_id = $1 AND user_id = $2 RETURNING task_id, user_id`, [assignment.task_id, assignment.user_id]);
    const assignmentReassigned = rows[0];
    if(!assignmentReassigned){
        throw new Error('Cannot reassign assignment');
    }
    return assignmentReassigned;
}