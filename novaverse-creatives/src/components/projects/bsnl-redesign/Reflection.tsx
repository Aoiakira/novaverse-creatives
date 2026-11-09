import ReflectionBlock from "../../exhibition/blocks/ReflectionBlock";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function ReflectionBR(){


  useGSAP(() => {
    fadeSection(".engineering-study");
  });

    return(

        <ReflectionBlock

            title="The strongest brands don't forget where they came from."

            text="The redesign demonstrates that meaningful branding is not defined by how much changes, but by how thoughtfully change is introduced. By refining rather than replacing familiar visual elements, the identity retains decades of public trust while preparing BSNL for a more connected digital future."

        />

    );
}
