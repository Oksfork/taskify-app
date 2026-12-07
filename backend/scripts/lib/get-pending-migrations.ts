import path from "node:path";
import { getMigrationsFiles } from "./get-migrations-files.js";
import { listExecutedMigrations } from "./list-executed-migrations.js";

export async function getPendingMigrations() {
    const executedMigrations = await listExecutedMigrations();
    const migrationsFiles = getMigrationsFiles();
    return migrationsFiles.filter(file => !executedMigrations.has(path.basename(file)));
}