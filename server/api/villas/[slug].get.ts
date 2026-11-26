import { createError, getQuery, getRouterParams } from 'h3'
import { localeQuerySchema } from '../../../shared/schemas'
import { getVillaBySlug } from '../../features/villas'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)
  const query = parseInput(localeQuerySchema, getQuery(event))
  const villa = await getVillaBySlug(String(params.slug ?? ''), query.locale)

  if (!villa) {
    throw createError({ statusCode: 404, statusMessage: 'Villa not found' })
  }

  return villa
})
