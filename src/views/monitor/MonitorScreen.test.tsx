// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { useWorkspaceStore } from '@/core/store/workspace';
import { MonitorScreen } from './MonitorScreen';

afterEach(() => {
  cleanup();
  useWorkspaceStore.setState({ run: useWorkspaceStore.getInitialState().run });
});

describe('MonitorScreen', () => {
  it('shows the Shop, current Application, and Taskbar on the Screen', () => {
    render(<MonitorScreen width={1600} height={1000} />);

    const monitor = within(screen.getByRole('main', { name: 'Talent.OS Screen' }));
    expect(monitor.getByRole('region', { name: 'Shop' })).toBeInTheDocument();
    expect(monitor.getByRole('article', { name: 'Current application' })).toBeInTheDocument();
    expect(monitor.getByRole('navigation', { name: 'Taskbar' })).toBeInTheDocument();
  });

  it('resizes the Screen when its dimensions change', () => {
    const { rerender } = render(<MonitorScreen width={1600} height={1000} />);
    const monitor = screen.getByRole('main', { name: 'Talent.OS Screen' });

    expect(monitor).toHaveStyle({ width: '1600px', height: '1000px' });

    rerender(<MonitorScreen width={1120} height={1200} />);

    expect(monitor).toHaveStyle({ width: '1120px', height: '1200px' });
  });

  it('shows the Credits and Rejection count from the active run', () => {
    useWorkspaceStore.setState({ run: { credits: 3, rejected: 7, applicationIndex: 0 } });
    render(<MonitorScreen width={1600} height={1000} />);

    expect(screen.getByTestId('counter-credits')).toHaveTextContent(/^3$/);
    expect(screen.getByTestId('counter-rejected')).toHaveTextContent(/^7$/);
  });

  it('updates both counters after a Rejection', async () => {
    const user = userEvent.setup();
    render(<MonitorScreen width={1600} height={1000} />);

    await user.click(screen.getByRole('button', { name: 'Reject' }));

    expect(screen.getByTestId('counter-credits')).toHaveTextContent(/^1$/);
    expect(screen.getByTestId('counter-rejected')).toHaveTextContent(/^1$/);
  });

  it('shows a single decorative +1 after successive Rejections', async () => {
    const user = userEvent.setup();
    render(<MonitorScreen width={1600} height={1000} />);
    const reject = screen.getByRole('button', { name: 'Reject' });

    expect(screen.queryByText('+1')).not.toBeInTheDocument();

    await user.click(reject);
    await user.click(reject);

    expect(screen.getByText('+1')).toHaveAttribute('aria-hidden', 'true');
  });
});
