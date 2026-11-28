import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Article, { generateMetadata } from '../page';

jest.mock('@/components/Articles/SamLambdaMongoDB/SamLambdaMongoDB', () => ({
  __esModule: true,
  default: () => <div data-testid="sam-lambda" />,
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

describe('sam-lambda-mongodb page', () => {
  it('renders article and analytics', async () => {
    const element = await Article({
      searchParams: Promise.resolve({ src: 'ref' }),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('ref');
    expect(screen.getByTestId('sam-lambda')).toBeInTheDocument();
  });

  it('defaults src to direct', async () => {
    const element = await Article({
      searchParams: Promise.resolve({}),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('direct');
  });

  it('generates metadata', () => {
    const metadata = generateMetadata();
    expect(metadata.title).toBe('Deploy GoLang Lambda With MongoDB using AWS SAM (Part 3)');
  });
});
