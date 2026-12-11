// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ShopUpgrade } from '@/content/shop';
import { useWorkspaceStore } from '@/core/store/workspace';
import { Shop } from './Shop';

vi.mock(import('@/content/shop'), () => ({
  shopUpgrades: [
    { id: 'desktop-wallpaper', name: 'Starting Upgrade', requiredCredits: 2 },
    { id: 'office-color-pack', name: 'Second Upgrade', requiredCredits: 3 },
  ] satisfies ShopUpgrade[],
}));

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('Shop', () => {
  it('shows only the starting card when no Credits have been earned', () => {
    render(<Shop />);

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Starting Upgrade 2 Credits' })).toBeDisabled();
    expect(screen.getByText('2 Credits')).toBeVisible();
  });

  it('reveals the next card at half its price and enables it at full price', () => {
    useWorkspaceStore.setState(({ run }) => ({ run: { ...run, credits: 1, peakCredits: 1 } }));
    render(<Shop />);
    const upgrade = { name: 'Second Upgrade 3 Credits' };

    expect(screen.queryByRole('button', upgrade)).not.toBeInTheDocument();

    act(() => useWorkspaceStore.getState().reject());

    expect(screen.getByRole('button', upgrade)).toBeDisabled();

    act(() => useWorkspaceStore.getState().reject());

    expect(screen.getByRole('button', upgrade)).toBeEnabled();
  });

  it('removes the purchased card and keeps another revealed card after spending', async () => {
    const user = userEvent.setup();
    useWorkspaceStore.setState(({ run }) => ({ run: { ...run, credits: 2, peakCredits: 2 } }));
    render(<Shop />);
    const affordable = { name: 'Starting Upgrade 2 Credits' };
    const revealed = { name: 'Second Upgrade 3 Credits' };

    expect(screen.getByRole('button', revealed)).toBeDisabled();

    await user.click(screen.getByRole('button', affordable));

    expect(screen.queryByRole('button', affordable)).not.toBeInTheDocument();
    expect(screen.getByRole('button', revealed)).toBeDisabled();
  });
});
