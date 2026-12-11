import type { RunState } from '@/core/store/workspace';

export function rejectApplication(run: RunState, applicationCount: number): RunState {
  const credits = run.credits + 1;
  return {
    ...run,
    credits,
    peakCredits: Math.max(run.peakCredits, credits),
    rejected: run.rejected + 1,
    applicationIndex: (run.applicationIndex + 1) % applicationCount,
  };
}
