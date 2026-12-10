import type { FastifyReply, FastifyRequest } from "fastify";
import * as MembershipsService from '../../services/membership.service.ts';
import type { MembershipInput } from "../../types/membership.ts";

export async function postCreateMembership(request: FastifyRequest, reply: FastifyReply){
    const { project_id, user_id } = request.body as MembershipInput;
    const { membership } = await MembershipsService.insertMembership({ project_id, user_id });
    return reply.status(201).send(membership);
}

export async function getMembershipByProjectIdAndUserId(request: FastifyRequest, reply: FastifyReply){
    const { project_id, user_id } = request.params as MembershipInput;
    const { membership } = await MembershipsService.getMembershipByProjectIdAndUserId(Number(project_id), Number(user_id));
    return reply.status(200).send(membership);
}

export async function deleteMembership(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.params as { id: number };
    const { membership } = await MembershipsService.deleteMembership(Number(id));
    return reply.status(200).send(membership);
}