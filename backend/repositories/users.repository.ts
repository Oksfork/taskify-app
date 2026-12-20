import type { PoolClient } from "pg";
import type { UserData } from "../types/user.ts";

export async function insetUser(
    pool: PoolClient,
    user: {
        email: string;
        password: string;
        name: string,
    }
){
    const { rows } = await pool.query<{ id: number }>(`INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id`, [user.email, user.password, user.name]);
    const userData = rows[0];
    if(!userData) {
        throw new Error('Failed to create user');
    }
    return userData;
}

export async function getUserById(
    pool: PoolClient,
    id: number
){
    const { rows } = await pool.query<{ id: number }>(`SELECT id, email, name FROM users WHERE id = $1 AND deleted_at IS NULL`, [id]);
    const userData = rows[0];
    if(!userData) {
        throw new Error('User not found');
    }
    return userData;
}

export async function getUserByEmail(
    pool: PoolClient,
    email: string
){
    const { rows } = await pool.query<{ id: number }>(`SELECT id, email, name FROM users WHERE email = $1 AND deleted_at IS NULL`, [email]);
    const userData = rows[0];
    if(!userData) {
        throw new Error('User not found');
    }
    return userData;
}

export async function updateUser(
    pool: PoolClient,
    id: number,
    user: {
        email: string;
        password: string;
        name: string;
    }
){
    const { rows } = await pool.query<{ id: number }>(`UPDATE users SET email = $1, password_hash = $2, name = $3 WHERE id = $4 RETURNING id`, [user.email, user.password, user.name, id]);
    const userData = rows[0];
    if(!userData) {
        throw new Error('Failed to update user');
    }
    return userData;
}

export async function deleteUser(
    pool: PoolClient,
    id: number
){
    const { rows } = await pool.query<{ id: number }>(`UPDATE users SET deleted_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id`, [id]);
    if(rows.length === 0) {
        throw new Error('Failed to delete user');
    }
    return rows[0];
}

export async function isEmailInUse(
    pool: PoolClient,
    email: string
){
    const { rows } = await pool.query<{ count: number }>(`SELECT COUNT(*) FROM users WHERE email = $1 AND deleted_at IS NULL`, [email]);
    return rows[0].count > 0 ? true : false;
}

export async function getUserLogin(
    pool: PoolClient,
    email: string,
){
    const { rows } = await pool.query<UserData>(`SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL`, [email]);
    const userData = rows[0];
    if(!userData) {
        throw new Error('User not found');
    }
    return userData;
}