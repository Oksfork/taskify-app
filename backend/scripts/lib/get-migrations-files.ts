import fs from 'node:fs';
import path from 'node:path';

const MIGRATION_FILENAME = /^[0-9]{3}_[a-z0-9_]+\.sql$/;

export function migrationsDirectory(): string {
    return path.resolve(import.meta.dirname, '../../../db/scripts');
}

export function migrationName(filePath: string): string {
    return path.basename(filePath);
}

export function getMigrationsFiles(): string[] {
    const directory = migrationsDirectory();
    const entries = fs.readdirSync(directory);
    const invalid = entries.filter((entry) => {
        return path.extname(entry) === '.sql' && !MIGRATION_FILENAME.test(entry);
    });

    if (invalid.length > 0) {
        throw new Error(
            `Invalid migration filename: ${invalid.join(', ')}. Expected NNN_NAME.sql`,
        );
    }

    return entries
        .filter((entry) => MIGRATION_FILENAME.test(entry))
        .sort()
        .map((entry) => path.join(directory, entry));
}
