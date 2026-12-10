import { shopUpgrades } from '@/content/shop';
import { useWorkspaceStore } from '@/core/store/workspace';
import { UpgradeCard } from './UpgradeCard';

export function Shop({ colors = false }: { colors?: boolean }) {
  const credits = useWorkspaceStore((state) => state.run.credits);
  const visibleUpgrades = shopUpgrades.filter(
    ({ requiredCredits }, index) => index === 0 || credits >= Math.ceil(requiredCredits / 2),
  );

  return (
    <section aria-label="Shop" className="w-fit min-w-0 max-w-full justify-self-center">
      <ul
        aria-label="Upgrade catalog"
        tabIndex={0}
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
        {visibleUpgrades.map(({ name, requiredCredits }) => (
          <li key={name} className="flex w-[114px] shrink-0">
            <UpgradeCard
              name={name}
              requiredCredits={requiredCredits}
              disabled={credits < requiredCredits}
              colors={colors}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
