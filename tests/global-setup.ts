import type { FullConfig } from '@playwright/test';
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

/**
 * Global setup that logs in once and stores storageState.
 * This makes tests faster + more stable and is a common "senior" pattern.
 */
export default async function globalSetup(config: FullConfig) {
  const baseURL = process.env.SAUCE_BASE_URL ?? 'https://www.saucedemo.com';
  const username = process.env.SAUCE_USER ?? 'standard_user';
  const password = process.env.SAUCE_PASS ?? 'secret_sauce';

  // Store auth state in repo (safe: contains cookies/localStorage, not passwords).
  const storageDir = path.resolve(config.rootDir, '../storageState');
  const storageStatePath = path.join(storageDir, 'sauce.json');

  await mkdir(storageDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ baseURL });

  await page.goto('/');

  // In global setup, don't rely on testIdAttribute config. Use explicit selectors.
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  // Verify login succeeded.
  await page.waitForURL(/.*\/inventory\.html/);

  await page.context().storageState({ path: storageStatePath });
  await browser.close();
}
