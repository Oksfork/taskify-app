import { withTransaction } from "../infra/db/transaction.ts";
import type { AssignmentInput } from "../types/assignment.ts";
import * as AssignmentsRepository from "../repositories/assignments.repository.ts";
import { insertTaskHistory } from "../repositories/task-history.repository.ts";

function requireChangeBy(changeBy: number){
    if(!Number.isInteger(changeBy)){
        throw new Error('change_by is required');
    }
}

export async function createAssignment(assignment: AssignmentInput, changeBy: number){
    requireChangeBy(changeBy);
    const assignmentData = await withTransaction(async (pool) => {
        const canAssignTask = await AssignmentsRepository.canAssignTask(pool, assignment.task_id, assignment.user_id);
        if(!canAssignTask){
            throw new Error('User is not in project');
        }

        const assignmentExist = await AssignmentsRepository.findAssignmentById(pool, assignment);
        if(assignmentExist?.deleted_at){
            const reassigned = await AssignmentsRepository.reassignAssignment(pool, assignment);
            await insertTaskHistory(pool, {
                taskId: assignment.task_id,
                action: 'assigned',
                oldValues: { user_id: assignment.user_id, deleted_at: assignmentExist.deleted_at },
                newValues: { user_id: assignment.user_id, deleted_at: null },
                changeBy,
            });
            return reassigned;
        }
        if(assignmentExist){
            return assignmentExist;
        }

        const created = await AssignmentsRepository.insertAssignment(pool, assignment);
        await insertTaskHistory(pool, {
            taskId: assignment.task_id,
            action: 'assigned',
            oldValues: null,
            newValues: { user_id: assignment.user_id },
            changeBy,
        });
        return created;
    })

    return {
        assignment: assignmentData
    }
}

export async function findAssingment(assignment: AssignmentInput){
    const assignmentData = await withTransaction(async (pool) => {
        return await AssignmentsRepository.findAssignmentById(pool, assignment);
    })
    return {
        assignment: assignmentData
    }
}

export async function removeAssignment(assignment: AssignmentInput, changeBy: number){
    requireChangeBy(changeBy);
    const assignmentData = await withTransaction(async (pool) => {
        const removed = await AssignmentsRepository.removeAssignment(pool, assignment);
        await insertTaskHistory(pool, {
            taskId: assignment.task_id,
            action: 'unassigned',
            oldValues: { user_id: assignment.user_id, deleted_at: null },
            newValues: { user_id: assignment.user_id },
            changeBy,
        });
        return removed;
    })
    return {
        assignment: assignmentData
    }
}