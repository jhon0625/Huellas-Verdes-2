import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NetworkProvider } from './context/NetworkContext'
import { HelpProvider } from './context/HelpContext'
import BottomNav from './components/BottomNav'
import { isSupabaseConfigured } from './supabaseClient'

const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const MapView = lazy(() => import('./pages/MapView'))
const Feed = lazy(() => import('./pages/Feed'))
const Volunteers = lazy(() => import('./pages/Volunteers'))
const VolunteerDetail = lazy(() => import('./pages/VolunteerDetail'))
const CreateVolunteer = lazy(() => import('./pages/CreateVolunteer'))
const ManageVolunteer = lazy(() => import('./pages/ManageVolunteer'))
const CheckInVolunteer = lazy(() => import('./pages/CheckInVolunteer'))
const Profile = lazy(() => import('./pages/Profile'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const NewReport = lazy(() => import('./pages/NewReport'))
const Education = lazy(() => import('./pages/Education'))
const Store = lazy(() => import('./pages/Store'))
const Help = lazy(() => import('./pages/Help'))

function ConfigurationRequired() {
  return (
    <main className="auth-screen">
      <div className="auth-hero">
        <h1>Huellas Verdes</h1>
        <p>La interfaz está lista, pero falta conectar el proyecto con Supabase.</p>
      </div>
      <div className="error-banner">
        Crea <strong>frontend/.env</strong> a partir de <strong>.env.example</strong> y completa
        VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY con los valores de Supabase.
      </div>
    </main>
  )
}

function PrivateArea({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="loading-row">Cargando Huellas Verdes...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <div className="screen">{children}</div>
      <BottomNav />
    </>
  )
}

function PublicOnly({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="loading-row">Cargando...</div>
  if (user) return <Navigate to="/mapa" replace />
  return children
}

export default function App() {
  if (!isSupabaseConfigured) {
    return <ConfigurationRequired />
  }

  return (
    <AuthProvider>
      <NetworkProvider>
        <HelpProvider>
          <div className="app-shell">
            <Suspense fallback={<div className="loading-row">Cargando...</div>}>
              <Routes>
                <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
                <Route path="/registro" element={<PublicOnly><Register /></PublicOnly>} />
                <Route path="/reset-password" element={<ResetPassword />} />

                <Route path="/mapa" element={<PrivateArea><MapView /></PrivateArea>} />
                <Route path="/reportar" element={<PrivateArea><NewReport /></PrivateArea>} />
                <Route path="/feed" element={<PrivateArea><Feed /></PrivateArea>} />

                {/* Rutas de Voluntariados */}
                <Route path="/voluntariados" element={<PrivateArea><Volunteers /></PrivateArea>} />
                <Route path="/voluntariados/crear" element={<PrivateArea><CreateVolunteer /></PrivateArea>} />
                <Route path="/voluntariados/:id" element={<PrivateArea><VolunteerDetail /></PrivateArea>} />
                <Route path="/voluntariados/:id/gestionar" element={<PrivateArea><ManageVolunteer /></PrivateArea>} />
                <Route path="/voluntariados/:id/checkin" element={<PrivateArea><CheckInVolunteer /></PrivateArea>} />

                {/* Rutas de Educación, Tienda y Perfil */}
                <Route path="/educacion" element={<PrivateArea><Education /></PrivateArea>} />
                <Route path="/tienda" element={<PrivateArea><Store /></PrivateArea>} />
                <Route path="/perfil" element={<PrivateArea><Profile /></PrivateArea>} />
                <Route path="/ayuda" element={<PrivateArea><Help /></PrivateArea>} />

                <Route path="*" element={<Navigate to="/mapa" replace />} />
              </Routes>
            </Suspense>
          </div>
        </HelpProvider>
      </NetworkProvider>
    </AuthProvider>
  )
}