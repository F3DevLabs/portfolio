import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PinCard from './PinCard';
import StudioIntroCard from '../StudioIntroCard/StudioIntroCard';
import ServicesCard from '../ServicesCard/ServicesCard';
import PartnerCard from '../PartnerCard/PartnerCard';
import TechStackCard from '../TechStackCard/TechStackCard';
import DevCycleCard from '../DevCycleCard/DevCycleCard';
import WorkDelivered from '../WorkDelivered/WorkDelivered';
import ClientTestimonials from '../ClientTestimonials/ClientTestimonials';
import PerformanceHighlights from '../PerformanceHighlights/PerformanceHighlights';
import Contact from '../Contact/Contact';

import ScrollWipe, { teamData } from '../ScrollWipe/ScrollWipe';

gsap.registerPlugin(ScrollTrigger);

const cardData = [
  // Keeping this empty or for any future cards that should use PinCard
];

const SectionScroll = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  // DYNAMIC CONFIGURATION
  const INTRO_COUNT = 6;
  const introCardsData = cardData.slice(0, 0);
  const teamCount = teamData.length;

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      const totalCards = cards.length;
      const isMobile = window.innerWidth <= 768;

      cards.forEach((eachCard, index) => {
        // 1. Linear stacking order
        gsap.set(eachCard, { zIndex: index + 1 });

        // 2. Identify Section Types
        const isIntro = index < INTRO_COUNT;
        const isTeam = index >= INTRO_COUNT && index < (INTRO_COUNT + teamCount);
        const isLast = index === totalCards - 1;

        if (isIntro) {
          // Intro cards pin until the team section starts
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            endTrigger: cards[INTRO_COUNT],
            end: "top top",
            pin: true,
            pinSpacing: false,
            id: `pin-${index}`
          });

          // Animation as the next card slides up (disabled on mobile)
          if (!isMobile) {
            ScrollTrigger.create({
              trigger: cards[index + 1],
              start: "top bottom",
              end: "top top",
              onUpdate: (self) => {
                const progress = self.progress;
                gsap.set(eachCard, {
                  scale: 1 - progress * 0.2,
                  rotation: index % 2 === 0 ? progress * 5 : -progress * 5,
                  rotationX: index % 2 === 0 ? progress * 30 : -progress * 30,
                });
                const overlay = eachCard.querySelector(".overlay");
                if (overlay) {
                  gsap.set(overlay, { opacity: progress * 0.6 });
                }
              },
            });
          }
        }
        else if (isTeam) {
          // Team sections scroll with standard wipe (CSS handled)
        }
        else if (isLast) {
          // The absolute last card (Contact)
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            end: "bottom top",
            pin: true,
            pinSpacing: true, // Critical for the last section to be scrollable
            id: `pin-last`
          });
        }
        else {
          // Cards that pin and let the next slide up (Intro cards, services, etc.)
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            endTrigger: cards[index + 1],
            end: "top top",
            pin: true,
            pinSpacing: false
          });

          // Animation for intermediate slides (disabled on mobile)
          if (!isMobile) {
            ScrollTrigger.create({
              trigger: cards[index + 1],
              start: "top bottom",
              end: "top top",
              onUpdate: (self) => {
                const progress = self.progress;
                gsap.set(eachCard, {
                  scale: 1 - progress * 0.1,
                });
                const overlay = eachCard.querySelector(".overlay");
                if (overlay) {
                  gsap.set(overlay, { opacity: progress * 0.8 });
                }
              }
            });
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [teamCount]);

  return (
    <div ref={containerRef} className="section-scroll-container" style={{ background: "#000000" }}>
      {/* 1. Render Studio Intro Card (Slide 1) */}
      <StudioIntroCard
        ref={(el) => (cardRefs.current[0] = el)}
      />

      {/* 2. Render Services Card (Slide 2) */}
      <ServicesCard
        ref={(el) => (cardRefs.current[1] = el)}
      />

      {/* 3. Render Partner Card (Slide 3) */}
      <PartnerCard
        ref={(el) => (cardRefs.current[2] = el)}
      />

      {/* 4. Render Tech Stack Card (Slide 4) */}
      <TechStackCard
        ref={(el) => (cardRefs.current[3] = el)}
      />

      {/* 5. Render Development Cycle Card (Slide 5) */}
      <DevCycleCard
        ref={(el) => (cardRefs.current[4] = el)}
      />

      {/* 6. Render Work Delivered (Slide 6) */}
      <WorkDelivered
        ref={(el) => (cardRefs.current[5] = el)}
      />

      {/* 7. Render Remaining Intro PinCards (None for now) */}
      {introCardsData.map((card, index) => (
        <PinCard
          key={`intro-${index}`}
          ref={(el) => (cardRefs.current[index + 6] = el)}
          {...card}
        />
      ))}

      {/* 8. Render Team (ScrollWipe) */}
      <ScrollWipe
        onRegisterRef={(el, teamIndex) => {
          if (el) cardRefs.current[INTRO_COUNT + teamIndex] = el;
        }}
      />

      {/* 9. Render Client Testimonials (Slide 7) */}
      <ClientTestimonials
        ref={(el) => (cardRefs.current[INTRO_COUNT + teamCount] = el)}
      />

      {/* 10. Render Performance Highlights (Slide 8) */}
      <PerformanceHighlights
        ref={(el) => (cardRefs.current[INTRO_COUNT + teamCount + 1] = el)}
      />

      {/* 11. Render Contact (Slide 9) */}
      <Contact
        ref={(el) => (cardRefs.current[INTRO_COUNT + teamCount + 2] = el)}
      />
    </div>
  );
};

export default SectionScroll;
