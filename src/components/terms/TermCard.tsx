import { useState } from 'react';
import type { Term } from '../../api/terms.api';
import { termsApi } from '../../api/terms.api';

interface TermCardProps {
  term: Term;
  onReserved: () => void;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('sr-RS', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ISPRAVLJENO: Koristimo Date objekat za pravilno izvlačenje vremena
function formatTime(dateStr: string) {
  return new Date(dateStr).toLocaleTimeString('sr-RS', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function TermCard({ term, onReserved }: TermCardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleReserve() {
    setLoading(true);
    setError(null);

    try {
      await termsApi.reserve(term.term_id);
      setSuccess(true);
      onReserved(); // Osvežava listu nakon rezervacije
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Greška pri rezervaciji');
    } finally {
      setLoading(false);
    }
  }

  const isPast = new Date(term.start_time) <= new Date();
  const isFull = term.is_reserved === 1;

  return (
    <div className="bg-white rounded-2xl shadow p-5 border border-gray-100">
      <p className="text-sm text-gray-500 mb-1">
        {formatDate(term.start_time)}
      </p>

      <p className="text-xl font-bold text-gray-800">
        {formatTime(term.start_time)} – {formatTime(term.end_time)}
      </p>

      {error && (
        <p className="text-red-500 text-xs mt-2">{error}</p>
      )}

      {success ? (
        <p className="text-green-600 text-sm mt-2 font-medium">
          Uspešno rezervisano
        </p>
      ) : isPast ? (
        <p className="text-gray-400 text-sm mt-2">
          Termin je prošao
        </p>
      ) : isFull ? (
        <p className="text-red-500 text-sm mt-2 font-medium">
          Zauzet termin
        </p>
      ) : (
        <button
          onClick={handleReserve}
          disabled={loading}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors font-medium text-sm"
        >
          {loading ? 'Obrada...' : 'Rezerviši'}
        </button>
      )}
    </div>
  );
}