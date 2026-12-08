// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { applications } from '@/content/screen-content';
import { useWorkspaceStore } from '@/core/store/workspace';
import { CandidateCard } from './CandidateCard';

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('CandidateCard', () => {
  it('shows the current Application and follows the run after a Rejection', () => {
    render(<CandidateCard />);

    expect(screen.getByRole('heading', { name: applications[0].name })).toBeInTheDocument();

    act(() => useWorkspaceStore.getState().reject());

    expect(screen.getByRole('heading', { name: applications[1].name })).toBeInTheDocument();
  });

  it('shows the requested Application when an index is supplied', () => {
    useWorkspaceStore.getState().reject();
    const { rerender } = render(<CandidateCard indexOverride={0} />);

    expect(screen.getByRole('heading', { name: applications[0].name })).toBeInTheDocument();

    rerender(<CandidateCard />);

    expect(screen.getByRole('heading', { name: applications[1].name })).toBeInTheDocument();
  });

  it('falls back to the first Application if the requested index is out of range', () => {
    render(<CandidateCard indexOverride={applications.length} />);

    expect(screen.getByRole('heading', { name: applications[0].name })).toBeInTheDocument();
  });

  it('shows the Application details and cover letter in the candidate card', () => {
    const application = applications[1];
    render(<CandidateCard indexOverride={1} />);

    const card = within(screen.getByRole('article', { name: 'Current application' }));
    expect(
      card.getByText(`Application #${application.number} · ${application.status}`),
    ).toBeVisible();
    expect(card.getByText(application.location)).toBeVisible();
    expect(card.getByRole('blockquote')).toHaveTextContent(application.coverLetter);
  });

  it('shows experience in years and includes months when there is a remainder', () => {
    const application = applications[0];
    render(<CandidateCard indexOverride={0} />);

    const experience = [
      { label: 'React', totalMonths: application.reactMonths },
      { label: 'TypeScript', totalMonths: application.typescriptMonths },
    ];

    for (const { label, totalMonths } of experience) {
      const term = screen.getByText(label, { selector: 'dt' });
      const value = within(term.parentElement!).getByRole('definition').textContent ?? '';
      const match = /^(\d+) yrs(?: ([1-9]|1[01]) mo)?$/.exec(value);

      expect(match, `${label} experience`).not.toBeNull();
      const [, years, months = '0'] = match!;
      expect(Number(years) * 12 + Number(months)).toBe(totalMonths);
    }
  });
});
