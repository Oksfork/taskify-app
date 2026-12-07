import { getMigrationsFiles, migrationName } from './get-migrations-files.js';
import { listExecutedMigrations } from './list-executed-migrations.js';

export async function getPendingMigrations(): Promise<string[]> {
    const executedMigrations = await listExecutedMigrations();
    return getMigrationsFiles().filter((file) => !executedMigrations.has(migrationName(file)));
}
