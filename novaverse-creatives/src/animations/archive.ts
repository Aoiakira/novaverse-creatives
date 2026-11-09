
import gsap from "gsap";

export function archiveAnimation(container: HTMLElement) {
  // ----------------------------------------
  // Elements
  // ----------------------------------------

  const footer = container.querySelector(
    ".archive-footer"
  ) as HTMLElement | null;

  const digitStacks = Array.from(
    container.querySelectorAll<HTMLElement>(".digit-stack")
  );

  const nextTitle = container.querySelector(
    ".footer-title.next"
  ) as HTMLElement | null;

  const arrow = container.querySelector(
    ".footer-arrow"
  ) as HTMLElement | null;

  const glow = container.querySelector(
    ".footer-glow"
  ) as HTMLElement | null;

  if (
    !footer ||
    digitStacks.length === 0 ||
    !nextTitle ||
    !arrow
  ) {
    return;
  }

  // ----------------------------------------
  // Initial State
  // ----------------------------------------

  gsap.set(digitStacks, {
    yPercent: 0,
  });

  gsap.set(nextTitle, {
    y: 34,
    opacity: 0,
  });

  gsap.set(arrow, {
    y: 0,
  });

  // ----------------------------------------
  // Hover Timeline
  // ----------------------------------------

  const tl = gsap.timeline({
    paused: true,
    defaults: {
      ease: "expo.out",
    },
  });

  // Animate all three digits together.
  // Each stack contains two digits, so -50%
  // moves exactly one digit into view.

  tl.to(digitStacks, {
    yPercent: -50,
    duration: 0.45,
    ease: "power2.out",
  });

  if (glow) {
    tl.to(
      glow,
      {
        opacity: 1,
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out",
      },
      "<0.08"
    );
  }

  tl.to(
    arrow,
    {
      y: 8,
      duration: 0.45,
      ease: "power2.out",
    },
    "<0.05"
  );

  tl.to(
    nextTitle,
    {
      y: 0,
      opacity: 1,
      duration: 0.45,
      ease: "power2.out",
    },
    0.08
  );

  // ----------------------------------------
  // Hover Events
  // ----------------------------------------

  const handleMouseEnter = () => {
    tl.play();
  };

  const handleMouseLeave = () => {
    tl.reverse();
  };

  // ----------------------------------------
  // Click Animation
  // ----------------------------------------

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();

    const href = footer.getAttribute("href");

    const clickTl = gsap.timeline({
      onComplete() {
        if (href) {
          window.location.href = href;
        }
      },
    });

    if (glow) {
      clickTl.to(glow, {
        scale: 1.4,
        opacity: 0.45,
        duration: 0.45,
      });
    }

    clickTl.to(
      container,
      {
        opacity: 0,
        y: -24,
        duration: 0.5,
      },
      "<0.08"
    );
  };

  footer.addEventListener("mouseenter", handleMouseEnter);
  footer.addEventListener("mouseleave", handleMouseLeave);
  footer.addEventListener("click", handleClick);

  // ----------------------------------------
  // Cleanup
  // ----------------------------------------

  return () => {
    footer.removeEventListener("mouseenter", handleMouseEnter);
    footer.removeEventListener("mouseleave", handleMouseLeave);
    footer.removeEventListener("click", handleClick);

    tl.kill();
  };
}
