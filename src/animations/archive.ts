import gsap from "gsap";

export function archiveAnimation(container: HTMLElement) {

    // ----------------------------------------
    // Elements
    // ----------------------------------------

    const footer = container.querySelector(".archive-footer") as HTMLElement;

    const digitStack = container.querySelector(".digit-stack") as HTMLElement;

    const nextTitle = container.querySelector(".footer-title.next") as HTMLElement;
    const arrow = container.querySelector(".footer-arrow") as HTMLElement;

    const glow = container.querySelector(".footer-glow") as HTMLElement;

    if (!footer || !digitStack || !nextTitle || !arrow) return;


    // ----------------------------------------
    // Initial State
    // ----------------------------------------

    gsap.set(digitStack, {
        y: 0
    });

    gsap.set(nextTitle,{
    y:34,
    opacity:0
    });

    gsap.set(arrow, {
        y: 0
    });


    // ----------------------------------------
    // Timeline
    // ----------------------------------------

    const tl = gsap.timeline({
        paused: true,
        defaults: {
            ease: "expo.out"
        }
    });


    tl.to(digitStack,{
     y:-96,
    duration:.45,
    ease:"power2.out"
})

.to(glow,{
    opacity:1,
    scale:1.05,
    duration:.6,
    ease:"power2.out"
},"<0.08")

.to(arrow,{
    y:8,
    duration:.45,
    ease:"power2.out"
},"<0.05")

.to(nextTitle,{
    y:0,
    opacity:1,
    duration:.45,
    ease:"power2.out"
},0.08)

    // ----------------------------------------
    // Hover
    // ----------------------------------------

footer.onmouseenter = () => tl.play();

footer.onmouseleave = () => tl.reverse();

footer.addEventListener("click", (e) => {

    e.preventDefault();

    const href = footer.getAttribute("href");

    const clickTl = gsap.timeline({

        onComplete() {

            if(href){

                window.location.href = href;

            }

        }

    });

    clickTl

    .to(glow,{
        scale:1.4,
        opacity:.45,
        duration:.45
    })

    .to(container,{
        opacity:0,
        y:-24,
        duration:.5
    },"<0.08");

});


}