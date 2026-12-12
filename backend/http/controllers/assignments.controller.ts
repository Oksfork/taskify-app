import type { FastifyReply, FastifyRequest } from "fastify";
import * as AssignmentService from "../../services/assignments.service.ts";
import type { AssignmentInput } from "../../types/assignment.ts";

export async function postCreateAssignment(req: FastifyRequest, res: FastifyReply){
    const { change_by, ...assign } = req.body as AssignmentInput & { change_by: number };
    const { assignment } = await AssignmentService.createAssignment(assign, change_by);
    return res.status(201).send(assignment);
}

export async function deleteAssignment(req: FastifyRequest, res: FastifyReply){
    const { change_by, ...assign } = req.body as AssignmentInput & { change_by: number };
    const { assignment } = await AssignmentService.removeAssignment(assign, change_by);
    return res.status(200).send(assignment);
}