import type { FastifyInstance } from "fastify";
import { userRoutes } from "./user.routes.ts";
import { projectRoutes } from "./project.route.ts";
import { membershipRoutes } from "./membership.route.ts";
import { statusRoutes } from "./status.route.ts";
import { taskRoutes } from "./task.routes.ts";
import { assignmentRoutes } from "./assignments.routes.ts";
import { authRoutes } from "./auth.routes.ts";

export async function registerRoutes(app: FastifyInstance){
    await app.register(authRoutes, { prefix: '/api/auth' });
    await app.register(userRoutes, { prefix: '/api' });
    await app.register(projectRoutes, { prefix: '/api' });
    await app.register(membershipRoutes, { prefix: '/api' });
    await app.register(statusRoutes, { prefix: '/api' });
    await app.register(taskRoutes, { prefix: '/api' });
    await app.register(assignmentRoutes, { prefix: '/api' });
}