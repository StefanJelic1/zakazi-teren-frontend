import { apiClient } from './client';

// Ovo je input koji koristiš za slanje podataka ka backendu
export interface CreateReservationInput {
  termin_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  note?: string;
}

export interface MyReservation {
  rezervacija_id: string;
  termin_id: number;
  status: 'active' | 'cancelled_by_admin' | 'confirmed' | 'cancelled';
  created_at: string;
  start_time: string;
  end_time: string;
  naziv_hale: string;
}

export const reservationsApi = {
  // Vraćen CreateReservationInput u potpis funkcije
  create: (data: CreateReservationInput) =>
    apiClient.post<{ reservation_id: string }>('/reservations', data).then((r) => r.data),

  listMine: () => apiClient.get<MyReservation[]>('/reservations/me').then((r) => r.data),

  cancel: (reservationId: string) => apiClient.delete(`/reservations/${reservationId}`),
};