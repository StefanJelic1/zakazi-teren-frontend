import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Stranice
import { RegisterPage } from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import TermsPage from './pages/TermsPage';
import HomePage from './pages/HomePage';
import PagesPage from './pages/PagesPage';
import DetailPage from './pages/PageDetail';
import { HallsPage } from './pages/HallsPage';
import { HallsDetail } from './pages/HallsDetail';
import TermsPageList from './pages/TermsPage'; 
import MyReservationsPage from './pages/MyReservationsPage'; 

// Admin
import AdminPage from './pages/Admin/AdminPage';
import AdminTerm from './pages/Admin/AdminTerm';

// Auth zaštita
import { ProtectedRoute } from './auth/ProtectedRoute';
import { AdminRoute } from './auth/AdminRoute';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
          <header className="flex-none">
            <Navbar />
          </header>
          
          <main className="flex-grow overflow-y-auto">
            <Routes>
              {/* Javne rute */}
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              
              {/* Hale */}
              <Route path="/halls" element={<HallsPage />} />
              <Route path="/halls/:id" element={<HallsDetail />} />
              
              {/* Termini */}
              <Route path="/termini" element={<TermsPageList />} />
              
              {/* Ostalo */}
              <Route path="/stranice" element={<PagesPage />} />
              <Route path="/stranice/:slug" element={<DetailPage />} />
              
              {/* Zaštićene rute (samo za ulogovane) */}
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/terms" element={<ProtectedRoute><TermsPage /></ProtectedRoute>} />
              
              {/* NOVA RUTA ZA REZERVACIJE */}
              <Route path="/my-reservations" element={<ProtectedRoute><MyReservationsPage /></ProtectedRoute>} />
              
              {/* Admin rute */}
              <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
              <Route path="/admin/terms" element={<AdminRoute><AdminTerm /></AdminRoute>} />
              
              <Route path="*" element={<div className="p-10 text-center font-bold text-gray-600">404 - Stranica nije pronađena</div>} />
            </Routes>
          </main>
          
          <footer className="flex-none">
            <Footer />
          </footer>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;