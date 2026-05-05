import gsap from 'gsap';

/**
 * Entrance animation for the Entry screen
 */
export function animateEntryScreen(container: HTMLElement) {
  const tl = gsap.timeline();
  tl.from(container.querySelector('.entry-sparkle'), {
    opacity: 0,
    y: -20,
    duration: 0.7,
    ease: 'power3.out',
  })
    .from(
      container.querySelector('.entry-headline'),
      { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out' },
      '-=0.3'
    )
    .from(
      container.querySelector('.entry-sub'),
      { opacity: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )
    .from(
      container.querySelector('.btn-primary'),
      { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );
  return tl;
}

/**
 * Name reveal animation
 */
export function animateNameScreen(container: HTMLElement) {
  const tl = gsap.timeline();
  tl.from(container.querySelector('.name-label'), {
    opacity: 0,
    y: 10,
    duration: 0.5,
    ease: 'power2.out',
  })
    .from(
      container.querySelector('.name-display'),
      {
        opacity: 0,
        y: 40,
        letterSpacing: '0.15em',
        duration: 1.1,
        ease: 'power4.out',
      },
      '-=0.2'
    )
    .from(
      container.querySelector('.name-divider'),
      { scaleX: 0, duration: 0.7, ease: 'power2.inOut' },
      '-=0.4'
    )
    .from(
      container.querySelector('.btn-primary'),
      { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out' },
      '-=0.2'
    );
  return tl;
}

/**
 * Staggered photo grid reveal
 */
export function animatePhotosScreen(container: HTMLElement) {
  const items = container.querySelectorAll('.photo-item');
  const tl = gsap.timeline();

  tl.from(container.querySelector('.photos-header'), {
    opacity: 0,
    y: 16,
    duration: 0.6,
    ease: 'power2.out',
  }).to(
    items,
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power3.out',
    },
    '-=0.2'
  );

  return tl;
}

/**
 * Interaction screen entrance
 */
export function animateInteractionScreen(container: HTMLElement) {
  const tl = gsap.timeline();
  tl.from(container.querySelector('.interaction-prompt'), {
    opacity: 0,
    y: -12,
    duration: 0.5,
    ease: 'power2.out',
  })
    .from(
      container.querySelector('.interaction-orb'),
      { opacity: 0, scale: 0.7, duration: 0.8, ease: 'back.out(1.7)' },
      '-=0.1'
    )
    .from(
      container.querySelector('.tap-label'),
      { opacity: 0, y: 10, duration: 0.5, ease: 'power2.out' },
      '-=0.2'
    );
  return tl;
}

/**
 * Line-by-line message reveal
 */
export function animateMessageReveal(lines: NodeListOf<Element>) {
  const tl = gsap.timeline();
  tl.to(lines, {
    opacity: 1,
    y: 0,
    duration: 0.55,
    stagger: 0.22,
    ease: 'power2.out',
  });
  return tl;
}

/**
 * Closing screen fade + scale
 */
export function animateClosingScreen(container: HTMLElement) {
  const tl = gsap.timeline();
  tl.from(container.querySelector('.closing-from-label'), {
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out',
  })
    .from(
      container.querySelector('.closing-sender'),
      { opacity: 0, scale: 0.85, duration: 1, ease: 'power4.out' },
      '-=0.2'
    )
    .from(
      container.querySelector('.closing-line'),
      { opacity: 0, y: 12, duration: 0.7, ease: 'power2.out' },
      '-=0.4'
    )
    .from(
      container.querySelector('.closing-emblem'),
      { opacity: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    );
  return tl;
}

/**
 * Screen exit animation (fade out + slide up)
 */
export function animateScreenExit(container: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    gsap.to(container, {
      opacity: 0,
      y: -30,
      duration: 0.45,
      ease: 'power2.in',
      onComplete: resolve,
    });
  });
}

/**
 * Screen enter animation (from below)
 */
export function animateScreenEnter(container: HTMLElement) {
  gsap.fromTo(
    container,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
  );
}

/**
 * Ripple effect on orb tap
 */
export function animateOrbTap(orb: HTMLElement) {
  gsap.to(orb.querySelector('.orb-core'), {
    scale: 0.88,
    duration: 0.1,
    yoyo: true,
    repeat: 1,
    ease: 'power2.in',
  });
}
