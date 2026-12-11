import { useRef } from 'react';
import { shopUpgrades, type UpgradeId } from '@/content/shop';
import { canPurchaseUpgrade } from '@/core/engine/purchase';
import { useWorkspaceStore } from '@/core/store/workspace';
import { UpgradeCard } from './UpgradeCard';

export function Shop({ colors = false }: { colors?: boolean }) {
  const run = useWorkspaceStore((state) => state.run);
  const purchaseUpgrade = useWorkspaceStore((state) => state.purchaseUpgrade);
  const catalog = useRef<HTMLUListElement>(null);
  const visibleUpgrades = shopUpgrades.filter(
    ({ id, requiredCredits }, index) =>
      !run.installedUpgrades.includes(id) &&
      (index === 0 || run.peakCredits >= Math.ceil(requiredCredits / 2)),
  );

  function handlePurchase(upgradeId: UpgradeId) {
    purchaseUpgrade(upgradeId);
    catalog.current?.focus({ preventScroll: true });
  }

  return (
    <section aria-label="Shop" className="w-fit min-w-0 max-w-full justify-self-center">
      <ul
        ref={catalog}
        aria-label="Upgrade catalog"
        tabIndex={visibleUpgrades.length > 0 ? 0 : -1}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollBy({ left: event.key === 'ArrowRight' ? 122 : -122 });
          } else if (event.key === 'End' || event.key === 'Home') {
            event.preventDefault();
            event.currentTarget.scrollLeft =
              event.key === 'End' ? event.currentTarget.scrollWidth : 0;
          }
        }}
        className="flex gap-2 overflow-x-auto pb-1 focus-visible:outline-3 focus-visible:outline-brand"
      >
        {visibleUpgrades.map((upgrade) => (
          <li key={upgrade.id} className="flex w-[114px] shrink-0">
            <UpgradeCard
              name={upgrade.name}
              requiredCredits={upgrade.requiredCredits}
              disabled={!canPurchaseUpgrade(run, upgrade)}
              onPurchase={() => handlePurchase(upgrade.id)}
              colors={colors}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
