import React from 'react';
import { TopBar, Header, Footer } from '../../components/layout';
import {
  Hero,
  Solutions,
  Mission,
  Products,
  BannerMid,
  SupportHorse,
  Testimonials,
  CtaBanner,
  Benefits,
  Subscribe,
  StayAhead,
} from '../../components/sections';

/**
 * Single-page Home – TTL Figma layout order
 */
export function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Mission />
        <Products />
        <BannerMid />
        <SupportHorse />
        <Testimonials />
        <CtaBanner />
        <Benefits />
        <Subscribe />
        <StayAhead />
      </main>
      <Footer />
    </>
  );
}

export default Home;
