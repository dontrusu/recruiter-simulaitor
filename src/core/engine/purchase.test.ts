import { expect, it } from 'vitest';
import type { ShopUpgrade } from '@/content/shop';
import type { RunState } from '@/core/store/workspace';
import { purchaseUpgrade } from './purchase';

const upgrade: ShopUpgrade = { id: 'desktop-wallpaper', name: 'Test Upgrade', requiredCredits: 2 };
const run: RunState = {
  credits: 5,
  peakCredits: 5,
  installedUpgrades: [],
  rejected: 5,
  applicationIndex: 2,
};

it('spends the price and installs the Upgrade in one purchase', () => {
  expect(purchaseUpgrade(run, upgrade)).toEqual({
    ...run,
    credits: 3,
    installedUpgrades: [upgrade.id],
  });
});

it('does not buy an Upgrade when the balance is below its price', () => {
  const lowBalance = { ...run, credits: 1 };
  expect(purchaseUpgrade(lowBalance, upgrade)).toEqual(lowBalance);
});

it('does not charge again for an installed Upgrade', () => {
  const afterPurchase = purchaseUpgrade(run, upgrade);
  expect(purchaseUpgrade(afterPurchase, upgrade)).toEqual(afterPurchase);
});
