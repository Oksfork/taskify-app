import { getPool } from "../../infra/db/pool.js";

export async function listExecutedMigrations() {
    const pool = getPool();
    const client = await pool.connect();
    try {
        const { rows } = await client.query<{name: string}>('SELECT name FROM schema_migrations');
        const setRows = new Set(rows.map(row => row.name));
        return setRows;
    } catch (error) {
        throw error;
    } finally {
        client.release();
    }
}
