import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './data/wedding';
import { royalAudio } from './lib/audioDrone';
import { Opening } from './components/Opening';
import { StickyNav } from './components/StickyNav';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { Schedule } from './components/Schedule';
import { StyleGuide } from './components/StyleGuide';
import { Venue } from './components/Venue';
import { Family } from './components/Family';
import { PhotoGallery } from './components/PhotoGallery';
import { Rsvp } from './components/Rsvp';
import { Footer } from './components/Footer';
import { Petals } from './components/Petals';
import { BackToTop } from './components/BackToTop';

const SESSION_OPENED_KEY = 'hitanjali_invitation_opened_v1';

export default function App() {
  const [openingVisible, setOpeningVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_OPENED_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [userMutedOnCover, setUserMutedOnCover] = useState(false);

  const persistOpened = () => {
    try {
      window.sessionStorage.setItem(SESSION_OPENED_KEY, 'true');
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  };

  const handleToggleMusic = useCallback(async () => {
    if (isMusicPlaying) {
      royalAudio.stop();
      setIsMusicPlaying(false);
      if (openingVisible) setUserMutedOnCover(true);
    } else {
      const started = await royalAudio.start(weddingConfig.audio.customTrackUrl);
      setIsMusicPlaying(started);
      if (openingVisible) setUserMutedOnCover(false);
    }
  }, [isMusicPlaying, openingVisible]);

  const handleOpenInvitation = useCallback(async () => {
    persistOpened();
    setOpeningVisible(false);
    if (!userMutedOnCover && !royalAudio.isPlaying()) {
      const started = await royalAudio.start(weddingConfig.audio.customTrackUrl);
      setIsMusicPlaying(started);
    }
  }, [userMutedOnCover]);

  const handleSkipIntro = useCallback(() => {
    persistOpened();
    setOpeningVisible(false);
  }, []);

  useEffect(() => {
    return () => {
      royalAudio.stop();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-parchment-100 text-ink">
        {/* Skip to main content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-burgundy focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-semibold focus:text-parchment-50"
        >
          Skip to invitation content
        </a>

        <Opening
          isOpen={openingVisible}
          onOpen={handleOpenInvitation}
          onSkip={handleSkipIntro}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <Petals />

        <StickyNav
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <main id="main-content" className="relative z-20">
          <Hero />
          <Countdown />
          <Schedule />
          <StyleGuide />
          <Venue />
          <Family />
          <PhotoGallery />
          <Rsvp />
        </main>

        <Footer />

        <BackToTop />
      </div>
    </MotionConfig>
  );
}
