import { useEffect, useState } from 'react';
import { reservationsApi, type MyReservation } from '../api/reservations.api';
import { ReservationItem } from '../components/reservations/Reservation';

export default function MyReservationsPage() {
  const [reservations, setReservations] = useState<MyReservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function fetchReservations() {
    setLoading(true);
    reservationsApi
      .listMine()
      .then((data) => {
        setReservations(data);
        setError(null);
      })
      .catch(() => setError('Greška pri učitavanju rezervacija'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchReservations();
  }, []);

  // Pomoćna funkcija sa zaštitom od undefined vrednosti
  const isTermPast = (r: MyReservation) => {
    if (!r.end_time) return false;
    return new Date(r.end_time) < new Date();
  };

  // Filtriranje po statusu i vremenu
  const upcoming = reservations.filter((r) => r.status === 'confirmed' && !isTermPast(r));
  const completed = reservations.filter((r) => r.status === 'confirmed' && isTermPast(r));
  const cancelled = reservations.filter((r) => r.status === 'cancelled');

  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Moje rezervacije</h1>

      {loading && <div className="text-center py-12 text-gray-500">Učitavanje...</div>}
      
      {error && (
        <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>
      )}

      {!loading && !error && reservations.length === 0 && (
        <div className="text-center text-gray-500 bg-white rounded-2xl shadow-sm py-12">
          Nemate nijednu rezervaciju.
        </div>
      )}

      {/* RENDER SEKCIJA */}
      {[
        { title: 'Predstojeće rezervacije', data: upcoming },
        { title: 'Prošli termini', data: completed },
        { title: 'Otkazane rezervacije', data: cancelled }
      ].map((section) => (
        section.data.length > 0 && (
          <section key={section.title} className="mb-8">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              {section.title}
            </h2>
            <div className="flex flex-col gap-3">
              {section.data.map((r) => (
                <ReservationItem 
                  key={r.rezervacija_id} 
                  reservation={r} 
                  onCancelled={fetchReservations} 
                />
              ))}
            </div>
          </section>
        )
      ))}
    </main>
  );
}