import "./Prelude.css";

import PreludeNav from "./PreludeNav";
import PreludeCopy from "./PreludeCopy";
import PreludeArtifact from "./PreludeArtifact";


export default function Prelude() {


    return(

        <section className="prelude">

            <div className="prelude__content">

                <PreludeCopy/>

                <PreludeArtifact />

            </div>

        </section>

    );

}