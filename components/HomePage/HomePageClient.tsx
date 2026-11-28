'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from '@/app/page.module.css';
import Header from 'components/Header/Header';
import AboutMe from 'components/AboutMe/AboutMe';
import Footer from 'components/Footer/Footer';
import useInfoLog from 'hooks/useInfoLog';
import Script from 'next/script';
import Donate from 'components/Donate/Donate';
import ReturnArrow from 'components/ReturnArrow/ReturnArrow';
import ArticleTileView from 'components/ArticleTileView/ArticleTileView';
import ShoppingCartIcon from 'components/ShoppingCartIcon/ShoppingCartIcon';
import particlesParams from 'utils/particlesParams.json';
import PromoBanner from '@/components/PromoBanner/PromoBanner';
import AnalyticsTracker from '@/components/Analytics/AnalyticsTracker';

export default function HomePageClient() {
  const searchParams = useSearchParams();
  const from = searchParams?.get('src') ?? searchParams?.get('fromWebsite') ?? 'direct';

  useInfoLog();
  useEffect(() => {
    if (window.particlesJS) {
      window.particlesJS('particles-js', particlesParams);
    }
  }, []);

  const [whichSection, setWhichSection] = useState(''); //todo: remove this because most of it ain't working
  const Section = (): React.JSX.Element | null => {
    switch (whichSection) {
      case 'aboutMe':
        return <AboutMe />;
      case 'donate':
        return <Donate />;
      case 'articles':
        return <ArticleTileView sharedHeader={false} />;
      default:
        return <div />;
    }
  };

  return (
    <div className={styles.root}>
      <AnalyticsTracker src={from} />
      {/* <!-- Global site tag (gtag.js) - Google Analytics --> */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-00FHGBS0KW"
        strategy="afterInteractive"
      />
      <Script
        id="gtag-manager"
        type="text/javascript"
      >
        {
          `window.dataLayer = window.dataLayer || [];
          function gtag(){ dataLayer.push(arguments)  }
          gtag('js', new Date());
          gtag('config', 'G-00FHGBS0KW');`
        }
      </Script>
      <PromoBanner />
      <div id="particles-js" className="particles" />
      <Header />
      <ShoppingCartIcon unsetPosition={false} fill="white" />
      <Section />
      <Footer />
      <ReturnArrow />
    </div>
  );
}
