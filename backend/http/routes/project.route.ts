import type { FastifyInstance } from "fastify";
import * as ProjectController from '../controllers/project.controller.ts';

export async function projectRoutes(app: FastifyInstance) {
    app.post('/projects', { preHandler: [app.authenticate] }, ProjectController.postCreateProject);
    app.get('/projects', { preHandler: [app.authenticate] }, ProjectController.getAllProjects);
    app.get('/projects/:id', { preHandler: [app.authenticate] }, ProjectController.getProjectById);
    app.put('/projects/:id', { preHandler: [app.authenticate] }, ProjectController.putUpdateProject);
    app.delete('/projects/:id', { preHandler: [app.authenticate] }, ProjectController.deleteProject);
    app.get('/projects/:id/board', { preHandler: [app.authenticate] }, ProjectController.getProjectBoard);
    app.get('/projects/my-projects', { preHandler: [app.authenticate] }, ProjectController.getProjectsIAmMemberOf);
}