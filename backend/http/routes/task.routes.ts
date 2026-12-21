import type { FastifyInstance } from "fastify";
import * as TaskController from "../controllers/task.controller.ts";

export async function taskRoutes(app: FastifyInstance){
    app
    .post('/tasks', { preHandler: [app.authenticate] },  TaskController.postInsertTask)
    .get('/tasks/:id', { preHandler: [app.authenticate] },  TaskController.getTaskById)
    .get('/tasks/project/:project_id', TaskController.getTasksByProjectId)
    .put('/tasks/:id', { preHandler: [app.authenticate] },  TaskController.putUpdateTask)
    .delete('/tasks/:id', { preHandler: [app.authenticate] },  TaskController.deleteTask);
}