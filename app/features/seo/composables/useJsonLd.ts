import { toValue, useHead, type MaybeRefOrGetter } from '#imports'

function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function useJsonLd(schema: MaybeRefOrGetter<Record<string, unknown> | null>) {
  useHead(() => {
    const value = toValue(schema)
    return value
      ? { script: [{ type: 'application/ld+json', innerHTML: safeJson(value) }] }
      : {}
  })
}
