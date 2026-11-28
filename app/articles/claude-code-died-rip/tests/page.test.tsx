import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Article, { generateMetadata } from '../page';

jest.mock('@/components/Articles/ClaudeCodeDiedRip/ClaudeCodeDiedRip', () => ({
  __esModule: true,
  default: () => <div data-testid="claude-code-died-rip" />,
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

describe('claude-died-rip page', () => {
  it('renders article and analytics', async () => {
    const element = await Article({
      searchParams: Promise.resolve({ src: 'ref' }),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('ref');
    expect(screen.getByTestId('claude-code-died-rip')).toBeInTheDocument();
  });

  it('defaults src to direct', async () => {
    const element = await Article({
      searchParams: Promise.resolve({}),
    } as any);
    render(element);
    expect(screen.getByTestId('analytics')).toHaveTextContent('direct');
  });

  it('generates metadata with title, description, and OG image', () => {
    const metadata = generateMetadata();
    expect(metadata.description).toBe(
      'I built a coding CLI tool with a local model. Then it beat the original.'
    );
    const images = (metadata.openGraph as any)?.images as any[];
    expect(images[0].url).toContain('claude-died-rip-og.webp');
  });
});
