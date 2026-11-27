import { getRouterParams } from 'h3'
import { bookingLookupSchema } from '../../../../../shared/schemas'
import { requireBookingPermission } from '../../../../features/auth/guards'
import { cancelAdminBooking } from '../../../../features/bookings'
import { throwDomainError } from '../../../../utils/domain-errors'
import { parseInput } from '../../../../utils/validation'

export default defineEventHandler(async (event) => {
  await requireBookingPermission(event, 'update')
  const params = getRouterParams(event)
  const query = parseInput(bookingLookupSchema, { code: String(params.code ?? '') })

  try {
    return await cancelAdminBooking(query.code)
  } catch (error) {
    throwDomainError(error)
  }
})
