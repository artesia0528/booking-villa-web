import { auth } from '~~/server/features/auth/auth'

export default defineEventHandler((event) => auth.handler(toWebRequest(event)))
