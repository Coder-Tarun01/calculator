import { Suspense, useEffect, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from '@/contexts/ThemeContext'
import {
  FavoritesProvider,
  HistoryProvider,
  RecentProvider,
  ToastProvider,
  UsageProvider,
  SearchHistoryProvider,
  FeedbackProvider,
} from '@/contexts/AppContext'
import { AdminProvider } from '@/contexts/AdminContext'
import { MainLayout } from '@/components/layouts/MainLayout'
import { HomePage } from '@/pages/HomePage'
import { CategoryPage } from '@/pages/CategoryPage'
import { AllCalculatorsPage } from '@/pages/AllCalculatorsPage'
import { CalculatorPage } from '@/pages/CalculatorPage'
import { AboutPage, ContactPage, PrivacyPage, TermsPage, NotFoundPage } from '@/pages/StaticPages'
import { HtmlSitemapPage } from '@/pages/HtmlSitemapPage'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { calculatorRegistry } from '@/data/calculators'
import { categories } from '@/data/categories'
import { CalculatorPageSkeleton } from '@/components/Skeleton'
import { analytics } from '@/services/analytics'

const GuidesPage = lazy(() => import('@/pages/GuidesPage').then((m) => ({ default: m.GuidesPage })))
const GuideRoutePage = lazy(() => import('@/pages/GuideRoutePage'))
const AdminPage = lazy(() => import('@/pages/AdminPage').then((m) => ({ default: m.AdminPage })))

function AnalyticsTracker() {
  const location = useLocation()
  useEffect(() => {
    analytics.page(location.pathname, document.title)
  }, [location.pathname])
  return null
}

function ScrollToTopOnRouteChange() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])
  return null
}

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <HistoryProvider>
            <RecentProvider>
              <UsageProvider>
                <SearchHistoryProvider>
                  <FeedbackProvider>
                    <ToastProvider>
                      <AdminProvider>
                        <BrowserRouter>
                          <ErrorBoundary>
                            <AnalyticsTracker />
                            <ScrollToTopOnRouteChange />
                            <Suspense fallback={<CalculatorPageSkeleton />}>
                              <Routes>
                                <Route element={<MainLayout />}>
                                  <Route index element={<HomePage />} />
                                  <Route path="all-calculators" element={<AllCalculatorsPage />} />
                                  <Route path="guides" element={<GuidesPage />} />
                                  <Route path="guides/:slug" element={<GuideRoutePage />} />
                                  <Route path="sitemap" element={<HtmlSitemapPage />} />
                                  <Route path="about" element={<AboutPage />} />
                                  <Route path="contact" element={<ContactPage />} />
                                  <Route path="privacy" element={<PrivacyPage />} />
                                  <Route path="terms" element={<TermsPage />} />
                                  <Route path="admin" element={<AdminPage />} />
                                  {categories.map((cat) => (
                                    <Route key={cat.slug} path={cat.slug} element={<CategoryPage />} />
                                  ))}
                                  {calculatorRegistry.map((calc) => (
                                    <Route key={calc.slug} path={calc.slug} element={<CalculatorPage />} />
                                  ))}
                                  <Route path="*" element={<NotFoundPage />} />
                                </Route>
                              </Routes>
                            </Suspense>
                          </ErrorBoundary>
                        </BrowserRouter>
                      </AdminProvider>
                    </ToastProvider>
                  </FeedbackProvider>
                </SearchHistoryProvider>
              </UsageProvider>
            </RecentProvider>
          </HistoryProvider>
        </FavoritesProvider>
      </ThemeProvider>
    </HelmetProvider>
  )
}
