import { buildApp } from "./app.ts";
import { closePool } from "./infra/db/pool.ts";

async function main(){
    const app = await buildApp();

    try {
        await app.listen({ port: 8001, host: '0.0.0.0' });
    } catch (error) {
        app.log.error(error);
        await closePool();
        process.exit(1);
    }
}

main();