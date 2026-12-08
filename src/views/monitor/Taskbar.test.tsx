// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useWorkspaceStore } from '@/core/store/workspace';
import { Taskbar } from './Taskbar';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  useWorkspaceStore.setState(useWorkspaceStore.getInitialState());
});

describe('Taskbar', () => {
  it('starts with no open window buttons', () => {
    render(<Taskbar />);

    const openWindows = within(screen.getByRole('group', { name: 'Open windows' }));
    expect(openWindows.queryByRole('button')).not.toBeInTheDocument();
  });

  it('marks the selected demonstration window as active', async () => {
    const user = userEvent.setup();
    useWorkspaceStore.getState().setPreset('mid');
    render(<Taskbar />);

    const openWindows = within(screen.getByRole('group', { name: 'Open windows' }));
    const loFi = openWindows.getByRole('button', { name: /^Lo-Fi/ });
    const calmCorner = openWindows.getByRole('button', { name: /^Calm Corner/ });

    await user.click(loFi);
    expect(openWindows.getByRole('button', { pressed: true })).toBe(loFi);

    await user.click(calmCorner);
    expect(openWindows.getByRole('button', { pressed: true })).toBe(calmCorner);
  });

  it('updates the displayed local time as the clock advances', () => {
    vi.useFakeTimers();
    const before = new Date(2026, 0, 1, 10, 59, 59);
    vi.setSystemTime(before);
    render(<Taskbar />);
    const clock = screen.getByLabelText('Local time');
    const previousText = clock.textContent;

    act(() => vi.advanceTimersByTime(1000));

    expect(clock).toHaveAttribute('datetime', new Date(2026, 0, 1, 11).toISOString());
    expect(clock.textContent).not.toBe(previousText);
  });
});
