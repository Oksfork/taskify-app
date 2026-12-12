import { withTransaction } from "../infra/db/transaction.ts";
import type { AssignmentInput } from "../types/assignment.ts";
import * as AssignmentsRepository from "../repositories/assignments.repository.ts";

export async function createAssignment(assignment: AssignmentInput){
    
        const assignmentExist = await withTransaction(async (pool) => {
            return await AssignmentsRepository.findAssignmentById(pool, assignment);
        })

        if(assignmentExist){
          const reassignedAssignment = await withTransaction(async (pool) => {
            return await AssignmentsRepository.reassignAssignment(pool, assignment);
          })
          return {
            reassigned_assignment: reassignedAssignment
          }
        }

        const assignmentData = await withTransaction(async (pool) => {
            return await AssignmentsRepository.insertAssignment(pool, assignment);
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

export async function removeAssignment(assignment: AssignmentInput){
    const assignmentData = await withTransaction(async (pool) => {
        return await AssignmentsRepository.removeAssignment(pool, assignment);
    })
    return {
        assignment: assignmentData
    }
}