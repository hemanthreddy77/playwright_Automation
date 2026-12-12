import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Select environment: uses ENV from the terminal, otherwise defaults to qa
const env = process.env.ENV || 'qa';

// Path: project folder -> .env folder -> .env.qa file
const envPath = path.resolve(__dirname, '.env', `.env.${env}`);

// Load selected environment file
const result = dotenv.config({ path: envPath });

// Stop the run if the file can't be loaded
if (result.error) {
  throw new Error(`Could not load env file: ${envPath}`);
}

console.log(`Running in ${env.toUpperCase()} environment`);

export default defineConfig({

  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests
  retries: 1,

  // Workers
  workers: process.env.CI ? 1 : undefined,

  // HTML report
  reporter: 'html',

  // Shared settings for all tests
  use: {

    // Base URL from the env file
    baseURL: process.env.base_Url,

    // Capture screenshot only when a test fails
    screenshot: 'only-on-failure',

    // Capture trace when a test is retried
    trace: 'on-first-retry',

    // Retain video when a test fails
    // video: 'retain-on-failure',

  },

  // Browser projects
  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

  ],

});