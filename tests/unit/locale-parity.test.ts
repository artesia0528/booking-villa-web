import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const files = ['common', 'home', 'units', 'booking', 'faq', 'seo', 'admin']

function keys(value: unknown, prefix = ''): string[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [prefix]
  return Object.entries(value).flatMap(([key, child]) => keys(child, prefix ? `${prefix}.${key}` : key))
}

function messages(locale: string, file: string) {
  return JSON.parse(readFileSync(`i18n/locales/${locale}/${file}.json`, 'utf8'))
}

describe('locale parity', () => {
  it.each(files)('keeps en and id keys aligned for %s', (file) => {
    expect(keys(messages('id', file)).sort()).toEqual(keys(messages('en', file)).sort())
  })
})
