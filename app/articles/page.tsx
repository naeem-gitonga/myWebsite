import Footer from 'components/Footer/Footer';
import '../globals.css';
import ArticleTileView from 'components/ArticleTileView/ArticleTileView';
import AnalyticsTracker from '@/components/Analytics/AnalyticsTracker';
import { Metadata } from 'next';
import styles from './page.module.scss';

export function generateMetadata(): Metadata {
  return {
    title: 'My Articles',
    description:
      'Explore the blog of Naeem Gitonga as he shares his learnings in software engineering and DevOps. Naeem Gitonga',
  };
}

export default async function Blog(params: Params): Promise<React.JSX.Element> {
  const searchParams = await params.searchParams;
  const from = searchParams?.src ?? searchParams?.fromWebsite ?? "direct";
  const confirmed = searchParams?.subscribed === 'true';
  return (
    <div className={styles.pageLayout}>
      <AnalyticsTracker src={from} />
      <ArticleTileView sharedHeader confirmed={confirmed} />
      <Footer />
    </div>
  );
}
