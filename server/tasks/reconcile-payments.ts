import { reconcileDuePayments } from '../features/payments'

export default defineTask({
  meta: {
    name: 'payments:reconcile',
    description: 'Reconcile and expire stale payment sessions'
  },
  async run() {
    const results = await reconcileDuePayments()
    return { result: { reconciled: results.length } }
  }
})
