export type UserInput = {
    email: string;
    password: string;
    name: string;
}

export type UserData = {
    id: number;
    email: string;
    name: string;
    password_hash: string;
    created_at: Date;
    updated_at: Date;
    deleted_at: Date | null;
}

export type UserBoard = {
    id: number;
    email: string;
    name: string;
}

export type UserAuth = {
    id: number;
    email: string;
    name: string;
    created_at: Date;
}