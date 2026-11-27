import { getQuery } from 'h3'
import { adminBookingListQuerySchema } from '../../../../shared/schemas'
import { requireBookingPermission } from '../../../features/auth/guards'
import { listAdminBookings } from '../../../features/bookings'
import { parseInput } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  await requireBookingPermission(event, 'read')
  const query = parseInput(adminBookingListQuerySchema, getQuery(event))
  return listAdminBookings(query)
})
