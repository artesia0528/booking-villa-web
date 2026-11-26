import { getQuery } from 'h3'
import { localeQuerySchema } from '../../../shared/schemas'
import { listVillas } from '../../features/villas'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const query = parseInput(localeQuerySchema, getQuery(event))
  return listVillas(query.locale)
})
