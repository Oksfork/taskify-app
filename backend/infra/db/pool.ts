import envSchema from 'env-schema';
import pg from 'pg';

const { Pool } = pg;

const schema = {
  type: 'object',
  properties: {
    DATABASE_URL: { type: 'string' },
  },
  required: ['DATABASE_URL'],
};

let pool: pg.Pool | null = null;

export function getPool(): pg.Pool {
  if (!pool) {
    const env = envSchema<{ DATABASE_URL: string }>({ schema, dotenv: true });
    pool = new Pool({
      connectionString: env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
  }
  return pool;
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
