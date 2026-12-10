import fastify from "fastify";
import { registerRoutes } from "./http/routes/index.ts";

export async function buildApp(){
    const app = fastify({
        logger: {
            level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
        }
    });

    await registerRoutes(app);

    return app;
}