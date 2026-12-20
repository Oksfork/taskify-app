import type { UserAuth } from "./user.ts";

export type LoginBody = {
    email: string;
    password: string;
}

export type AuthResponse = {
    user: UserAuth | null;
    token: string | null;
    error: string | null;
}

export type BasicLoginData = {
    user: UserAuth | null;
    error: string | null;
}