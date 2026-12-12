import React from 'react';
import Hero from '../components/Hero';
import Specials from '../components/Specials';

/**
 * Landing page composing the Hero banner and Weekly Specials.
 */
function HomePage() {
  return (
    <>
      <Hero />
      <Specials />
    </>
  );
}

export default HomePage;
