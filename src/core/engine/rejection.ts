import type { RunState } from '@/core/store/workspace';

export function rejectApplication(run: RunState, applicationCount: number): RunState {
  return {
    credits: run.credits + 1,
    rejected: run.rejected + 1,
    applicationIndex: (run.applicationIndex + 1) % applicationCount,
  };
}
