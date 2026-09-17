import gsap from "gsap";

export function cameraMouse(
    container: HTMLElement,
    layer: HTMLElement
) {

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    window.addEventListener("mousemove", (e) => {

        const rect = container.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        targetX = x * 14;
        targetY = y * 14;

    });

    gsap.ticker.add(() => {

        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;

        gsap.set(layer, {

            x: currentX,
            y: currentY

        });

    });

}