import {defineConfig, devices} from '@playwright/test';

// 用 3100，和 npm start 的 3000 分開，兩個可以同時開著
const site = 'http://localhost:3100/aws-cert-learning/';
const onGitHub = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  timeout: 60_000, // 最長的頁面有 65 題，每一題都要點
  fullyParallel: true,
  workers: onGitHub ? '100%' : undefined,
  forbidOnly: onGitHub,
  // 第一次失敗、重試才通過的測試，報告會標成 flaky
  retries: onGitHub ? 1 : 0,
  reporter: [[onGitHub ? 'github' : 'list'], ['html', {open: 'never'}]],
  use: {
    baseURL: site,
    actionTimeout: 10_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: devices['Desktop Chrome'],
      testIgnore: '**/pages.spec.ts',
    },
    {
      // 窄的手機最容易超出畫面，所以每一頁都用這個寬度檢查。
      // 題目內容不會因為螢幕大小而改變，只在電腦尺寸檢查。
      name: 'phone',
      use: {...devices['Pixel 7'], viewport: {width: 360, height: 780}},
      testIgnore: '**/questions.spec.ts',
    },
  ],
  // 測的是 npm run build 產生的檔案，和正式上線的一樣
  webServer: {
    command: 'npm run serve -- --port 3100 --no-open',
    url: site,
    reuseExistingServer: !onGitHub,
  },
});
