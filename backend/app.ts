import fastify from "fastify";
import { registerRoutes } from "./http/routes/index.ts";
import jwt from "@fastify/jwt";
import { jwtPlugin } from "./http/plugins/jwt-plugin.ts";

export async function buildApp(){
    const app = fastify({
        logger: {
            level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
        }
    });

    await app.register(jwtPlugin);
    await registerRoutes(app);

    return app;
}