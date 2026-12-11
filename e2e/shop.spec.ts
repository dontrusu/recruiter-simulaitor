import { expect, test, type Page } from '@playwright/test';
import { shopUpgrades } from '../src/content/shop';

const creditsForFullCatalog = Math.max(
  ...shopUpgrades.map(({ requiredCredits }) => requiredCredits),
);

function tabToButton(browserName: string) {
  return browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
}

async function openCompleteShop(page: Page) {
  await page.goto('/');
  await page.evaluate(
    async ({ storeUrl, credits }) => {
      const { useWorkspaceStore }: typeof import('../src/core/store/workspace') = await import(
        storeUrl
      );
      useWorkspaceStore.setState(({ run }) => ({ run: { ...run, credits, peakCredits: credits } }));
    },
    { storeUrl: '/src/core/store/workspace.ts', credits: creditsForFullCatalog },
  );
  return page.getByRole('region', { name: 'Shop' });
}

test('the complete Shop can be browsed by keyboard', async ({ page, browserName }) => {
  const shop = await openCompleteShop(page);
  const row = shop.getByRole('list', { name: 'Upgrade catalog' });
  const cards = row.getByRole('button');
  await expect(cards).toHaveCount(shopUpgrades.length);
  await row.focus();
  await expect(row).toBeFocused();
  for (const card of await cards.all()) {
    await page.keyboard.press(tabToButton(browserName));
    await expect(card).toBeFocused();
  }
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

test('buying an Upgrade by keyboard removes its card and keeps focus in the Shop', async ({
  page,
}) => {
  const upgrade = shopUpgrades[0];
  const shop = await openCompleteShop(page);
  const catalog = shop.getByRole('list', { name: 'Upgrade catalog' });
  const card = catalog.getByRole('button').filter({
    has: page.getByText(upgrade.name, { exact: true }),
  });

  await card.focus();
  await page.keyboard.press('Enter');

  await expect(card).toHaveCount(0);
  await expect(catalog).toBeFocused();
  await expect(page.getByTestId('counter-credits')).toHaveText(
    String(creditsForFullCatalog - upgrade.requiredCredits),
  );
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
