import { withClient } from '../../infra/db/transaction.ts';

export async function listExecutedMigrations(): Promise<Set<string>> {
    return withClient(async (client) => {
        const { rows } = await client.query<{ name: string }>('SELECT name FROM schema_migrations');
        return new Set(rows.map((row) => row.name));
    });
}
