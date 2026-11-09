import { useEffect, useRef } from "react";
import { heroIntro } from "../../../animations/heroIntro";

interface Props{
    children: React.ReactNode;
}

export default function HeroController({children}:Props){

    const ref = useRef<HTMLDivElement>(null);

    useEffect(()=>{

        if(ref.current){

            heroIntro(ref.current);

        }

    },[]);

    return(

        <div ref={ref}>

            {children}

        </div>

    );

}