import { FastifyInstance } from "fastify";
import { userRoutes } from "./user.routes.ts";
import { projectRoutes } from "./project.route.ts";
import { membershipRoutes } from "./membership.route.ts";

export async function registerRoutes(app: FastifyInstance){
    await app.register(userRoutes, { prefix: '/api' });
    await app.register(projectRoutes, { prefix: '/api' });
    await app.register(membershipRoutes, { prefix: '/api' });
}