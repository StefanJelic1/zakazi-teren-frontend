import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { ReactNode } from 'react';

/**
 * AdminRoute komponenta
 * Štiti rute tako što proverava da li je korisnik ulogovan i da li ima 'admin' ulogu.
 */
export function AdminRoute({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  // 1. Indikator učitavanja - sprečava "treperenje" (flickering) pri osvežavanju stranice
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Učitavanje...</p>
      </div>
    );
  }

  // 2. Ako korisnik nije ulogovan, preusmeri na login i zapamti gde je hteo da ide
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Ako korisnik nije admin, preusmeri na početnu stranicu (ili 403 stranicu ako je imaš)
  if (user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // 4. Ako su svi uslovi ispunjeni, prikaži zaštićeni sadržaj
  return <>{children}</>;
}