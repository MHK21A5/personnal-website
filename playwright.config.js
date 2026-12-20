import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: /.*\.spec\.js/,
  use: {
    baseURL: 'file:///C:/Users/user/Documents/ChatGPT/personnal-website',
  },
});