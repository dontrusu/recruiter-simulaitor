// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Monitor } from './Monitor';

afterEach(() => {
  cleanup();
});

describe('Monitor', () => {
  it('keeps the frame decorative and the live Screen operable', async () => {
    const user = userEvent.setup();
    render(
      <Monitor width={1600} height={1000}>
        <button>Reject</button>
      </Monitor>,
    );

    expect(screen.getByRole('presentation')).toBeInTheDocument();

    await user.tab();

    expect(screen.getByRole('button', { name: 'Reject' })).toHaveFocus();
  });

  it('scales the live Screen from the top-left corner of the aperture', () => {
    render(
      <Monitor width={1600} height={1000}>
        <main aria-label="Talent.OS Screen" />
      </Monitor>,
    );

    const liveScreen = screen.getByRole('main', { name: 'Talent.OS Screen' });
    expect(liveScreen.parentElement).toHaveStyle({
      transform: 'scale(0.5)',
      transformOrigin: 'top left',
    });
  });

  it('keeps the aperture anchored while sizing it to half the Screen dimensions', () => {
    const { rerender } = render(
      <Monitor width={1600} height={1000}>
        <main aria-label="Talent.OS Screen" />
      </Monitor>,
    );

    const liveScreen = screen.getByRole('main', { name: 'Talent.OS Screen' });
    const aperture = liveScreen.parentElement?.parentElement;
    expect(aperture).toHaveStyle({ left: '400px', top: '200px', width: '800px', height: '500px' });

    rerender(
      <Monitor width={1120} height={1200}>
        <main aria-label="Talent.OS Screen" />
      </Monitor>,
    );

    expect(aperture).toHaveStyle({ left: '400px', top: '200px', width: '560px', height: '600px' });
  });
});
