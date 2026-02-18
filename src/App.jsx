import React from 'react';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Intro from './components/Intro/Intro';
import SectionScroll from './components/PinCard/SectionScroll';
import Outro from './components/Outro/Outro';
import './App.css';

function App() {
  return (
    <Layout>
      <Hero />
      <Intro />
      <SectionScroll />
      <Outro />
    </Layout>
  );
}

export default App;
