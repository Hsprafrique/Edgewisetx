import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/lib/AuthContext'
import { AuthModalProvider } from '@/lib/AuthModalContext'
import PageNotFound from './lib/PageNotFound'
import Layout from './components/Layout'
import Home from './pages/Home'
import Communities from './pages/Communities'
import Creator from './pages/Creator'
import Spotlight from './pages/Spotlight'
import Blog from './pages/Blog'
import Jobs from './pages/Jobs'
import Contact from './pages/Contact'
import AuthCallback from './pages/AuthCallback'

function App() {
  return (
    <AuthProvider>
      <AuthModalProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <Routes>
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/communities" element={<Communities />} />
                <Route path="/creator" element={<Creator />} />
                <Route path="/spotlight" element={<Spotlight />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<PageNotFound />} />
              </Route>
            </Routes>
          </Router>
          <Toaster />
          <Sonner richColors position="top-right" />
        </QueryClientProvider>
      </AuthModalProvider>
    </AuthProvider>
  )
}

export default App
