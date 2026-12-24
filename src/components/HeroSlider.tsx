import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../data/hero';
import { HeroMark } from './ui/HeroMark';
import { ArrowRightIcon } from './ui/Icons';

const SLIDE_MS = 6500;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [allowsMotion] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!allowsMotion) {
      return;
    }

    const timer = window.setTimeout(
      () => setActiveIndex((index) => (index + 1) % HERO_SLIDES.length),
      SLIDE_MS
    );
    return () => window.clearTimeout(timer);
  }, [allowsMotion, activeIndex]);

  return (
    <section className="hero" aria-label="What Appwedo does">
      <div className="wrap hero-grid">
        <div className="hero-slides">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const Title = index === 0 ? 'h1' : 'h2';
            return (
              <div
                key={slide.title}
                className={`hero-copy${isActive ? ' is-active' : ''}`}
                inert={!isActive}
              >
                <Title className="hero-title">{slide.title}</Title>
                <p className="lede">{slide.lead}</p>
                <div className="btn-row">
                  <Link className="btn btn-primary" to={slide.primary.to}>
                    {slide.primary.title}
                    <ArrowRightIcon size={17} />
                  </Link>
                  <Link className="btn btn-outline" to={slide.secondary.to}>
                    {slide.secondary.title}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <HeroMark slides={HERO_SLIDES} activeIndex={activeIndex} />
      </div>
    </section>
  );
}
