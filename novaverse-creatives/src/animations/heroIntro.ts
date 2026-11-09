import gsap from "gsap";
import { playCamera } from "./camera";
import { cameraBreathing } from "./cameraBreathing";
import { cameraMouse } from "./cameraMouse";
import { cameraScroll } from "./cameraScroll";

export function heroIntro(container: HTMLElement) {

    const back = container.querySelector(".hero-back");
    const id = container.querySelector(".hero-id");
    const title = container.querySelector(".hero-title");
    const meta = container.querySelector(".hero-meta");
    const description = container.querySelector(".hero-description");
    const camera = container.querySelector<HTMLElement>(".hero-camera");

    if (!camera) return;

    cameraBreathing(camera);

    const mouseLayer = container.querySelector<HTMLElement>(".hero-mouse");

    if(mouseLayer){ cameraMouse(container, mouseLayer); }

    const scrollLayer =
    container.querySelector<HTMLElement>(".hero-scroll");

    if(scrollLayer){

    cameraScroll(container, scrollLayer);

    }

    // Initial States

    gsap.set(
        [back,id,title,meta,description],
        {
            opacity:0,
            y:40
        }
    );

    const tl = gsap.timeline({
        defaults:{
            ease:"power3.out"
        }
    });

    tl

    .to(back,{
        opacity:1,
        y:0,
        duration:.35
    })

    .to(id,{
        opacity:1,
        y:0,
        duration:.35
    },"-=0.15")

    .to(title,{
        opacity:1,
        y:0,
        duration:.7
    },"-=0.1")

    .to(meta,{
        opacity:1,
        y:0,
        duration:.4
    },"-=0.25")

    .to(description,{
        opacity:1,
        y:0,
        duration:.45
    },"-=0.2")

    .add(()=>{

        gsap.to(camera,{
            scale:1.02,
            repeat:-1,
            yoyo:true,
            duration:6,
            ease:"sine.inOut"
        });

    });

    tl.add(() => {

    playCamera(camera, {

        from: {
            scale: 4,
            x: -35,
            y: 25,
            rotation: -2,
            blur: 8
        },

        to: {
            scale: 1,
            x: 0,
            y: 0,
            rotation: 0,
            blur: 0
        },

        duration: 3.2,
        ease: "expo.out"

    }).eventCallback("onComplete", () => {

        cameraBreathing(camera);

    });

},0.6);

}