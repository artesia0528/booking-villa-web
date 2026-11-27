import { reconcilePaymentsTask } from '../features/ops'

export default defineTask({
  meta: {
    name: 'payments:reconcile',
    description: 'Reconcile and expire stale payment sessions'
  },
  async run() {
    return { result: await reconcilePaymentsTask() }
  }
})
