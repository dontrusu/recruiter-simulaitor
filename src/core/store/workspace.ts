import { create } from 'zustand';
import { applications } from '@/content/screen-content';
import { shopUpgrades, type UpgradeId } from '@/content/shop';
import { purchaseUpgrade } from '@/core/engine/purchase';
import { rejectApplication } from '@/core/engine/rejection';
import type { CameraState } from '../engine/camera';

export type RunState = {
  credits: number;
  peakCredits: number;
  installedUpgrades: readonly UpgradeId[];
  rejected: number;
  applicationIndex: number;
};

type WorkspaceStore = {
  run: RunState;
  camera: CameraState;
  reject: () => void;
  purchaseUpgrade: (id: UpgradeId) => void;
  setCamera: (camera: CameraState) => void;
};

export const useWorkspaceStore = create<WorkspaceStore>((set) => ({
  run: { credits: 0, peakCredits: 0, installedUpgrades: [], rejected: 0, applicationIndex: 0 },
  camera: 'Screen',
  reject: () => set((state) => ({ run: rejectApplication(state.run, applications.length) })),
  purchaseUpgrade: (id) => {
    const upgrade = shopUpgrades.find((entry) => entry.id === id);
    if (!upgrade) return;

    set((state) => {
      const run = purchaseUpgrade(state.run, upgrade);
      return run === state.run ? state : { run };
    });
  },
  setCamera: (camera) => set({ camera }),
}));
