import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react'
import { NETWORK_WEBSITES, type NetworkWebsite } from '@/constants'
import { getStorageItem, setStorageItem, removeStorageItem, STORAGE_KEYS } from '@/utils/storage'
import type { CalculatorMeta } from '@/types'

export interface CalculatorFlagOverride {
  featured?: boolean
  popular?: boolean
  trending?: boolean
}

export interface AnnouncementConfig {
  enabled: boolean
  message: string
  linkText: string
  linkUrl: string
}

export interface AdminConfig {
  disabledCalculatorIds: string[]
  flagOverrides: Record<string, CalculatorFlagOverride>
  networkWebsites: NetworkWebsite[] | null
  announcement: AnnouncementConfig
}

const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  disabledCalculatorIds: [],
  flagOverrides: {},
  networkWebsites: null,
  announcement: {
    enabled: false,
    message: '',
    linkText: '',
    linkUrl: '',
  },
}

const ENV_ADMIN_PASSWORD = (import.meta.env.VITE_ADMIN_PASSWORD ?? '').trim()
const ENV_ADMIN_PASSWORD_HASH = (import.meta.env.VITE_ADMIN_PASSWORD_HASH ?? '').trim().toLowerCase()
const DEFAULT_ADMIN_PASSWORD = ENV_ADMIN_PASSWORD || 'admin123'

/** Deterministic SHA-256 hex digest (pure JS so it works identically over HTTP and HTTPS). */
function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input)
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ])
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ])

  const bitLen = bytes.length * 8
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64
  const padded = new Uint8Array(paddedLen)
  padded.set(bytes)
  padded[bytes.length] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(paddedLen - 4, bitLen >>> 0, false)
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false)

  const w = new Uint32Array(64)
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n))

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false)
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3)
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10)
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0
    }
    let [a, b, c, d, e, f, g, h] = H
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)
      const ch = (e & f) ^ (~e & g)
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)
      const maj = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (S0 + maj) >>> 0
      h = g
      g = f
      f = e
      e = (d + temp1) >>> 0
      d = c
      c = b
      b = a
      a = (temp1 + temp2) >>> 0
    }
    H[0] = (H[0] + a) >>> 0
    H[1] = (H[1] + b) >>> 0
    H[2] = (H[2] + c) >>> 0
    H[3] = (H[3] + d) >>> 0
    H[4] = (H[4] + e) >>> 0
    H[5] = (H[5] + f) >>> 0
    H[6] = (H[6] + g) >>> 0
    H[7] = (H[7] + h) >>> 0
  }

  return Array.from(H)
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('')
}

function getExpectedPasswordHash(): string {
  const custom = getStorageItem<string | null>(STORAGE_KEYS.adminPasswordHash, null)
  if (custom) return custom
  if (/^[a-f0-9]{64}$/.test(ENV_ADMIN_PASSWORD_HASH)) return ENV_ADMIN_PASSWORD_HASH
  return sha256Hex(DEFAULT_ADMIN_PASSWORD)
}

interface AdminContextValue {
  isAuthenticated: boolean
  hasCustomPassword: boolean
  login: (password: string) => boolean
  logout: () => void
  changePassword: (currentPassword: string, nextPassword: string) => { ok: boolean; error?: string }
  resetPasswordToDefault: () => void
  config: AdminConfig
  networkWebsites: NetworkWebsite[]
  toggleCalculatorDisabled: (id: string) => void
  setCalculatorFlag: (id: string, flag: keyof CalculatorFlagOverride, value: boolean) => void
  resetCalculatorOverrides: () => void
  setNetworkWebsites: (sites: NetworkWebsite[]) => void
  resetNetworkWebsites: () => void
  setAnnouncement: (announcement: AnnouncementConfig) => void
  exportConfig: () => string
  importConfig: (rawJson: string) => { ok: boolean; error?: string }
  resetAllConfig: () => void
  applyCalculatorOverrides: <T extends CalculatorMeta>(list: T[]) => T[]
}

const AdminContext = createContext<AdminContextValue | null>(null)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.adminSession) === 'authenticated'
    } catch {
      return false
    }
  })

  const [hasCustomPassword, setHasCustomPassword] = useState<boolean>(() =>
    Boolean(getStorageItem<string | null>(STORAGE_KEYS.adminPasswordHash, null)),
  )

  const [config, setConfig] = useState<AdminConfig>(() => {
    const stored = getStorageItem<Partial<AdminConfig>>(STORAGE_KEYS.adminConfig, {})
    return {
      disabledCalculatorIds: Array.isArray(stored.disabledCalculatorIds) ? stored.disabledCalculatorIds : [],
      flagOverrides: stored.flagOverrides && typeof stored.flagOverrides === 'object' ? stored.flagOverrides : {},
      networkWebsites: Array.isArray(stored.networkWebsites) ? stored.networkWebsites : null,
      announcement: {
        ...DEFAULT_ADMIN_CONFIG.announcement,
        ...(stored.announcement ?? {}),
      },
    }
  })

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.adminConfig, config)
  }, [config])

  const login = useCallback((password: string) => {
    const expected = getExpectedPasswordHash()
    if (sha256Hex(password) === expected) {
      try {
        sessionStorage.setItem(STORAGE_KEYS.adminSession, 'authenticated')
      } catch {
        // ignore sessionStorage failure in restricted contexts
      }
      setIsAuthenticated(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.adminSession)
    } catch {
      // ignore
    }
    setIsAuthenticated(false)
  }, [])

  const changePassword = useCallback((currentPassword: string, nextPassword: string) => {
    if (sha256Hex(currentPassword) !== getExpectedPasswordHash()) {
      return { ok: false, error: 'Current password is incorrect.' }
    }
    if (nextPassword.trim().length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' }
    }
    setStorageItem(STORAGE_KEYS.adminPasswordHash, sha256Hex(nextPassword))
    setHasCustomPassword(true)
    return { ok: true }
  }, [])

  const resetPasswordToDefault = useCallback(() => {
    removeStorageItem(STORAGE_KEYS.adminPasswordHash)
    setHasCustomPassword(false)
  }, [])

  const toggleCalculatorDisabled = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      disabledCalculatorIds: prev.disabledCalculatorIds.includes(id)
        ? prev.disabledCalculatorIds.filter((item) => item !== id)
        : [...prev.disabledCalculatorIds, id],
    }))
  }, [])

  const setCalculatorFlag = useCallback(
    (id: string, flag: keyof CalculatorFlagOverride, value: boolean) => {
      setConfig((prev) => ({
        ...prev,
        flagOverrides: {
          ...prev.flagOverrides,
          [id]: {
            ...prev.flagOverrides[id],
            [flag]: value,
          },
        },
      }))
    },
    [],
  )

  const resetCalculatorOverrides = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      disabledCalculatorIds: [],
      flagOverrides: {},
    }))
  }, [])

  const setNetworkWebsites = useCallback((sites: NetworkWebsite[]) => {
    setConfig((prev) => ({
      ...prev,
      networkWebsites: sites,
    }))
  }, [])

  const resetNetworkWebsites = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      networkWebsites: null,
    }))
  }, [])

  const setAnnouncement = useCallback((announcement: AnnouncementConfig) => {
    setConfig((prev) => ({
      ...prev,
      announcement,
    }))
  }, [])

  const exportConfig = useCallback(() => JSON.stringify(config, null, 2), [config])

  const importConfig = useCallback((rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<AdminConfig>
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid configuration object.' }
      }
      setConfig({
        disabledCalculatorIds: Array.isArray(parsed.disabledCalculatorIds)
          ? parsed.disabledCalculatorIds.filter((x): x is string => typeof x === 'string')
          : [],
        flagOverrides:
          parsed.flagOverrides && typeof parsed.flagOverrides === 'object' ? parsed.flagOverrides : {},
        networkWebsites: Array.isArray(parsed.networkWebsites) ? parsed.networkWebsites : null,
        announcement: {
          ...DEFAULT_ADMIN_CONFIG.announcement,
          ...(parsed.announcement ?? {}),
        },
      })
      return { ok: true }
    } catch {
      return { ok: false, error: 'Invalid JSON format.' }
    }
  }, [])

  const resetAllConfig = useCallback(() => {
    setConfig(DEFAULT_ADMIN_CONFIG)
  }, [])

  const networkWebsites = useMemo(
    () => config.networkWebsites ?? NETWORK_WEBSITES,
    [config.networkWebsites],
  )

  const applyCalculatorOverrides = useCallback(
    <T extends CalculatorMeta>(list: T[]): T[] =>
      list
        .filter((calc) => !config.disabledCalculatorIds.includes(calc.id))
        .map((calc) => {
          const override = config.flagOverrides[calc.id]
          if (!override) return calc
          return {
            ...calc,
            featured: override.featured ?? calc.featured,
            popular: override.popular ?? calc.popular,
            trending: override.trending ?? calc.trending,
          }
        }),
    [config.disabledCalculatorIds, config.flagOverrides],
  )

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        hasCustomPassword,
        login,
        logout,
        changePassword,
        resetPasswordToDefault,
        config,
        networkWebsites,
        toggleCalculatorDisabled,
        setCalculatorFlag,
        resetCalculatorOverrides,
        setNetworkWebsites,
        resetNetworkWebsites,
        setAnnouncement,
        exportConfig,
        importConfig,
        resetAllConfig,
        applyCalculatorOverrides,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}
