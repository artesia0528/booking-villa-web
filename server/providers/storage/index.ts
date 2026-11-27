import type { StorageProvider } from './types'
import { createLocalStorageProvider } from './local'
import { createR2StorageProvider, isR2StorageConfigured, type R2StorageConfig } from './r2'

export function createStorageProvider(r2: Partial<R2StorageConfig> = {}): StorageProvider {
  return isR2StorageConfigured(r2)
    ? createR2StorageProvider(r2)
    : createLocalStorageProvider()
}

export { createLocalStorageProvider, createR2StorageProvider, isR2StorageConfigured }
export type { StorageProvider, StoredObject } from './types'
export type { R2StorageConfig } from './r2'
