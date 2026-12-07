import fs from "node:fs/promises";
import path from "node:path";
import { getPool } from "../../infra/db/pool.js";
import { getPendingMigrations } from "./get-pending-migrations.js";
import { createSchemaMigrationTable } from "./table-migration-lib.js";
import { withTransaction } from "../../infra/db/transaction.js";

export async function applyMigrations() {
    await createSchemaMigrationTable();
    const pendingMigrations = await getPendingMigrations();
    const skipped: string[] = [];
    const appliedNow: string[] = [];
    
    try {
        for (const mFile of pendingMigrations) {
            const sql = await fs.readFile(mFile, 'utf8');

            await withTransaction(async (client) => {
                await client.query(sql);
                await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [path.basename(mFile)]);
            });
            appliedNow.push(mFile);
        }
    } catch (error) {
        throw error;
    }

    return { skipped, appliedNow };
}