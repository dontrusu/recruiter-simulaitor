// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useWorkspaceStore } from '@/core/store/workspace';
import { Shop } from './Shop';

vi.mock(import('@/content/shop'), () => ({
  shopUpgrades: [
    { name: 'Starting Upgrade', requiredCredits: 5 },
    { name: 'Second Upgrade', requiredCredits: 2 },
    { name: 'Third Upgrade', requiredCredits: 3 },
  ],
}));

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('Shop', () => {
  it('shows only the starting card when no Credits have been earned', () => {
    render(<Shop />);

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Starting Upgrade 5 Credits' })).toBeDisabled();
    expect(screen.getByText('5 Credits')).toBeVisible();
  });

  it.each([
    { name: 'Second Upgrade', revealAt: 1, cost: 2 },
    { name: 'Third Upgrade', revealAt: 2, cost: 3 },
  ])(
    'shows $name at $revealAt Credits and enables it at $cost Credits',
    ({ name, revealAt, cost }) => {
      useWorkspaceStore.setState({
        run: { ...useWorkspaceStore.getInitialState().run, credits: revealAt - 1 },
      });
      render(<Shop />);

      const upgrade = { name: `${name} ${cost} Credits` };
      expect(screen.queryByRole('button', upgrade)).not.toBeInTheDocument();

      act(() => useWorkspaceStore.getState().reject());

      expect(screen.getByRole('button', upgrade)).toBeDisabled();

      act(() => useWorkspaceStore.getState().reject());

      expect(screen.getByRole('button', upgrade)).toBeEnabled();
    },
  );

  it('enables the starting card when its threshold is reached', () => {
    useWorkspaceStore.setState({
      run: { ...useWorkspaceStore.getInitialState().run, credits: 4 },
    });
    render(<Shop />);

    const startingCard = screen.getByRole('button', { name: /^Starting Upgrade\b/ });
    expect(startingCard).toBeDisabled();

    act(() => useWorkspaceStore.getState().reject());

    expect(startingCard).toBeEnabled();
  });
});
