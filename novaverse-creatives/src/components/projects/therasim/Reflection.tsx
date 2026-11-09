import ReflectionBlock from "../../exhibition/blocks/ReflectionBlock";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function ReflectionTS(){


  useGSAP(() => {
    fadeSection(".engineering-study");
  });

    return(

        <ReflectionBlock

            title="Confidence isn't taught. It's built—one conversation at a time."

            text="Designing TheraSim reinforced a belief that meaningful experiences begin with understanding people before designing technology. The project challenged me to think beyond interfaces and consider how design can build confidence, encourage reflection, and support learning in emotionally complex environments. More importantly, it demonstrated that thoughtful design is not only about creating usable products, but about creating experiences that genuinely prepare people for the responsibilities they will carry in the real world.

            The first real therapy session should never be the first opportunity to build confidence.

            TheraSim exists to ensure that students step into clinical practice prepared—not only with knowledge, but with experience, reflection, and confidence."

        />

    );
}
