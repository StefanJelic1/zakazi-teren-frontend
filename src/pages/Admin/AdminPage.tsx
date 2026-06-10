import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { pagesApi, type AdminPage } from '../../api/pages.api';
import { pageFormSchema, type PageFormInput } from '../../schemas/pages.schema';
import { ToastUi, useToast } from '../../components/ui/ToastUi';

type ModalState =
  | { type: 'none' }
  | { type: 'create' }
  | { type: 'edit'; page: AdminPage }
  | { type: 'delete'; page: AdminPage };

export default function AdminPagesPage() {
  const [pages, setPages] = useState<AdminPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });

  const { toast, showToast, clearToast } = useToast();

  function fetchPages() {
    setLoading(true);
    pagesApi
      .adminList()
      .then(setPages)
      .catch(() => showToast('Greška pri učitavanju', 'error'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchPages();
  }, []);

  async function handleDelete(page: AdminPage) {
    await pagesApi.adminDelete(page.page_id);
    showToast('Obrisano', 'success');
    setModal({ type: 'none' });
    fetchPages();
  }

  async function handleToggle(page: AdminPage) {
    await pagesApi.adminUpdate(page.page_id, {
      is_published: !page.is_published,
    });
    fetchPages();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {toast && (
        <ToastUi message={toast.message} type={toast.type} onClose={clearToast} />
      )}

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Stranice</h1>

        <button
          onClick={() => setModal({ type: 'create' })}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Nova
        </button>
      </div>

      {loading ? (
        <p>Učitavanje...</p>
      ) : (
        <table className="w-full text-sm bg-white rounded-xl overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Red</th>
              <th className="p-3 text-left">Naslov</th>
              <th className="p-3 text-left">Slug</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-right">Akcije</th>
            </tr>
          </thead>

          <tbody>
            {pages.map((p) => (
              <tr key={p.page_id} className="border-t">
                <td className="p-3">{p.sort_order}</td>
                <td className="p-3">{p.title}</td>
                <td className="p-3">{p.slug}</td>

                <td className="p-3">
                  <button
                    onClick={() => handleToggle(p)}
                    className="text-xs px-2 py-1 rounded bg-gray-100"
                  >
                    {p.is_published ? 'Objavljena' : 'Skrivena'}
                  </button>
                </td>

                <td className="p-3 text-right">
                  <button onClick={() => setModal({ type: 'edit', page: p })}>
                    Izmeni
                  </button>
                  <button onClick={() => setModal({ type: 'delete', page: p })}>
                    Obriši
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {(modal.type === 'create' || modal.type === 'edit') && (
        <PageFormModal
          page={modal.type === 'edit' ? modal.page : undefined}
          onClose={() => setModal({ type: 'none' })}
          onSaved={() => {
            setModal({ type: 'none' });
            fetchPages();
          }}
        />
      )}

      {modal.type === 'delete' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded">
            <p>Obrisati {modal.page.title}?</p>

            <button onClick={() => setModal({ type: 'none' })}>
              Cancel
            </button>

            <button onClick={() => handleDelete(modal.page)}>
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );

  function PageFormModal({
  page,
  onClose,
  onSaved,
}: {
  page?: AdminPage;
  onClose: () => void;
  onSaved: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors: _errors },
  } = useForm<PageFormInput>({
    resolver: zodResolver(pageFormSchema) as any, // 🔥 FIX TYPE ISSUE
    defaultValues: {
      title: page?.title ?? '',
      slug: page?.slug ?? '',
      content: page?.content ?? '',
      is_published: page?.is_published ?? false,
      sort_order: page?.sort_order ?? 0,
    },
  });

  async function onSubmit(data: PageFormInput) {
    if (page) {
      await pagesApi.adminUpdate(page.page_id, data);
    } else {
      await pagesApi.adminCreate(data);
    }

    onSaved();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[500px]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

          <input
            {...register('title')}
            placeholder="Naslov"
            className="w-full border p-2 rounded"
          />

          <input
            {...register('slug')}
            placeholder="Slug"
            className="w-full border p-2 rounded"
          />

          <textarea
            {...register('content')}
            placeholder="Content"
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            {...register('sort_order')}
            className="w-full border p-2 rounded"
          />

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('is_published')} />
            Objavljeno
          </label>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
}