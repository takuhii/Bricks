import { spawn, execSync } from 'node:child_process';
import { resolve } from 'node:path';

export interface DockerRunOptions {
  /** Docker image to use */
  image: string;
  /** CLI arguments to pass to the VRT runner inside the container */
  args: string[];
  /** Project root to mount into the container */
  projectRoot: string;
}

/**
 * Check if Docker is available and running.
 */
export function isDockerAvailable(): boolean {
  try {
    execSync('docker info', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/**
 * Detect whether the current platform requires Docker for consistent rendering.
 */
export function requiresDocker(platform: string = process.platform): boolean {
  return platform === 'darwin' || platform === 'win32';
}

/**
 * Run the VRT tool inside a Docker container with the pinned Playwright image.
 *
 * @param options - Docker run configuration
 * @returns Exit code from the container
 */
export async function runInDocker(options: DockerRunOptions): Promise<number> {
  const { image, args, projectRoot } = options;

  if (!isDockerAvailable()) {
    console.error(
      'Error: Docker is not installed or not running. Docker is required for VRT on macOS/Windows.'
    );
    console.error(
      'Please install Docker Desktop from https://www.docker.com/products/docker-desktop/'
    );
    process.exit(1);
  }

  const absoluteRoot = resolve(projectRoot);

  const dockerArgs = [
    'run',
    '--rm',
    '-v',
    `${absoluteRoot}:/app`,
    '-w',
    '/app',
    '--network',
    'host',
    image,
    'node',
    '--loader',
    'ts-node/esm',
    'packages/vrt/src/index.ts',
    ...args,
  ];

  return new Promise<number>((resolve, reject) => {
    const child = spawn('docker', dockerArgs, {
      stdio: ['inherit', 'pipe', 'pipe'],
    });

    // Stream stdout
    child.stdout?.on('data', (data: Buffer) => {
      process.stdout.write(data);
    });

    // Stream stderr
    child.stderr?.on('data', (data: Buffer) => {
      process.stderr.write(data);
    });

    child.on('close', (code) => {
      resolve(code ?? 1);
    });

    child.on('error', (err) => {
      reject(new Error(`Failed to start Docker container: ${err.message}`));
    });
  });
}
