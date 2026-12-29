import { Outlet, Link } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { useAdmin } from '@/contexts/AdminContext'

export function MainLayout() {
  const { config } = useAdmin()
  const { announcement } = config
  const isExternal = /^https?:\/\//i.test(announcement.linkUrl)

  return (
    <div className="min-h-screen flex flex-col">
      {announcement.enabled && announcement.message && (
        <div className="bg-blue-600 text-white text-xs sm:text-sm py-2 px-4 text-center no-print">
          <span>{announcement.message}</span>
          {announcement.linkText && announcement.linkUrl && (
            <>
              {' '}
              {isExternal ? (
                <a
                  href={announcement.linkUrl}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold underline underline-offset-2 hover:opacity-90"
                >
                  {announcement.linkText} →
                </a>
              ) : (
                <Link
                  to={announcement.linkUrl}
                  className="font-semibold underline underline-offset-2 hover:opacity-90"
                >
                  {announcement.linkText} →
                </Link>
              )}
            </>
          )}
        </div>
      )}
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
