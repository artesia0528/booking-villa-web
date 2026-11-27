import { listFaqs } from '../repository.mock'

export function useFaqs() {
  return useAsyncData('public-faqs', listFaqs, { default: () => [] })
}
