import { useState } from 'react';
import { reservationsApi, type MyReservation } from '../../api/reservations.api';

interface ReservationItemProps {
  reservation: MyReservation;
  onCancelled: () => void;
}

function formatDate(d: string | undefined | null) {
  if (!d) return 'Nepoznat datum';
  const date = new Date(d);
  return isNaN(date.getTime()) ? 'Neispravan datum' : date.toLocaleDateString('sr-RS', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function formatTime(d: string | undefined | null) {
  if (!d) return '??:??';
  const date = new Date(d);
  return isNaN(date.getTime()) ? '??:??' : date.toLocaleTimeString('sr-RS', { hour: '2-digit', minute: '2-digit' });
}

function isPast(endTime: string | undefined): boolean {
  if (!endTime) return false;
  return new Date(endTime) < new Date();
}

const STATUS_LABEL: Record<string, string> = {
  active: 'Aktivna',
  cancelled: 'Otkazana',
  cancelled_by_admin: 'Otkazana (admin)',
};

const STATUS_STYLE: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  cancelled: 'bg-orange-100 text-orange-700',
  cancelled_by_admin: 'bg-orange-100 text-orange-700',
};

const PAST_ACTIVE_STYLE = 'bg-blue-100 text-blue-700';

export function ReservationItem({ reservation: r, onCancelled }: ReservationItemProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const past = isPast(r.end_time);
  const canCancel = r.status === 'active' && !past;
  const isCancelled = r.status !== 'active';

  async function handleCancel() {
    setLoading(true);
    setError(null);
    try {
      await reservationsApi.cancel(r.rezervacija_id);
      onCancelled();
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Greška pri otkazivanju');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`bg-white rounded-2xl shadow-sm border p-5 flex flex-col gap-3 transition-opacity ${isCancelled ? 'opacity-60 border-gray-200' : 'border-gray-100'}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wide bg-blue-50 px-2 py-0.5 rounded">
            {r.naziv_hale}
          </span>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5 mt-2">
            {past ? 'Prošli termin' : 'Predstojeći termin'}
          </p>
          <p className="text-lg font-bold text-gray-800 capitalize">
            {formatDate(r.start_time)}
          </p>
          <p className="text-sm text-gray-500 mt-0.5">
            {formatTime(r.start_time)} – {formatTime(r.end_time)}
          </p>
          
          <div className="text-xs text-gray-500 mt-2 border-t pt-2 space-y-0.5">
            <p><span className="font-medium text-gray-700">Status:</span> {STATUS_LABEL[r.status] || r.status}</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${r.status === 'active' && past ? PAST_ACTIVE_STYLE : (STATUS_STYLE[r.status] || 'bg-gray-100')}`}>
            {isCancelled && <span className="mr-1">✕</span>}
            {r.status === 'active' && past ? 'Završen' : (STATUS_LABEL[r.status] || r.status)}
          </span>
        </div>
      </div>

      {error && <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

      {canCancel && (
        <button
          onClick={handleCancel}
          disabled={loading}
          className="self-start rounded-lg border border-red-300 px-4 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-60 transition-colors"
        >
          {loading ? 'Otkazivanje...' : 'Otkaži rezervaciju'}
        </button>
      )}
    </div>
  );
}