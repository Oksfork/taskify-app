import type { FastifyInstance } from "fastify";
import * as TaskController from "../controllers/task.controller.ts";

export async function taskRoutes(app: FastifyInstance){
    app
    .post('/tasks', TaskController.postInsertTask)
    .get('/tasks/:id', TaskController.getTaskById)
    .get('/tasks/project/:project_id', TaskController.getTasksByProjectId)
    .put('/tasks/:id', TaskController.putUpdateTask)
    .delete('/tasks/:id', TaskController.deleteTask);
}