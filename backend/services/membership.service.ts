import { withTransaction } from "../infra/db/transaction.ts";
import type { MembershipInput } from "../types/membership.ts";
import * as MembershipsRepository from '../repositories/membership.repository.ts';

export async function insertMembership(input: MembershipInput){
    const membership = await withTransaction(async (pool) => {
        return await MembershipsRepository.insertMembership(pool, input);
    });
    return {
        membership
    }
}

export async function getMembershipByProjectIdAndUserId(project_id: number, user_id: number){
    const membership = await withTransaction(async (pool) => {
        return await MembershipsRepository.getMembershipByProjectIdAndUserId(pool, project_id, user_id);
    });
    return {
        membership
    }
}

export async function deleteMembership(id: number){
    const membership = await withTransaction(async (pool) => {
        return await MembershipsRepository.deleteMembership(pool, id);
    });
    return {
        membership
    }
}