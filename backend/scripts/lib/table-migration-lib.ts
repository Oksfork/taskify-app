import { withClient } from '../../infra/db/transaction.ts';

export async function createSchemaMigrationTable(): Promise<void> {
    await withClient(async (client) => {
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                name text NOT NULL,
                applied_at timestamptz NOT NULL DEFAULT now()
            )
        `);
        await client.query(`
            ALTER TABLE schema_migrations
            ADD COLUMN IF NOT EXISTS applied_at timestamptz NOT NULL DEFAULT now()
        `);
        await client.query(`
            CREATE UNIQUE INDEX IF NOT EXISTS schema_migrations_name_key
            ON schema_migrations (name)
        `);
    });
}
