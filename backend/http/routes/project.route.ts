import type { FastifyInstance } from "fastify";
import * as ProjectController from '../controllers/project.controller.ts';

export async function projectRoutes(app: FastifyInstance) {
    app.post('/projects', ProjectController.postCreateProject);
    app.get('/projects', ProjectController.getAllProjects);
    app.get('/projects/:id', ProjectController.getProjectById);
    app.put('/projects/:id', ProjectController.putUpdateProject);
    app.delete('/projects/:id', ProjectController.deleteProject);
}