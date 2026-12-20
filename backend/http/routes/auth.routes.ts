import type { FastifyInstance } from "fastify";
import { login } from "../controllers/auth.controller.ts";

export const authRoutes = async(app: FastifyInstance) => {
    app.post('/login', login);
}