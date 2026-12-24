import { defineConfig } from 'vitest/config';

// "npm test" runs unit and deploy. The server tests need the site running in Docker.
export default defineConfig({
  test: {
    projects: [
      { test: { name: 'unit', include: ['tests/unit/**/*.test.ts'] } },
      { test: { name: 'deploy', include: ['tests/deploy/**/*.test.mjs'], testTimeout: 60_000, hookTimeout: 30_000 } },
      { test: { name: 'server', include: ['tests/server/**/*.test.mjs'], testTimeout: 30_000 } },
    ],
  },
});
