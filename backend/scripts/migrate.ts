import { closePool } from '../infra/db/pool.js';
import { applyMigrations } from './lib/apply-migrations.js';

applyMigrations()
    .then(async ({ appliedNow }) => {
        console.log(appliedNow.length === 0
            ? '[migrate] no pending migrations'
            : `[migrate] applied ${appliedNow.join(', ')}`);
        await closePool();
    })
    .catch(async (error: unknown) => {
        console.error(error);
        await closePool();
        process.exit(1);
    });
