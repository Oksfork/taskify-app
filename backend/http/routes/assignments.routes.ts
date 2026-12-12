import type { FastifyInstance } from "fastify";
import * as AssignmentsController from "../controllers/assignments.controller.ts";

export async function assignmentRoutes(app: FastifyInstance){
    app
    .post('/assignments', AssignmentsController.postCreateAssignment)
    .delete('/assignments', AssignmentsController.deleteAssignment)
}
