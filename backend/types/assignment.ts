export type AssignmentInput = {
    task_id: number;
    user_id: number;
}

export type AssignmentData = {
    id: number;
    task_id: number;
    user_id: number;
    created_at: Date;
    updated_at: Date;
    deleted_at: Date | null;
}