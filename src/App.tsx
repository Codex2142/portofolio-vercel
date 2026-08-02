import { lazy, Suspense } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from '@/hooks/useLanguage'
import { RootLayout } from '@/layouts/RootLayout'
import { ScrollToTop } from '@/components/common/ScrollToTop'
import { Home } from '@/pages/Home'
import { About } from '@/pages/About'
import { Projects } from '@/pages/Projects'
import { ProjectDetail } from '@/pages/ProjectDetail'
import { Experience } from '@/pages/Experience'
import { Publication } from '@/pages/Publication'
import { Certifications } from '@/pages/Certifications'
import { Contact } from '@/pages/Contact'
import { Resume } from '@/pages/Resume'
import { NotFound } from '@/pages/NotFound'

const Pdf = lazy(() => import('@/pages/Pdf').then(module => ({ default: module.Pdf })))

function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="project/:slug" element={<ProjectDetail />} />
            <Route path="experience" element={<Experience />} />
            <Route path="publication" element={<Publication />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="contact" element={<Contact />} />
            <Route path="resume" element={<Resume />} />
            <Route path="pdf" element={<Suspense fallback={<Loading />}><Pdf /></Suspense>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
      </LanguageProvider>
    </HelmetProvider>
  )
}
