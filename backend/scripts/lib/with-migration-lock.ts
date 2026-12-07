import type { PoolClient } from 'pg';
import { getPool } from '../../infra/db/pool.js';

const LOCK_NAME = 'taskify-migrations';

export async function withMigrationLock<T>(fn: () => Promise<T>): Promise<T> {
    const client = await getPool().connect();
    try {
        await lock(client);
        return await fn();
    } finally {
        try {
            await unlock(client);
        } finally {
            client.release();
        }
    }
}

function lock(client: PoolClient): Promise<unknown> {
    return client.query('SELECT pg_advisory_lock(hashtext($1))', [LOCK_NAME]);
}

function unlock(client: PoolClient): Promise<unknown> {
    return client.query('SELECT pg_advisory_unlock(hashtext($1))', [LOCK_NAME]);
}
