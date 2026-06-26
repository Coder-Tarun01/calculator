/**
 * Analytics abstraction — swap provider without changing app code.
 * Set VITE_ANALYTICS_PROVIDER and provider-specific env vars to enable.
 */

export type AnalyticsProvider = 'none' | 'google' | 'plausible' | 'umami' | 'clarity'

export interface AnalyticsEvent {
  name: string
  properties?: Record<string, string | number | boolean>
}

interface AnalyticsAdapter {
  track(event: AnalyticsEvent): void
  page(path: string, title?: string): void
  identify?(userId: string, traits?: Record<string, string>): void
}

class NoOpAnalytics implements AnalyticsAdapter {
  track() {}
  page() {}
}

class ConsoleAnalytics implements AnalyticsAdapter {
  track(event: AnalyticsEvent) {
    if (import.meta.env.DEV) console.debug('[analytics]', event.name, event.properties)
  }
  page(path: string, title?: string) {
    if (import.meta.env.DEV) console.debug('[analytics] pageview', path, title)
  }
}

function createAdapter(): AnalyticsAdapter {
  const provider = (import.meta.env.VITE_ANALYTICS_PROVIDER ?? 'none') as AnalyticsProvider
  switch (provider) {
    case 'google':
      return {
        track: ({ name, properties }) => {
          const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
          gtag?.('event', name, properties)
        },
        page: (path, title) => {
          const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
          gtag?.('event', 'page_view', { page_path: path, page_title: title })
        },
      }
    case 'plausible':
      return {
        track: ({ name, properties }) => {
          const plausible = (window as unknown as { plausible?: (e: string, o?: object) => void }).plausible
          plausible?.(name, { props: properties })
        },
        page: (path) => {
          const plausible = (window as unknown as { plausible?: (e: string, o?: object) => void }).plausible
          plausible?.('pageview', { u: path })
        },
      }
    case 'umami':
      return {
        track: ({ name, properties }) => {
          const umami = (window as unknown as { umami?: { track: (e: string, d?: object) => void } }).umami
          umami?.track(name, properties)
        },
        page: () => {},
      }
    case 'clarity':
      return {
        track: ({ name }) => {
          const clarity = (window as unknown as { clarity?: (a: string, b: string) => void }).clarity
          clarity?.('set', name)
        },
        page: () => {},
      }
    default:
      return import.meta.env.DEV ? new ConsoleAnalytics() : new NoOpAnalytics()
  }
}

export const analytics = createAdapter()

export function trackCalculatorUse(calculatorId: string, calculatorName: string) {
  analytics.track({
    name: 'calculator_used',
    properties: { calculator_id: calculatorId, calculator_name: calculatorName },
  })
}

export function trackSearch(query: string, resultCount: number) {
  analytics.track({
    name: 'search',
    properties: { query, result_count: resultCount },
  })
}

export function trackFeedback(calculatorId: string, helpful: boolean) {
  analytics.track({
    name: 'calculator_feedback',
    properties: { calculator_id: calculatorId, helpful },
  })
}
