import { createError, getQuery, getRouterParams } from 'h3'
import { contentPageQuerySchema } from '../../../../shared/schemas'
import { getContentPage } from '../../../features/content'
import { parseInput } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)
  const values = getQuery(event)
  const query = parseInput(contentPageQuerySchema, {
    slug: params.slug,
    locale: values.locale
  })
  const page = await getContentPage(query.slug, query.locale)

  if (!page) {
    throw createError({ statusCode: 404, statusMessage: 'Content page not found' })
  }

  return page
})
