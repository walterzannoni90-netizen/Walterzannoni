import { Routes, Route, useNavigate } from 'react-router'
import { useEffect, lazy, Suspense } from 'react'
import Home from './pages/Home'
const Login = lazy(() => import("./pages/Login"))
const AreaRiservata = lazy(() => import("./pages/AreaRiservata"))
const NotFound = lazy(() => import("./pages/NotFound"))
const Privacy = lazy(() => import("./pages/Privacy"))
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetail").then(m => ({ default: m.ProjectDetailPage })))
import { ProjectsList } from "./components/ProjectsList"

function RedirectHandler() {
  const navigate = useNavigate();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('spaPath') || params.get('redirect');
    if (redirect) {
      window.history.replaceState({}, document.title, window.location.pathname);
      navigate(decodeURIComponent(redirect));
      return;
    }
    const stored = sessionStorage.getItem('redirect');
    if (stored) {
      sessionStorage.removeItem('redirect');
      const path = stored.replace(window.location.origin, '');
      navigate(path, { replace: true });
    }
  }, [navigate]);
  return null;
}

export default function App() {
  return (
    <>
      <RedirectHandler />
      <Suspense fallback={<div className="min-h-screen bg-[#050510]" aria-label="Caricamento" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/area-riservata" element={<AreaRiservata />} />
        <Route path="/progetti" element={<ProjectsList standalone />} />
        <Route path="/progetti/:slug" element={<ProjectDetailPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  )
}