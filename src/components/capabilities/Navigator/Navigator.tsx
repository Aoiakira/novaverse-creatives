import { useState } from "react";
import "./Navigator.css";

const capabilities = [
    {
        id: "01",
        title: "Experience Design",
        href: "/services/ux-ui-design/",
        description:
            "Research-driven digital products focused on usability, accessibility and meaningful interaction.",
        projects: "TheraSim • Hidden Polaroid",
        image: "/images/projects/therasim-thumb.webp"
    },
    {
        id: "02",
        title: "Spatial & 3D Design",
        href: "/services/3d-visualization/",
        description:
            "Photorealistic visualization and immersive environments built for communication and storytelling.",
        projects: "Motherboard • Sound Mixer • Luminance",
        image: "/images/projects/luminance-thumb.webp"
    },
    {
        id: "03",
        title: "Identity Systems",
        href: "/services/branding-identity/",
        description:
            "Brands engineered with clarity, consistency and long-term recognition.",
        projects: "BSNL Brand Identity",
        image: "/images/projects/bsnl-thumb.webp"
    },
    {
        id: "04",
        title: "Motion & Media",
        href: "/services/motion-design/",
        description:
            "Motion graphics and cinematic visuals that give products a voice.",
        projects: "Logo Films • Product Animation",
        image: "/images/projects/motion-thumb.webp"
    },
    {
        id: "05",
        title: "Product & Industrial Design",
        href: "/services/product-design/",
        description:
            "Product concepts and industrial design studies connecting form, function, material and user experience.",
        projects: "Rivage PM Series",
        image: "/images/projects/sound-mixer-thumb.webp"
    },
    {
        id: "06",
        title: "Emerging Technology",
        href: "/services/xr-immersive/",
        description:
            "XR, AI-assisted workflows and interactive prototypes for future-facing experiences.",
        projects: "TheraSim",
        image: "/images/projects/therasimvr-thumb.webp"
    }
];

export default function Navigator() {

    const [active, setActive] = useState(capabilities[0]);

    return (

        <section className="navigator">

            <div className="navigatorContainer">

                <div className="navigatorList">

                    {capabilities.map(item => (

                        <button

                            key={item.id}

                            className={`navItem ${
                                active.id === item.id ? "active" : ""
                            }`}

                            onMouseEnter={() => setActive(item)}

                            onFocus={() => setActive(item)}

                        >

                            <span>{item.id}</span>

                            <h3>{item.title}</h3>

                        </button>

                    ))}

                </div>

                <div className="navigatorPreview">

                    <img
                        src={active.image}
                        alt={active.title}
                    />

                    <p className="previewTag">

                        FEATURED WORK

                    </p>

                    <h3>{active.title}</h3>

                    <p>{active.description}</p>

                    <small>

                        {active.projects}

                    </small>

                    <a className="navigatorExploreLink" href={active.href}>
                        EXPLORE SERVICE ↗
                    </a>

                </div>

            </div>

        </section>

    );

}