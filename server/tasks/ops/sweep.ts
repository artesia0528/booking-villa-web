import { opsSweepTask } from '../../features/ops'

export default defineTask({
  meta: {
    name: 'ops:sweep',
    description: 'Reconcile payments then expire stale booking holds'
  },
  async run() {
    return { result: await opsSweepTask() }
  }
})
