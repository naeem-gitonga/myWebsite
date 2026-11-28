import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import About, { generateMetadata } from '../page';

jest.mock('@/components/AboutMe/AboutMe', () => ({
  __esModule: true,
  default: () => <div data-testid="about-me" />,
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

describe('about page', () => {
  it('renders analytics and about content', async () => {
    const element = await About({
      searchParams: Promise.resolve({ src: 'ref' }),
    } as any);
    const { getByTestId } = render(element);
    expect(getByTestId('analytics')).toHaveTextContent('ref');
    expect(getByTestId('about-me')).toBeInTheDocument();
  });

  it('defaults src to direct', async () => {
    const element = await About({
      searchParams: Promise.resolve({}),
    } as any);
    const { getByTestId } = render(element);
    expect(getByTestId('analytics')).toHaveTextContent('direct');
  });

  it('generates metadata', () => {
    const metadata = generateMetadata();
    expect(metadata.title).toBe('About Naeem Gitonga');
  });
});
