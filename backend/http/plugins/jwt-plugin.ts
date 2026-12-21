import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";
import jwt from "@fastify/jwt";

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

    app.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
        try {
            await request.jwtVerify();
        } catch (error) {
            reply.status(401).send({ message: 'Unauthorized' });
        }
    });
};

export const jwtPlugin = fp(plugin, { name: 'jwt' });