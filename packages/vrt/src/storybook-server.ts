import {
  spawn,
  type ChildProcess,
  type SpawnOptions,
} from 'node:child_process';

export interface StorybookServerOptions {
  /** Storybook URL to check/connect to */
  url: string;
  /** Command to start Storybook (default: 'yarn storybook --ci') */
  command?: string;
  /** Timeout in ms to wait for server readiness (default: 60000) */
  timeout?: number;
}

/**
 * Check if Storybook is already running at the given URL.
 */
export async function isStorybookRunning(url: string): Promise<boolean> {
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/index.json`, {
      signal: AbortSignal.timeout(3000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Start a Storybook server and wait for it to be ready.
 * Returns the child process for later cleanup.
 *
 * If Storybook is already running at the URL, returns null (no process to manage).
 */
export async function startStorybookServer(
  options: StorybookServerOptions
): Promise<ChildProcess | null> {
  const { url, command = 'yarn storybook --ci', timeout = 60000 } = options;

  // Check if already running
  if (await isStorybookRunning(url)) {
    console.log(`Storybook already running at ${url}`);
    return null;
  }

  console.log(`Starting Storybook: ${command}`);

  const [cmd, ...args] = command.split(' ');
  const spawnOptions: SpawnOptions = {
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: false,
  };
  const child: ChildProcess = spawn(cmd!, args, spawnOptions);

  // Wait for readiness
  const startTime = Date.now();
  const pollInterval = 2000;

  while (Date.now() - startTime < timeout) {
    if (await isStorybookRunning(url)) {
      console.log(`Storybook ready at ${url}`);
      return child;
    }
    await sleep(pollInterval);
  }

  // Timeout — kill the process and throw
  child.kill('SIGTERM');
  throw new Error(
    `Storybook failed to start within ${timeout / 1000}s. Check that "${command}" works locally.`
  );
}

/**
 * Gracefully shut down a Storybook server process.
 */
export function stopStorybookServer(child: ChildProcess | null): void {
  if (!child) return;

  child.kill('SIGTERM');

  // Force kill after 5s if still running
  setTimeout(() => {
    if (!child.killed) {
      child.kill('SIGKILL');
    }
  }, 5000);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
