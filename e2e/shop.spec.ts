import { expect, test, type Page } from '@playwright/test';
import { shopUpgrades } from '../src/content/shop';

const creditsForFullCatalog = Math.max(
  ...shopUpgrades.map(({ requiredCredits }) => requiredCredits),
);

async function openCompleteShop(page: Page) {
  await page.goto('/');
  await page.evaluate(
    async ({ storeUrl, credits }) => {
      const { useWorkspaceStore }: typeof import('../src/core/store/workspace') = await import(
        storeUrl
      );
      useWorkspaceStore.setState(({ run }) => ({ run: { ...run, credits } }));
    },
    { storeUrl: '/src/core/store/workspace.ts', credits: creditsForFullCatalog },
  );
  return page.getByRole('region', { name: 'Shop' });
}

test('the complete Shop can be browsed by keyboard', async ({ page }) => {
  const shop = await openCompleteShop(page);
  const row = shop.getByRole('list', { name: 'Upgrade catalog' });
  const cards = row.getByRole('button');
  await expect(cards).toHaveCount(shopUpgrades.length);
  await row.focus();
  await expect(row).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => row.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('End');
  await expect(cards.last()).toBeInViewport();
});

test('Shop cards fit the handoff width without clipping their content', async ({ page }) => {
  const shop = await openCompleteShop(page);
  const cards = shop.getByRole('listitem');
  await expect(cards).toHaveCount(shopUpgrades.length);
  const geometry = await cards.evaluateAll((items) =>
    items.map((item) => ({
      width: item instanceof HTMLElement ? item.offsetWidth : 0,
      fits: item.scrollHeight <= item.clientHeight && item.scrollWidth <= item.clientWidth,
    })),
  );
  expect(geometry.every(({ width, fits }) => width === 114 && fits)).toBe(true);
});

test('the starting Taskbar shows local time and has no open windows', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-25T12:34:59Z') });
  await page.clock.pauseAt(new Date('2026-11-25T12:34:59Z'));
  await page.goto('/');
  const taskbar = page.getByRole('navigation', { name: 'Taskbar' });
  await expect(
    taskbar.getByRole('group', { name: 'Open windows' }).getByRole('button'),
  ).toHaveCount(0);
  const clock = taskbar.getByLabel('Local time');
  await expect(clock).toHaveAttribute('datetime', '2026-11-25T12:34:59.000Z');
  await page.clock.fastForward('00:02');
  await expect(clock).toHaveAttribute('datetime', '2026-11-25T12:35:01.000Z');
});
