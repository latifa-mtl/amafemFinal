export type Role = 'ADMIN' | 'USER';

export interface User {
    id?: number;
    firstName: string;
    lastName: string;
    username: string;
    password?: string;  // Optional in responses, required in requests
    createdAt?: string;
    role: Role;
}

export interface AuthResponse {
    token: string;
    user: User;
}
