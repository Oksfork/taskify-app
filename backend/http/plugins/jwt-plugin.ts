import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";
import jwt from "@fastify/jwt";
import { UnauthorizedError } from "../domain/errors.ts";

declare module 'fastify' {
    interface FastifyInstance {
        authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
    }
}

const plugin: FastifyPluginAsync = async (app) => {
    if(!process.env.JWT_SECRET){
        throw new Error('JWT_SECRET is not set');
    }

    if(!process.env.JWT_EXPIRES_IN){
        throw new Error('JWT_EXPIRES_IN is not set');
    }
    await app.register(jwt, {
        secret: process.env.JWT_SECRET,
        sign: {
            expiresIn: process.env.JWT_EXPIRES_IN,
        },
    })

    app.decorate('authenticate', async (request: FastifyRequest, _reply: FastifyReply) => {
        try {
            await request.jwtVerify();
        } catch {
            throw new UnauthorizedError('Unauthorized');
        }
    });
};

export const jwtPlugin = fp(plugin, { name: 'jwt' });