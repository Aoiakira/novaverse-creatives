import "./Archive.css";
import ArchiveEntry from "./ArchiveEntry";

export default function Archive() {

    return (

        <section className="archive">

            <div className="archive-intro">

                <p className="section-kicker">

                    ACT V

                </p>

                <h2>

                    THE ARCHIVE

                </h2>

                <p>

                    A permanent collection of thoughts gathered between research, prototypes and finished work.
                </p>

            </div>

            <div className="archive-grid">

               <ArchiveEntry
    number="FRAGMENT 001"
    title="Rebuilding Light"
    subtitle="Why remaking an old motherboard render became an exercise in seeing differently."
    description="How remaking an old motherboard render taught me that lighting shapes emotion more than geometry."
    tags={["Lighting","Iteration","Blender"]}
/>

<ArchiveEntry
    number="FRAGMENT 002"
    title="Designing for Memory"
    subtitle="Hidden Polaroid and designing experiences people want to keep."
    description="How Hidden Polaroid became an experience centred around preserving memories instead of simply planning travel."
    tags={["UX","Research","Travel"]}
/>

<ArchiveEntry
    number="FRAGMENT 003"
    title="Engineering Experiences"
    subtitle="How engineering changed the way I design digital products."
    description="Why interaction should disappear, leaving only the feeling behind."
    tags={["Engineering","Design","Interaction"]}
/>
            </div>

            <blockquote>

                Every finished experience
                began as an unfinished thought.

            </blockquote>

        </section>

    );

}