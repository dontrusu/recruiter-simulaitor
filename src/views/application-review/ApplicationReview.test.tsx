// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { applications } from '@/content/screen-content';
import { useWorkspaceStore } from '@/core/store/workspace';
import { ApplicationReview } from './ApplicationReview';

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('ApplicationReview', () => {
  it('shows the wallpaper while the preview is enabled', () => {
    const { rerender } = render(<ApplicationReview />);

    expect(screen.queryByTestId('meadow-wallpaper')).not.toBeInTheDocument();

    rerender(<ApplicationReview wallpaper />);

    expect(screen.getByTestId('meadow-wallpaper')).toBeVisible();

    rerender(<ApplicationReview />);

    expect(screen.queryByTestId('meadow-wallpaper')).not.toBeInTheDocument();
  });

  it('shows rejection feedback for the previous Application while exposing the next one', async () => {
    const user = userEvent.setup();
    render(<ApplicationReview />);

    await user.click(screen.getByRole('button', { name: 'Reject' }));

    const currentApplication = within(screen.getByRole('article', { name: 'Current application' }));
    expect(currentApplication.getByRole('heading', { name: applications[1].name })).toBeVisible();
    expect(screen.getByText('Rejection sent')).toBeInTheDocument();
    expect(screen.getByText(applications[0].name, { selector: 'h2' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: applications[0].name })).not.toBeInTheDocument();
  });
});
