import { Button } from '@/ui/button';
import { cn } from '@/ui/utils';
import { UpgradeIcon } from './UpgradeIcon';

export function UpgradeCard({
  name,
  requiredCredits,
  disabled,
  onPurchase,
  colors,
}: {
  name: string;
  requiredCredits: number;
  disabled: boolean;
  onPurchase: () => void;
  colors: boolean;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      disabled={disabled}
      onClick={onPurchase}
      className="group h-auto w-full items-stretch border-0 px-0 pb-0.5 text-left whitespace-normal transition-none hover:bg-transparent focus-visible:ring-0 active:not-aria-[haspopup]:translate-y-0 disabled:pointer-events-auto disabled:opacity-100"
    >
      <span
        className={cn(
          'flex min-h-12 flex-1 items-center gap-2 border bg-card px-2 py-1 text-xs leading-[1.2] font-medium',
          disabled
            ? 'border-input text-muted-foreground'
            : 'border-foreground text-foreground shadow-[inset_0_-2px_var(--foreground)] group-hover:bg-background group-focus-visible:outline-3 group-focus-visible:-outline-offset-3 group-focus-visible:outline-brand group-active:shadow-none motion-safe:group-active:translate-y-0.5',
        )}
      >
        <UpgradeIcon name={name} line={!colors} />
        <span className="min-w-0">
          <span className="block">{name}</span>{' '}
          <span className="block font-mono text-[10px] font-normal whitespace-nowrap">
            {requiredCredits} {requiredCredits === 1 ? 'Credit' : 'Credits'}
          </span>
        </span>
      </span>
    </Button>
  );
}
