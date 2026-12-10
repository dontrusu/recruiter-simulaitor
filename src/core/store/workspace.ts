import { create } from 'zustand';
import { applications } from '@/content/screen-content';
import { rejectApplication } from '@/core/engine/rejection';
import type { CameraState } from '../engine/camera';

export type RunState = {
  credits: number;
  rejected: number;
  applicationIndex: number;
};

type WorkspaceStore = {
  run: RunState;
  camera: CameraState;
  reject: () => void;
  setCamera: (camera: CameraState) => void;
};

export const useWorkspaceStore = create<WorkspaceStore>((set) => ({
  run: { credits: 0, rejected: 0, applicationIndex: 0 },
  camera: 'Screen',
  reject: () => set((state) => ({ run: rejectApplication(state.run, applications.length) })),
  setCamera: (camera) => set({ camera }),
}));
