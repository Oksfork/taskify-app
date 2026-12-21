import type { FastifyReply, FastifyRequest } from "fastify";
import * as StatusService from '../../services/status.service.ts';

export async function getActiveStatuses(_request: FastifyRequest, reply: FastifyReply){
    const { statuses } = await StatusService.getActiveStatuses();
    return reply.status(200).send(statuses);
}