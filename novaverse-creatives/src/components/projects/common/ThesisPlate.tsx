import "./ThesisPlate.css";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

interface Props {
  number: string;
  quote: string;
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ThesisPlate({
  number,
  quote,
}: Props) {
    useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".thesis-plate",
      start: "top 75%",
    },
  });

  tl.from(".thesis-label", {
    opacity: 0,
    y: 20,
    duration: 0.5,
    ease: "power2.out",
  })

    .from(
      ".thesis-text",
      {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.2"
    )

    // small pause
    .to({}, { duration: 0.2 })

    // divider grows from center
    .from(
      ".thesis-divider",
      {
        scaleX: 0,
        transformOrigin: "center center",
        duration: 0.55,
        ease: "power2.out",
      }
    )

    // footer fades in
    .from(
      ".thesis-footer span",
      {
        opacity: 0,
        y: 10,
        stagger: 0.08,
        duration: 0.35,
        ease: "power2.out",
      },
      "-=0.15"
    );
});
  return (
    <section className="thesis-plate">

      <div className="thesis-wrapper">

        <span className="thesis-label">
          OBSERVATION {number}
        </span>

        <blockquote className="thesis-text">
          {quote}
        </blockquote>

        <div className="thesis-line" />

        <div className="thesis-meta">

          <span>CATALOGUED</span>

          <span>NV-OBS-{number}</span>

          <span>NOVAVERSE ATLAS</span>

        </div>

      </div>

    </section>
  );
}