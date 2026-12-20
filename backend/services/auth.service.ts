import { comparePassword } from "../infra/crypt/password.ts";
import { withTransaction } from "../infra/db/transaction.ts";
import * as UsersRepository from "../repositories/users.repository.ts";
import type { BasicLoginData } from "../types/auth.ts";
import type { UserData } from "../types/user.ts";

export async function userExists(email: string){
    const user = await withTransaction(async (pool) => {
        return await UsersRepository.isEmailInUse(pool, email);
    });
    if(!user){
        return { isValid: false };
    }
    return { isValid: true };
}

export async function login(email: string, password: string): Promise<BasicLoginData> {
    return await withTransaction(async (pool) => {
        const emailInUse = await UsersRepository.isEmailInUse(pool, email);

        if(!emailInUse){
            return { user: null, error: 'Email not found' };
        }

        const user: UserData = await UsersRepository.getUserLogin(pool, email);

        const passwordValid = await comparePassword(password, user.password_hash);

        if(!passwordValid){
            return { user: null, error: 'Invalid password' };
        }

        return { user: {
            id: user.id,
            email: user.email,
            name: user.name,
            created_at: user.created_at,
        }, error: null };
    });
}