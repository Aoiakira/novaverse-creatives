import gsap from "gsap";

export interface CameraShot {

    from:{

        scale:number;

        x:number;

        y:number;

        rotation:number;

        blur:number;

    };

    to:{

        scale:number;

        x:number;

        y:number;

        rotation:number;

        blur:number;

    };

    duration?:number;

    ease?:string;

}

export function playCamera(

    camera:HTMLElement,

    shot:CameraShot

){

    gsap.set(camera,{

        scale:shot.from.scale,

        xPercent:shot.from.x,

        yPercent:shot.from.y,

        rotation:shot.from.rotation,

        filter:`blur(${shot.from.blur}px)`,

        transformOrigin:"50% 50%"

    });

    return gsap.to(camera,{

        scale:shot.to.scale,

        xPercent:shot.to.x,

        yPercent:shot.to.y,

        rotation:shot.to.rotation,

        filter:`blur(${shot.to.blur}px)`,

        duration:shot.duration ?? 3,

        ease:shot.ease ?? "expo.out"

    });

}