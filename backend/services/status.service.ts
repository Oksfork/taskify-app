import { withTransaction } from "../infra/db/transaction.ts";
import * as StatusesRepository from '../repositories/status.repository.ts';

export async function getActiveStatuses(){
    const statuses = await withTransaction(async (pool) => {
        return await StatusesRepository.getActiveStatuses(pool);
    });
    return {
        statuses
    }
}