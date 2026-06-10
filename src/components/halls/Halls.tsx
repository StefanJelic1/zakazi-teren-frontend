import { useState } from 'react';


export interface Hall {
  hall_id: number;
  name: string;
  description: string;
  price_per_hour: number;
}

interface HallItemProps {
  hall: Hall;
  onSelect?: (id: number) => Promise<void> | void; 
}

function formatPrice(price: number) {
  const p = Number(price) || 0;
  return p.toLocaleString('sr-RS', {
    style: 'currency',
    currency: 'RSD',
    minimumFractionDigits: 0,
  });
}

export function HallItem({ hall: h, onSelect }: HallItemProps) {
  const [loading, setLoading] = useState(false);

  async function handleSelect() {
    if (h.hall_id && onSelect) {
      setLoading(true);
      try {
        await onSelect(h.hall_id);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 transition-all hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-gray-800 capitalize mt-2">
            {h.name}
          </h3>

          {h.description && (
            <p className="text-sm text-gray-500 mt-2 italic">
              {h.description}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end gap-0.5 shrink-0 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
          <span className="text-xs text-gray-400 uppercase tracking-wide">Cena / sat</span>
          <span className="text-base font-extrabold text-green-600">
            {formatPrice(h.price_per_hour)}
          </span>
        </div>
      </div>

      {onSelect && (
        <div className="border-t pt-3 mt-1 flex justify-end">
          <button
            onClick={handleSelect}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {loading ? 'Učitavanje...' : 'Izaberi halu'}
          </button>
        </div>
      )}
    </div>
  );
}