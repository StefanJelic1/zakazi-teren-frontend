import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { termsApi, type Term } from '../../api/terms.api';
import { termFormSchema, type TermFormInput } from '../../schemas/terms.schema';

import { ToastUi, useToast } from '../../components/ui/ToastUi';

type ModalState =
  | { type: 'none' }
  | { type: 'create' }
  | { type: 'edit'; term: Term }
  | { type: 'delete'; term: Term };

export default function AdminTerms() {
  const [terms, setTerms] = useState<Term[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });

  const { toast, showToast, clearToast } = useToast();

  function fetchTerms() {
    setLoading(true);
    termsApi
      .adminList()
      .then(setTerms)
      .catch(() => showToast('Greška pri učitavanju termina', 'error'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchTerms();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {toast && (
        <ToastUi message={toast.message} type={toast.type} onClose={clearToast} />
      )}

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Upravljanje terminima</h1>

        <button
          onClick={() => setModal({ type: 'create' })}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Novi termin
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Učitavanje...</div>
      ) : (
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left">Hala</th>
                <th className="px-4 py-3 text-left">Početak</th>
                <th className="px-4 py-3 text-left">Kraj</th>
                <th className="px-4 py-3 text-left">Rezervacije</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th />
              </tr>
            </thead>

            <tbody className="divide-y">
              {terms.map((t) => (
                <tr key={t.term_id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{t.hall_id}</td>

                  <td className="px-4 py-3">
                    {new Date(t.start_time).toLocaleString('sr-RS')}
                  </td>

                  <td className="px-4 py-3">
                    {new Date(t.end_time).toLocaleString('sr-RS')}
                  </td>

                  <td className="px-4 py-3">{t.reservation_count}</td>

                  <td className="px-4 py-3">
                    {t.is_reserved ? (
                      <span className="text-red-600 font-medium">Zauzet</span>
                    ) : (
                      <span className="text-green-600 font-medium">Slobodan</span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => setModal({ type: 'edit', term: t })}
                      className="text-blue-600 text-sm"
                    >
                      Izmeni
                    </button>

                    <button
                      onClick={() => setModal({ type: 'delete', term: t })}
                      className="text-red-600 text-sm"
                    >
                      Obriši
                    </button>
                  </td>
                </tr>
              ))}

              {terms.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400">
                    Nema termina
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE */}
      {modal.type === 'create' && (
        <TermFormModal
          title="Novi termin"
          onClose={() => setModal({ type: 'none' })}
          onSaved={() => {
            setModal({ type: 'none' });
            fetchTerms();
            showToast('Termin kreiran', 'success');
          }}
        />
      )}

      {/* EDIT */}
      {modal.type === 'edit' && (
        <TermFormModal
          title="Izmena termina"
          term={modal.term}
          onClose={() => setModal({ type: 'none' })}
          onSaved={() => {
            setModal({ type: 'none' });
            fetchTerms();
            showToast('Termin izmenjen', 'success');
          }}
        />
      )}

      {/* DELETE */}
      {modal.type === 'delete' && (
        <Modal title="Brisanje termina" onClose={() => setModal({ type: 'none' })}>
          <p className="mb-6 text-gray-600">
            Da li ste sigurni da želite da obrišete ovaj termin?
          </p>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => setModal({ type: 'none' })}
              className="px-4 py-2 border rounded-lg"
            >
              Odustani
            </button>

            <button
              onClick={async () => {
                await termsApi.adminDelete(modal.term.term_id);
                setModal({ type: 'none' });
                fetchTerms();
                showToast('Termin obrisan', 'success');
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg"
            >
              Obriši
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ================= FORM MODAL ================= */

function TermFormModal({
  title,
  term,
  onClose,
  onSaved,
}: {
  title: string;
  term?: Term;
  onClose: () => void;
  onSaved: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TermFormInput>({
    resolver: zodResolver(termFormSchema),
    defaultValues: term
      ? {
          hall_id: term.hall_id,
          start_time: term.start_time.slice(0, 16),
          end_time: term.end_time.slice(0, 16),
        }
      : undefined,
  });

  async function onSubmit(data: TermFormInput) {
    const payload = {
      hall_id: data.hall_id,
      start_time: new Date(data.start_time).toISOString(),
      end_time: new Date(data.end_time).toISOString(),
    };

    if (term) {
      await termsApi.adminUpdate(term.term_id, payload);
    } else {
      await termsApi.adminCreate(payload);
    }

    onSaved();
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="number"
          placeholder="ID hale"
          {...register('hall_id', { valueAsNumber: true })}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.hall_id?.message}</p>

        <input
          type="datetime-local"
          {...register('start_time')}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.start_time?.message}</p>

        <input
          type="datetime-local"
          {...register('end_time')}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.end_time?.message}</p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Odustani
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Sačuvaj
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ================= MODAL ================= */

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold">{title}</h2>
          <button onClick={onClose}>×</button>
        </div>

        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}