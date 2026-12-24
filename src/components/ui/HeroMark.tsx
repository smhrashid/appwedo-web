import { useEffect, useState } from 'react';
import { PHOTOS } from '../../data/photos';
import type { HeroSlide } from '../../types';
import { assetUrl } from '../../utils/assets';

const YELLOW = 'M246 0H258Q270 0 270 12V218Q270 230 258 230H150Q136 230 141 217L230 11Q235 0 246 0Z';
const BLUE = 'M140 250H258Q270 250 270 262V548Q270 560 258 560H14Q-4 560 3 543L122 261Q127 250 140 250Z';
const GREEN = 'M302 0H470C650 0 760 112 760 280S650 560 470 560H302Q290 560 290 548V12Q290 0 302 0Z';

interface HeroMarkProps {
  slides: HeroSlide[];
  activeIndex: number;
}

/** The Appwedo logo redrawn at hero size, with the active message's photos inside its shapes. */
export function HeroMark({ slides, activeIndex }: HeroMarkProps) {
  const [preload, setPreload] = useState(false);

  // The first photos load alone; the rest follow once the page is ready.
  useEffect(() => {
    if (document.readyState === 'complete') {
      setPreload(true);
      return;
    }

    const handleLoad = () => setPreload(true);
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  const active = slides[activeIndex];
  const visible = slides.filter((_, index) => preload || index === activeIndex);
  const photoClass = (slide: HeroSlide) => `hero-image${slide === active ? ' is-active' : ''}`;

  return (
    <svg
      className="hero-mark"
      viewBox="0 0 760 560"
      role="img"
      aria-label={`${PHOTOS[active.mainPhoto].alt}. ${PHOTOS[active.sidePhoto].alt}.`}
    >
      <defs>
        <clipPath id="hero-mark-blue">
          <path d={BLUE} />
        </clipPath>
        <clipPath id="hero-mark-green">
          <path d={GREEN} />
        </clipPath>
      </defs>
      <path className="hero-accent" d={YELLOW} />
      <path d={BLUE} fill="var(--mint)" />
      <g clipPath="url(#hero-mark-blue)">
        {visible.map((slide) => (
          <image
            key={slide.title}
            className={photoClass(slide)}
            href={assetUrl(`asset/img/photos/${slide.sidePhoto}-640.webp`)}
            x="-60"
            y="250"
            width="420"
            height="315"
            preserveAspectRatio="xMidYMid slice"
          />
        ))}
      </g>
      <path d={GREEN} fill="var(--mint)" />
      <g clipPath="url(#hero-mark-green)">
        {visible.map((slide) => (
          <image
            key={slide.title}
            className={photoClass(slide)}
            href={assetUrl(`asset/img/photos/${slide.mainPhoto}-1400.webp`)}
            x="290"
            y="0"
            width="470"
            height="560"
            preserveAspectRatio="xMidYMid slice"
          />
        ))}
      </g>
    </svg>
  );
}
