import { api } from '@/lib/api';

export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    deleted_at: { Valid: boolean; Time: string } | null;
    created_at: string;
    updated_at: string;
}

export interface UsersResponse {
    data: User[];
    total: number;
    page: number;
    limit: number;
    total_active: number;
    total_archived: number;
}

export interface UserParams {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    status?: 'active' | 'archived' | 'all';
    sort_by?: string;
    order?: 'asc' | 'desc';
}

export const userService = {
    getUsers: async (params: UserParams = {}): Promise<UsersResponse> => {
        const res = await api.get('/users', { params });
        return res.data.data;
    },

    getUser: async (id: number): Promise<User> => {
        const res = await api.get(`/users/${id}`);
        return res.data.data;
    },

    createUser: async (data: { name: string; email: string; password: string; role: string }): Promise<User> => {
        const res = await api.post('/users', data);
        return res.data.data;
    },

    updateUser: async (id: number, data: { name?: string; email?: string; role?: string }): Promise<User> => {
        const res = await api.put(`/users/${id}`, data);
        return res.data.data;
    },

    deleteUser: async (id: number): Promise<void> => {
        await api.delete(`/users/${id}`);
    },

    restoreUser: async (id: number): Promise<void> => {
        await api.post(`/users/${id}/restore`);
    },

    permanentDeleteUser: async (id: number): Promise<void> => {
        await api.delete(`/users/${id}/permanent`);
    },
};

/** Returns true if the user has been soft-deleted (archived) */
export const isArchived = (u: User): boolean => {
    if (!u.deleted_at) return false;
    if (typeof u.deleted_at === 'object') return u.deleted_at.Valid;
    return true;
};
