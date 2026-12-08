import { getMigrationsFiles, migrationName } from './get-migrations-files.ts';
import { listExecutedMigrations } from './list-executed-migrations.ts';

export async function getPendingMigrations(): Promise<string[]> {
    const executedMigrations = await listExecutedMigrations();
    return getMigrationsFiles().filter((file) => !executedMigrations.has(migrationName(file)));
}
