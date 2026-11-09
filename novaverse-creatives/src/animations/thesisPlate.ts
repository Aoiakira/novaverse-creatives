import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateThesisPlate() {

    gsap.from(".thesis-line", {

        scaleX: 0,

        duration: .8,

        ease: "power2.out",

        scrollTrigger: {

            trigger: ".thesis-plate",

            start: "top 80%",

        },

    });

    gsap.from(".thesis-meta", {

        opacity: 0,

        y: 10,

        duration: .6,

        delay: .3,

        scrollTrigger: {

            trigger: ".thesis-plate",

            start: "top 80%",

        },

    });

}