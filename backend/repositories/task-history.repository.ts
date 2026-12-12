import type { PoolClient } from "pg";

export async function insertTaskHistory(
    pool: PoolClient,
    entry: {
        taskId: number;
        action: string;
        oldValues: unknown;
        newValues: unknown;
        changeBy: number;
    }
){
    const { rows } = await pool.query<{ id: number }>(
        `INSERT INTO task_audit_logs (task_id, action_id, old_values, new_values, change_by)
         SELECT $1, audit_actions.id, $2::jsonb, $3::jsonb, $4
         FROM audit_actions
         WHERE audit_actions.name = $5
         RETURNING task_audit_logs.id`,
        [
            entry.taskId,
            JSON.stringify(entry.oldValues),
            JSON.stringify(entry.newValues),
            entry.changeBy,
            entry.action,
        ]
    );
    const history = rows[0];
    if(!history){
        throw new Error(`Unknown audit action ${entry.action}`);
    }
    return history;
}
