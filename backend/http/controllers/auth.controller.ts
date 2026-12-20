import type { FastifyRequest, FastifyReply } from "fastify";
import type { LoginBody } from "../../types/auth.ts";
import * as AuthService from "../../services/auth.service.ts";

export async function login(request: FastifyRequest, reply: FastifyReply) {
    const { email, password } = request.body as LoginBody;

    const authReponse = await AuthService.login(email, password);

    if(authReponse.error || !authReponse.user){
        return reply.status(401).send({ error: authReponse.error });
    }

    const accessToken = await reply.jwtSign({
        sub: authReponse.user.id,
        email: authReponse.user.email,
    });

    return reply.status(200).send({ 
        accessToken,
        user: {
            id: authReponse.user.id,
            email: authReponse.user.email,
            name: authReponse.user.name,
        },
    });
}