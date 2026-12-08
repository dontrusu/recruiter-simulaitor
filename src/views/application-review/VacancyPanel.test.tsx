// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { vacancy } from '@/content/screen-content';
import { VacancyPanel } from './VacancyPanel';

afterEach(() => {
  cleanup();
});

describe('VacancyPanel', () => {
  it('shows the Vacancy title', () => {
    render(<VacancyPanel />);

    const panel = within(screen.getByRole('region', { name: 'Vacancy' }));
    expect(panel.getByRole('heading', { name: vacancy.title })).toBeVisible();
  });

  it('lists the requirements for the Vacancy', () => {
    render(<VacancyPanel />);

    const list = within(screen.getByRole('list'));
    const requirements = list.getAllByRole('listitem').map((item) => item.textContent);

    expect(requirements).toEqual(
      vacancy.requirements.map((requirement) => requirement.replace(' · ', '')),
    );
  });
});
