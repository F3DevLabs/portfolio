import React, { useState, useEffect } from 'react';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Intro from './components/Intro/Intro';
import SectionScroll from './components/PinCard/SectionScroll';
import Preloader from './components/Preloader/Preloader';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [exitLoader, setExitLoader] = useState(false);

  useEffect(() => {
    // 1. Wait for Fonts
    const fontPromise = document.fonts.ready;

    // 2. Wait for Window Load (images, etc)
    const windowPromise = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', resolve);
      }
    });

    // 3. Minimum loading time for the experience
    const timerPromise = new Promise((resolve) => setTimeout(resolve, 2000));

    Promise.all([fontPromise, windowPromise, timerPromise]).then(() => {
      setExitLoader(true);
      setTimeout(() => {
        setLoading(false);
      }, 800); // Wait for fade-out animation
    });
  }, []);

  return (
    <>
      {loading && (
        <div className={`preloader-fade-wrapper ${exitLoader ? 'fade-out' : ''}`}>
          <Preloader />
        </div>
      )}
      <div style={{
        visibility: loading ? 'hidden' : 'visible',
        height: loading ? '100vh' : 'auto',
        overflow: loading ? 'hidden' : 'visible'
      }}>
        <Layout>
          <Hero />
          <Intro />
          <SectionScroll />
        </Layout>
      </div>
    </>
  );
}

export default App;
