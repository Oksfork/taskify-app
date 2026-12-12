import type { FastifyReply, FastifyRequest } from "fastify";
import * as MembershipsService from '../../services/membership.service.ts';
import type { MembershipInput } from "../../types/membership.ts";

export async function postCreateMembership(request: FastifyRequest, reply: FastifyReply){
    const { project_id, user_id } = request.body as MembershipInput;
    const { inserted_membership } = await MembershipsService.insertMembership({ project_id, user_id });
    return reply.status(201).send(inserted_membership);
}

export async function getMembershipByProjectIdAndUserId(request: FastifyRequest, reply: FastifyReply){
    const { project_id, user_id } = request.params as MembershipInput;
    const { found_membership } = await MembershipsService.getMembershipByProjectIdAndUserId({ project_id, user_id });
    return reply.status(200).send(found_membership);
}

export async function deleteMembership(request: FastifyRequest, reply: FastifyReply){
    const { project_id, user_id } = request.params as MembershipInput;
    const { deleted_membership } = await MembershipsService.deleteMembership({ project_id, user_id });
    return reply.status(200).send(deleted_membership);
}