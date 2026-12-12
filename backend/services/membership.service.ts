import { withTransaction } from "../infra/db/transaction.ts";
import type { MembershipInput } from "../types/membership.ts";
import * as MembershipsRepository from '../repositories/membership.repository.ts';

export async function insertMembership(input: MembershipInput){
    const membership = await withTransaction(async (pool) => {
        const membershipExist = await MembershipsRepository.findMembershipByProjectIdAndUserId(pool, input);
        if(!membershipExist){
            return await MembershipsRepository.insertMembership(pool, input);
        }
        if(membershipExist.deleted_at){
            return await MembershipsRepository.reincorporateMembership(pool, input);
        }
        return {
            project_id: membershipExist.project_id,
            user_id: membershipExist.user_id,
        };
    });
    return {
        inserted_membership: membership
    }
}

export async function getMembershipByProjectIdAndUserId(membership: MembershipInput){
    const found_membership = await withTransaction(async (pool) => {
        return await MembershipsRepository.getMembershipByProjectIdAndUserId(pool, membership);
    });
    return {
        found_membership
    }
}

export async function deleteMembership(membership: MembershipInput){
    const deleted_membership = await withTransaction(async (pool) => {
        return await MembershipsRepository.deleteMembership(pool, membership);
    });
    return {
        deleted_membership
    }
}