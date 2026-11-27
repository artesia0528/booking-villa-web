import { getQuery } from 'h3'
import { contentBlockQuerySchema } from '../../../../shared/schemas'
import { listContentBlocks } from '../../../features/content'
import { parseInput } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const values = getQuery(event)
  const query = parseInput(contentBlockQuerySchema, {
    slug: values.slug,
    locale: values.locale,
    kind: values.kind
  })

  return listContentBlocks(query.slug, query.locale, query.kind)
})
