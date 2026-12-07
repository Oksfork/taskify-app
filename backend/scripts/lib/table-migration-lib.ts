import { getPool } from "../../infra/db/pool.js";


export async function createSchemaMigrationTable() {
    const pool = getPool();
    const client = await pool.connect();
    try {
        await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT NOT NULL)');
    } catch (error) {
        throw error;
    } finally {
        client.release();
    }
}