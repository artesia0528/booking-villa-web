import { expireHoldsTask } from '../../features/ops'

export default defineTask({
  meta: {
    name: 'bookings:expire-holds',
    description: 'Expire stale booking holds and release availability'
  },
  async run() {
    return { result: await expireHoldsTask() }
  }
})
