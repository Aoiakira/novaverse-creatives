import PaperTyping from "./PaperTyping";

export default function HeroArtwork() {

    return(

        <div
    className="
    relative
    w-[640px]
    h-[640px]
    animate-float
    "
>

            <img
                src="/images/hero/typewriter.webp"
                alt=""
                className="w-full h-full object-contain pointer-events-none select-none"
            />
<div
    className="
    absolute
    left-1/2
    top-1/2
    -translate-x-1/2
    -translate-y-1/2
    w-[520px]
    h-[520px]
    rounded-full
    pointer-events-none
    "
    style={{
        background:
        "radial-gradient(circle, rgba(196,157,86,.22), rgba(196,157,86,0) 72%)"
    }}
/>
            <PaperTyping/>

        </div>

    );

}