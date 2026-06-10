import { useEffect, useState } from 'react';
import { termsApi, type Term } from '../api/terms.api';
import { TermCard } from '../components/terms/TermCard';

export default function TermsPage() {
  const [terms, setTerms] = useState<Term[]>([]);
  const [filtered, setFiltered] = useState<Term[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Funkcija za dohvatanje podataka
  function fetchTerms() {
    setLoading(true);
    termsApi
      .list()
      .then((data) => {
        setTerms(data);
        setFiltered(data); // Inicijalno postavi filtrirane na sve podatke
      })
      .catch((err) => {
        console.error(err);
        setError('Greška pri učitavanju termina');
      })
      .finally(() => setLoading(false));
  }

  // Učitaj podatke pri montiranju komponente
  useEffect(() => {
    fetchTerms();
  }, []);

  // Logika za filtriranje
  useEffect(() => {
    let result = terms;

    if (dateFrom) {
      const from = new Date(dateFrom);
      result = result.filter((s) => new Date(s.start_time) >= from);
    }

    if (dateTo) {
      const to = new Date(dateTo);
      // Postavi vreme na kraj dana da bi uključio termine iz tog dana
      to.setHours(23, 59, 59, 999);
      result = result.filter((s) => new Date(s.end_time) <= to);
    }

    setFiltered(result);
  }, [terms, dateFrom, dateTo]);

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Slobodni termini</h1>

      {/* Filter sekcija */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Od datuma</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Do datuma</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {(dateFrom || dateTo) && (
          <button
            onClick={() => { setDateFrom(''); setDateTo(''); }}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Poništi filter
          </button>
        )}
      </div>

      {/* Stanja učitavanja i greške */}
      {loading && (
        <div className="text-center text-gray-500 py-12">Učitavanje termina...</div>
      )}

      {error && (
        <div className="text-center text-red-600 bg-red-50 rounded-xl py-8">{error}</div>
      )}

      {/* Prikaz liste ili poruke o praznom nizu */}
      {!loading && !error && filtered.length === 0 ? (
        <div className="text-center text-gray-500 bg-white rounded-2xl shadow-sm py-12">
          Nema dostupnih termina za odabrani period.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((term) => (
            <TermCard 
              key={term.term_id} 
              term={term} 
              onReserved={fetchTerms} 
            />
          ))}
        </div>
      )}
    </main>
  );
}