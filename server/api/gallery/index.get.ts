import { getQuery } from 'h3'
import { galleryQuerySchema } from '../../../shared/schemas'
import { listGalleryItems } from '../../features/villas'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const values = getQuery(event)
  const query = parseInput(galleryQuerySchema, {
    villaId: values.villaId,
    category: values.category,
    locale: values.locale
  })

  return listGalleryItems(query)
})
