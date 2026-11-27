export async function simulateLatency(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300))
}
