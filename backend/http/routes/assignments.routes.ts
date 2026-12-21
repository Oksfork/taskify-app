import type { FastifyInstance } from "fastify";
import * as AssignmentsController from "../controllers/assignments.controller.ts";

export async function assignmentRoutes(app: FastifyInstance){
    app
    .post('/assignments', { preHandler: [app.authenticate] }, AssignmentsController.postCreateAssignment)
    .delete('/assignments', { preHandler: [app.authenticate] }, AssignmentsController.deleteAssignment)
}
