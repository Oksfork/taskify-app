import path from "node:path";
import fs from "node:fs";

export function getMigrationsFiles() {
    const currentPath = process.cwd();
    const migrationsDir = path.join(currentPath, 'db', 'scripts');
    const files = fs.readdirSync(migrationsDir).filter(file => file.endsWith('.sql'));

    return files.sort((a, b) => {
        const aNumber = parseInt(a.match(/\d+/)?.[0] ?? '0');
        const bNumber = parseInt(b.match(/\d+/)?.[0] ?? '0');
        return aNumber - bNumber;
    });
}
