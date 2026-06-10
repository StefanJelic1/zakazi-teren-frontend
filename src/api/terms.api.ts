import { apiClient } from './client';

export interface Term {
  term_id: number;
  hall_id: number;
  start_time: string;
  end_time: string;
  is_reserved: number;
  reservation_count: number;
}

export interface TermReservation {
  reservation_id: number;
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  status: string;
  reserved_at: string;
  cancelled_at: string | null;
}

export interface CreateTermInput {
  hall_id: number;
  start_time: string;
  end_time: string;
}

export const termsApi = {
  // 👇 USER
  list: () =>
    apiClient.get<Term[]>('/terms').then(r => r.data),

  getById: (id: number) =>
    apiClient.get<Term>(`/terms/${id}`).then(r => r.data),

  reserve: (id: number) =>
    apiClient.post(`/terms/${id}/reserve`).then(r => r.data),

  cancelReservation: (id: number) =>
    apiClient.delete(`/terms/${id}/reserve`).then(r => r.data),

  // 👇 ADMIN
  adminList: () =>
    apiClient.get<Term[]>('/terms/admin').then(r => r.data),

  adminCreate: (data: CreateTermInput) =>
    apiClient.post<Term>('/terms/admin', data).then(r => r.data),

  adminUpdate: (id: number, data: Partial<CreateTermInput>) =>
    apiClient.patch<Term>(`/terms/admin/${id}`, data).then(r => r.data),

  adminDelete: (id: number) =>
    apiClient.delete(`/terms/admin/${id}`),

  adminGetReservations: (id: number) =>
    apiClient.get<TermReservation[]>(`/terms/admin/${id}/reservations`)
      .then(r => r.data),
};