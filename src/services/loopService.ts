export function createLoopService(callback: () => Promise<void> | void, delay = 100) {
  let controller: AbortController | null = null
  let isRunning = false

  async function start() {
    if (isRunning) return
    controller = new AbortController()
    const signal = controller.signal
    isRunning = true

    while (!signal.aborted) {
      await sleep(delay)
      await callback()
    }

    isRunning = false
  }

  function stop() {
    controller?.abort()
    isRunning = false
  }

  return {
    start,
    stop,
    isRunning: () => isRunning,
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
