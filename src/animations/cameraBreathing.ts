import gsap from "gsap";

export function cameraBreathing(camera: HTMLElement) {

    gsap.to(camera, {
        yPercent: -0.6,
        rotation: 0.18,
        duration: 5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
    });

}