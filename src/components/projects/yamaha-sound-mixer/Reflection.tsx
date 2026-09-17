import ReflectionBlock from "../../exhibition/blocks/ReflectionBlock";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function ReflectionSM(){


  useGSAP(() => {
    fadeSection(".engineering-study");
  });

    return(

        <ReflectionBlock

            title="Precision became the experience."

            text="This project demonstrated that industrial product visualization is defined by consistency rather than complexity. Every knob, fader, connector and interface element contributed to a cohesive whole, reinforcing the importance of precision modeling, disciplined topology, and believable material interaction."

        />

    );

}