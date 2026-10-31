import "./Atelier.css";

export default function Atelier() {

    return (

        <section className="atelier">

            {/* ---------- INTRO ---------- */}

            <div className="atelier-intro">

                <p className="section-kicker">

                    ACT IV

                </p>

                <h2 className="atelier-title">

                    THE ATELIER

                </h2>

                <p className="atelier-subtitle">

                    Where ideas are investigated before they become exhibits.

                </p>

            </div>

            {/* ---------- WORKSTATION ---------- */}

<div className="atelier-hero">

    <div className="atelier-workstation">

        <img
    src="/images/atelier/motherboard-workspace.webp"
    alt="Blender Motherboard Workspace"
    loading="lazy"
    decoding="async"
/>

        <div className="atelier-plaque">

            <p className="plaque-title">

                WORKSTATION 001

            </p>

            <p className="plaque-sub">

                Motherboard Visualization

                Blender · Cycles · Geometry Nodes

            </p>

        </div>

    </div>

</div>

            {/* ---------- CURATOR NOTE ---------- */}

            <div className="atelier-note">

                <p className="atelier-label">

                    CURATOR'S NOTE

                </p>

                <p>

                    Every exhibit begins long before the final render. It starts with observation, questioning, and iteration. Every interaction is refined. Every material is chosen with intent. At Novaverse, engineering precision and artistic intuition work together to create experiences that feel effortless.
                </p>

            </div>

            {/* ---------- PHILOSOPHY ---------- */}

            <div className="atelier-block">

                <h3>

                    Philosophy

                </h3>

                <p>

                    Design with intent.

                    Every element earns its place.

                </p>

            </div>

            {/* ---------- PROCESS ---------- */}

<div className="atelier-block process-block">

    <h3>

        Process

    </h3>

    <div className="atelier-timeline">

        <div>Observe</div>

        <span></span>

        <div>Engineer</div>

        <span></span>

        <div>Visualize</div>

        <span></span>

        <div>Refine</div>

        <span></span>

        <div>Experience</div>

    </div>

</div>

{/* ---------- STUDIO PRINCIPLES ---------- */}

<div className="atelier-block">

    <h3>
        Studio Principles
    </h3>

    <div className="atelier-principles">

        <div className="principle">

            <span>01</span>

            <p>Function before ornament.</p>

        </div>

        <div className="principle">

            <span>02</span>

            <p>Technology should disappear behind the experience.</p>

        </div>

        <div className="principle">

            <span>03</span>

            <p>Every project teaches the next one.</p>

        </div>

    </div>

</div>

            {/* ---------- CURRENT WORKSTATION ---------- */}

<div className="atelier-block atelier-workstation-tools">
    <h3>
        Current Workstation
    </h3>

    <div className="atelier-columns">

        <div>

            <h4>Design</h4>

            <ul>
                <li>Figma</li>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe After Effects</li>
            </ul>

        </div>

        <div>

            <h4>Spatial</h4>

            <ul>
                <li>Blender</li>
                <li>3Ds Max</li>
                <li>Unity</li>
                <li>Substance Painter</li>
            </ul>

        </div>

        <div>

            <h4>CAD Work</h4>

            <ul>
                <li>AutoCAD</li>
                <li>Solidworks</li>
                <li>Alias</li>
                <li>VRED</li>
            </ul>

        </div>

    </div>

</div>


            {/* ---------- QUOTE ---------- */}

            <blockquote>

                Great experiences are engineered,

                <br />

                not decorated.

            </blockquote>

        </section>

    );

}