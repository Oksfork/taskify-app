import type { FastifyInstance } from "fastify";
import * as StatusController from '../controllers/status.controller.ts';

export async function statusRoutes(app: FastifyInstance){
    app.get('/status', { preHandler: [app.authenticate] }, StatusController.getActiveStatuses);
}