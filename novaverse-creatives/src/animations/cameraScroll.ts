import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function cameraScroll(
    section: HTMLElement,
    layer: HTMLElement
) {

    gsap.to(layer, {

        scale: 1.12,

        ease: "none",

        scrollTrigger:{

            trigger: section,

            start:"top top",

            end:"bottom top",

            scrub:1

        }

    });

}