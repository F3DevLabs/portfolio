import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PinCard from './PinCard';
import ScrollWipe from '../ScrollWipe/ScrollWipe';

gsap.registerPlugin(ScrollTrigger);

const cardData = [
  {
    number: "(01)",
    title: "Who We Are?",
    img: "https://i.pinimg.com/1200x/6d/c1/51/6dc151fccad84848851615bf7fd5273e.jpg",
    content: "Red Dead Redemption 2 is a celebrated open-world adventure set in the American frontier, following Arthur Morgan and the Van der Linde gang through a gripping tale of loyalty, survival, and breathtaking landscapes."
  },
  {
    number: "(02)",
    title: "Services",
    img: "https://i.pinimg.com/1200x/83/a0/61/83a0611b7dffe9a845b371161da4a6ca.jpg",
    content: "God of War: Ragnarök is an acclaimed action-adventure game set in Norse mythology, following Kratos and his son Atreus through a thrilling story full of epic battles and stunning visuals."
  },
  {
    number: "(03)",
    title: "Tech code",
    img: "https://i.pinimg.com/1200x/6f/4a/73/6f4a73124e676232f7790afc347aa7cf.jpg",
    content: "The Last of Us is a powerful story-driven action game set in a post-apocalyptic world, following Joel and Ellie on an emotional journey through danger and hope in a beautifully haunting landscape."
  },
  {
    number: "(04)",
    title: "Projects",
    img: "https://i.pinimg.com/1200x/41/a6/6c/41a66c375c827fa9f6b8257ce3a32567.jpg",
    content: "Sekiro: Shadows Die Twice is an intense action game set in feudal Japan, where you play as a shinobi on a quest for vengeance featuring brutal combat, stealth mechanics, and stunning visuals."
  },
  {
    number: "(05)",
    title: "Why Choose Us?",
    img: "https://i.pinimg.com/1200x/41/a6/6c/41a66c375c827fa9f6b8257ce3a32567.jpg",
    content: "Sekiro: Shadows Die Twice is an intense action game set in feudal Japan, where you play as a shinobi on a quest for vengeance featuring brutal combat, stealth mechanics, and stunning visuals."
  },
  {
    number: "(06)",
    title: "Dvelopment Cycle",
    img: "https://i.pinimg.com/1200x/41/a6/6c/41a66c375c827fa9f6b8257ce3a32567.jpg",
    content: "Sekiro: Shadows Die Twice is an intense action game set in feudal Japan, where you play as a shinobi on a quest for vengeance featuring brutal combat, stealth mechanics, and stunning visuals."
  },
  {
    number: "(08)",
    title: "Review",
    img: "https://i.pinimg.com/1200x/34/ce/01/34ce0128069cab020ce3dce189ef84b9.jpg",
    content: "Elden Ring is an expansive open-world action RPG crafted by FromSoftware and George R.R. Martin, offering a vast dark fantasy realm filled with challenging combat and deep lore to uncover."
  }
];

const SectionScroll = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      const totalCards = cards.length;
      
      cards.forEach((eachCard, index) => {
        // Linear stacking order
        gsap.set(eachCard, { zIndex: index + 1 });

        // Logic for Pinning vs Scrolling
        const isTeamSection = index >= 6 && index <= 8;
        const isLastCard = index === totalCards - 1;

        if (!isTeamSection && !isLastCard) {
          // Standard PinCard behaviour (0-5)
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            // For card 5 (Section 06), end when Team 1 (6) arrives
            // For others, end when the very last card (9) arrives
            endTrigger: index === 5 ? cards[6] : cards[totalCards - 1], 
            end: "top top",
            pin: true,
            pinSpacing: false,
            id: `pin-${index}`
          });
          
          // Outro as the NEXT card approaches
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
            }
          });
        } else if (index === totalCards - 1) {
          // Special Pinning for the very last card (Section 08 / Review)
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            endTrigger: eachCard,
            end: "+=100%", // Pin for its own height
            pin: true,
            pinSpacing: true,
            id: `pin-${index}`
          });

          // Final outro as it scrolls away
          ScrollTrigger.create({
            trigger: eachCard,
            start: "top top",
            end: "bottom top", 
            onUpdate: (self) => {
              const progress = self.progress;
              gsap.set(eachCard, {
                scale: 1 - progress * 0.2,
                rotation: index % 2 === 0 ? progress * 5 : -progress * 5,
                rotationX: index % 2 === 0 ? progress * 30 : -progress * 30,
              });
            }
          });
        } else {
          // Team Sections (6-8) scroll NORMALLY
          // No GSAP pinning or scale/rotation here. 
          // The CSS clip-path and fixed position handle the wipe.
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="section-scroll-container" style={{ background: "#000000" }}>
      {cardData.slice(0, 6).map((card, index) => (
        <PinCard
          key={index}
          ref={(el) => (cardRefs.current[index] = el)}
          {...card}
        />
      ))}

      <ScrollWipe 
        onRegisterRef={(el, teamIndex) => {
          if (el) cardRefs.current[6 + teamIndex] = el;
        }} 
      />

      {cardData.slice(6).map((card, index) => (
        <PinCard
          key={index + 6}
          ref={(el) => (cardRefs.current[9] = el)}
          {...card}
        />
      ))}
    </div>
  );
};

export default SectionScroll;
