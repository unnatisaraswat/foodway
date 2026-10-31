import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import AppLayout from './layouts/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import MapPage from './pages/MapPage.jsx'
import StallDetailsPage from './pages/StallDetailsPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import VendorDashboardPage from './pages/vendor/VendorDashboardPage.jsx'
import VendorStallFormPage from './pages/vendor/VendorStallFormPage.jsx'
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx'
import AdminReviewsPage from './pages/admin/AdminReviewsPage.jsx'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/stalls/:id" element={<StallDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          <Route element={<ProtectedRoute roles={['vendor','admin']} />}>
            <Route path="/vendor" element={<VendorDashboardPage />} />
            <Route path="/vendor/stalls/new" element={<VendorStallFormPage />} />
            <Route path="/vendor/stalls/:id" element={<VendorStallFormPage />} />
          </Route>

          <Route element={<ProtectedRoute roles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/reviews" element={<AdminReviewsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster position="top-center" richColors />
    </>
  )
}
