import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import DonatePage from '../page';

jest.mock('@/components/Donate/Donate', () => ({
  __esModule: true,
  default: () => <div data-testid="donate" />,
}));

jest.mock('@/components/Footer/Footer', () => ({
  __esModule: true,
  default: () => <div data-testid="footer" />,
}));

jest.mock('@/components/Analytics/AnalyticsTracker', () => ({
  __esModule: true,
  default: ({ src }: { src: string }) => (
    <div data-testid="analytics">{src}</div>
  ),
}));

describe('donate page', () => {
  it('renders donate and analytics', async () => {
    const element = await DonatePage({
      searchParams: Promise.resolve({ src: 'ref' }),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('ref');
    expect(screen.getByTestId('donate')).toBeInTheDocument();
  });

  it('defaults src to direct', async () => {
    const element = await DonatePage({
      searchParams: Promise.resolve({}),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('direct');
  });
});
