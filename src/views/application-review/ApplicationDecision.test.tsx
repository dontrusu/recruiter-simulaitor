// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { useWorkspaceStore } from '@/core/store/workspace';
import { ApplicationDecision } from './ApplicationDecision';

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('ApplicationDecision', () => {
  it('records one Rejection when the Reject button is pressed', async () => {
    const user = userEvent.setup();
    render(<ApplicationDecision />);

    await user.click(screen.getByRole('button', { name: 'Reject' }));

    expect(useWorkspaceStore.getState().run.rejected).toBe(1);
  });

  it('keeps the unavailable interview action keyboard-focusable and explains why', async () => {
    const user = userEvent.setup();
    render(<ApplicationDecision />);
    const invite = screen.getByRole('button', { name: 'Invite to interview' });

    await user.tab();
    await user.tab();

    expect(invite).toHaveFocus();
    expect(invite).toHaveAttribute('aria-disabled', 'true');
    expect(invite).toHaveAccessibleDescription(
      'The candidate does not meet the role requirements.',
    );
  });
});
