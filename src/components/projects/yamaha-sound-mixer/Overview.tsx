import Overview from "../common/Overview";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function SoundMixerOverview() {


  useGSAP(() => {
    fadeSection(".engineering-study");
  });

  return (
    <Overview
      title=""
      text="The Rivage PM Series is a high-fidelity recreation of Yamaha's flagship digital mixing console. The project explores precision hard-surface modeling, industrial product visualization, and the challenge of recreating thousands of mechanical components while maintaining clean topology and realistic materials."
    />
  );
}