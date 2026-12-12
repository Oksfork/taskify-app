import type { PoolClient } from "pg";
import type { MembershipInput } from "../types/membership.ts";

export async function insertMembership(pool: PoolClient, membership: MembershipInput){
    const { rows } = await pool.query<{id: number}>(`INSERT INTO projects_x_users (project_id, user_id) VALUES ($1, $2) RETURNING project_id, user_id`, [membership.project_id, membership.user_id]);
    const membershipData = rows[0];
    if(!membershipData){
        throw new Error('Cannot create membership');
    }
    return membershipData;
}

export async function getMembershipByProjectIdAndUserId(pool: PoolClient, membership: MembershipInput){
    const { rows } = await pool.query<MembershipInput>(`SELECT project_id, user_id FROM projects_x_users WHERE project_id = $1 AND user_id = $2 AND deleted_at IS NULL`, [membership.project_id, membership.user_id]);
    const membershipData = rows[0];
    if(!membershipData){
        return null;
    }
    return membershipData;
}

export async function deleteMembership(pool: PoolClient, membership: MembershipInput){
    const { rows } = await pool.query<{id: number}>(`UPDATE projects_x_users SET deleted_at = NOW() WHERE project_id = $1 AND user_id = $2 RETURNING project_id, user_id`, [membership.project_id, membership.user_id]);
    const membershipData = rows[0];
    if(!membershipData){
        throw new Error('Membership not found');
    }
    return membershipData;
}

export async function reincorporateMembership(pool: PoolClient, membership: MembershipInput){
    const { rows } = await pool.query<{id: number}>(`UPDATE projects_x_users SET deleted_at = NULL WHERE project_id = $1 AND user_id = $2 RETURNING project_id, user_id`, [membership.project_id, membership.user_id]);
    const membershipData = rows[0];
    if(!membershipData){
        throw new Error('Membership not found');
    }
    return membershipData;
}
