import { hashPassword } from '../infra/crypt/password.ts';
import { withTransaction } from '../infra/db/transaction.ts';
import * as UserRepository from '../repositories/users.repository.ts';
import type { UserInput } from '../types/user.ts';

export async function createUser(input: UserInput){
  const user = await withTransaction(async (pool) => {
    const user = await UserRepository.insetUser(pool, {
      ...input,
      password: await hashPassword(input.password),
    });
    return user;
  });

  return {
    user
  }
}

export async function getUserById(id: number){
  const user = await withTransaction(async (pool) => {
    return await UserRepository.getUserById(pool, id);
  });
  return user;
}

export async function getUserByEmail(email: string){
  const user = await withTransaction(async (pool) => {
    return await UserRepository.getUserByEmail(pool, email);
  });
  return user;
}

export async function updateUser(id: number, input: UserInput){
  const user = await withTransaction(async (pool) => {
    return await UserRepository.updateUser(pool, id, input);
  });
  return user;
}

export async function deleteUser(id: number){
  const user = await withTransaction(async (pool) => {
    return await UserRepository.deleteUser(pool, id);
  });
  return user;
}