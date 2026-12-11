import type { ShopUpgrade } from '@/content/shop';
import type { RunState } from '@/core/store/workspace';

export function canPurchaseUpgrade(run: RunState, upgrade: ShopUpgrade): boolean {
  return !run.installedUpgrades.includes(upgrade.id) && run.credits >= upgrade.requiredCredits;
}

export function purchaseUpgrade(run: RunState, upgrade: ShopUpgrade): RunState {
  if (!canPurchaseUpgrade(run, upgrade)) return run;

  return {
    ...run,
    credits: run.credits - upgrade.requiredCredits,
    installedUpgrades: [...run.installedUpgrades, upgrade.id],
  };
}
