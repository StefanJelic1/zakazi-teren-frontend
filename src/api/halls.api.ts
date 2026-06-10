import { apiClient } from './client';

export interface Hall {
  id: number;
  name: string;
  location: string;
  price_per_hour: number;
  capacity?: number;
  description?: string;
}

export interface CreateHallInput {
  name: string;
  location: string;
  price_per_hour: number;
  capacity?: number;
  description?: string;
}

export interface UpdateHallInput {
  name?: string;
  location?: string;
  price_per_hour?: number;
  capacity?: number;
  description?: string;
}

export const hallsApi = {
  getAll: () => apiClient.get<Hall[]>('/halls').then((r) => r.data),

  getById: (id: number) => apiClient.get<Hall>(`/halls/${id}`).then((r) => r.data),

  adminCreate: (data: CreateHallInput) =>
    apiClient.post<Hall>('/admin/halls', data).then((r) => r.data),

  adminPatch: (id: number, data: UpdateHallInput) =>
    apiClient.patch<Hall>(`/admin/halls/${id}`, data).then((r) => r.data),

  // Ispravljeno: brisanje ne vraća podatke, pa eksplicitno vraćamo void
  adminDelete: (id: number): Promise<void> =>
    apiClient.delete(`/admin/halls/${id}`).then(() => undefined),
};