import { useWorkspaceStore } from '@/core/store/workspace';

import { ApplicationReview } from '@/views/application-review/ApplicationReview';
import { Shop } from '@/views/shop/Shop';
import { Taskbar } from './Taskbar';
import './monitor-screen.css';
import './rejection-credit.css';

function Counter({
  label,
  value,
  rejectionCount,
}: {
  label: string;
  value: string;
  rejectionCount?: number;
}) {
  const branded = rejectionCount !== undefined;

  return (
    <div className={`flex items-baseline gap-1 ${branded ? 'flex-row-reverse' : ''}`}>
      <dt className="text-xs text-foreground">{label}</dt>
      <dd className={`relative font-sans font-bold ${branded ? 'text-[32px]' : 'text-xs'}`}>
        <span data-testid={`counter-${label.toLowerCase()}`}>{value}</span>
        {rejectionCount !== undefined && rejectionCount > 0 && (
          <span key={rejectionCount} aria-hidden="true" className="rejection-credit">
            +1
          </span>
        )}
      </dd>
    </div>
  );
}

export function MonitorScreen({
  width,
  height,
  colors = false,
  wallpaper = false,
}: {
  width: number;
  height: number;
  colors?: boolean;
  wallpaper?: boolean;
}) {
  const credits = useWorkspaceStore((state) => state.run.credits);
  const rejected = useWorkspaceStore((state) => state.run.rejected);
  const installedUpgrades = useWorkspaceStore((state) => state.run.installedUpgrades);
  const showColors = colors || installedUpgrades.includes('office-color-pack');
  const showWallpaper = wallpaper || installedUpgrades.includes('desktop-wallpaper');
  const installedCount = installedUpgrades.length;

  return (
    <main
      aria-label="Talent.OS Screen"
      data-screen-composition
      data-color-mode={showColors ? 'color' : 'neutral'}
      className="absolute left-0 top-0 flex flex-col overflow-hidden border-2 border-foreground bg-background pt-2 font-sans text-foreground"
      style={{
        width,
        height,
      }}
    >
      <header className="grid h-[96px] shrink-0 grid-cols-[minmax(150px,1fr)_minmax(0,600px)_minmax(115px,1fr)] items-center gap-4 border-b-2 border-foreground px-3">
        <div>
          <span className="font-sans text-[32px] font-bold leading-[1.08] tracking-[-0.06em]">
            Talent.OS
          </span>
          <p className="mt-1 text-xs">Recruitment, as usual.</p>
          <p className="text-xs">
            <span aria-hidden="true" className="mr-1 inline-block h-2 w-2 bg-green-800" />1 open
            role ·{' '}
            <span aria-live="polite" aria-atomic="true">
              {installedCount === 0 ? 'No' : installedCount}{' '}
              {installedCount === 1 ? 'upgrade' : 'upgrades'} installed
            </span>
          </p>
        </div>
        <Shop colors={showColors} />
        <dl className="flex flex-col items-end leading-tight">
          <Counter label="Credits" value={String(credits)} rejectionCount={rejected} />
          <Counter label="rejected" value={String(rejected)} />
        </dl>
      </header>

      <ApplicationReview wallpaper={showWallpaper} />

      <div aria-hidden="true" className="h-[51px] shrink-0" />
      <Taskbar />
    </main>
  );
}
