import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    // Export validation belongs to the build. In next dev it throws before
    // dynamicParams=false can reject unknown locales (including asset URLs).
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : 'export',
    trailingSlash: true,
    images: { unoptimized: true },
    // Use the TypeScript API in a worker thread; process spawning is restricted
    // in the validation environment. Type checking remains enabled.
    experimental: {
      globalNotFound: true,
      workerThreads: true,
      useTypeScriptCli: false,
    },
  };
}
