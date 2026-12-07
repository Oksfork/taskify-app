import fs from 'node:fs/promises';
import { withTransaction } from '../../infra/db/transaction.js';
import { getPendingMigrations } from './get-pending-migrations.js';
import { migrationName } from './get-migrations-files.js';
import { createSchemaMigrationTable } from './table-migration-lib.js';
import { withMigrationLock } from './with-migration-lock.js';

export async function applyMigrations(): Promise<{ appliedNow: string[] }> {
    return withMigrationLock(async () => {
        await createSchemaMigrationTable();
        const pendingMigrations = await getPendingMigrations();
        const appliedNow: string[] = [];

        for (const file of pendingMigrations) {
            const name = migrationName(file);
            log(`applying ${name}`);
            try {
                const sql = await fs.readFile(file, 'utf8');
                await withTransaction(async (client) => {
                    await client.query(sql);
                    await client.query(
                        'INSERT INTO schema_migrations (name) VALUES ($1)',
                        [name],
                    );
                });
            } catch (error) {
                throw new Error(`Migration ${name} failed`, { cause: error });
            }
            log(`applied ${name}`);
            appliedNow.push(name);
        }

        return { appliedNow };
    });
}

function log(message: string): void {
    console.log(`[migrate] ${message}`);
}
