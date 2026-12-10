import type { PoolClient } from "pg";
import type { Status } from "../types/status.ts";

export async function getActiveStatuses(pool: PoolClient){
    const { rows } = await pool.query<Status>(`SELECT id, description, code FROM status WHERE is_active = TRUE`);
    return rows;
}