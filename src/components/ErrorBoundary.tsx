import { Component, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SEOHead } from '@/components/SEOHead'
import { STATIC_PAGE_SEO } from '@/data/seo-meta'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return <ServerErrorPage />
    return this.props.children
  }
}

export function ServerErrorPage() {
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.serverError.title}
        description={STATIC_PAGE_SEO.serverError.description}
        path="/500"
        robots={STATIC_PAGE_SEO.serverError.robots}
      />
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl font-bold text-slate-200 dark:text-slate-800 mb-4">500</h1>
        <p className="text-xl font-semibold mb-2">Something went wrong</p>
        <p className="text-slate-500 mb-8">
          An unexpected error occurred. Please refresh the page or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Refresh
          </button>
          <Link
            to="/"
            className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
