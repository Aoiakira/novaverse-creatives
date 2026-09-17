import "./EngineeringStudy.css";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import ImageSection from "../common/ImageSection";
import Gallery from "../common/Gallery";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function EngineeringStudy() {

 useGSAP(() => {

    fadeSection(".engineering-study");

    gsap.from(".study-figure",{
        y:50,
        opacity:0,
        duration:1,
        stagger:0.2,
        ease:"power3.out",
        scrollTrigger:{
            trigger:".engineering-study",
            start:"top 70%"
        }
    });

    gsap.from(".study-caption",{
        y:20,
        opacity:0,
        duration:.8,
        stagger:.15,
        ease:"power2.out",
        scrollTrigger:{
            trigger:".engineering-study",
            start:"top 65%"
        }
    });

},[]);

  return (
    <Section>

      <SectionHeader
        eyebrow="Engineering Study"
        title="Geometry before realism."
        description="Before a product can look realistic, it first needs the right foundation. This stage focused on building accurate shapes and balanced proportions before any materials or lighting were added. Getting the structure right early made every reflection, texture, and small detail feel more natural in the final result."
      />

      <figure className="study-figure">
  <ImageSection
    image="/images/exhibits/sound-mixer/clay.webp"
    alt="Clay Render"
  />

  <figcaption className="study-caption">
    <span className="study-label">CLAY MODEL</span>

    <p>
      The model was built around accurate shapes before any materials or
      lighting were introduced.
    </p>
  </figcaption>
</figure>

      <div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/sound-mixer/WIP.webp"
      alt="Work in Progress"
    />

    <figcaption className="study-caption">
      <span className="study-label">WORK IN PROGRESS</span>

      <p>
        Early iterations focused on refining proportions before adding finer
        details.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/sound-mixer/wireframe.webp"
      alt="Structural View"
    />

    <figcaption className="study-caption">
      <span className="study-label">STRUCTURAL VIEW</span>

      <p>
        Looking beneath the surface helped keep every curve clean, smooth, and
        consistent.
      </p>
    </figcaption>
  </figure>

</div>

        <Gallery
  images={[
    {
      src: "/images/exhibits/sound-mixer/detail-01.webp",
      alt: "Control Surface",
    },
    {
      src: "/images/exhibits/sound-mixer/detail-02.webp",
      alt: "Rear IO",
    },
    {
      src: "/images/exhibits/sound-mixer/detail-03.webp",
      alt: "Faders",
    },
  ]}
/>

    </Section>
  );
}