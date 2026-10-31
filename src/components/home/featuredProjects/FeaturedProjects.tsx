import "./FeaturedProjects.css";

const exhibits = [
  {
    number: "001",
    category: "Luxury Product Visualization",
    title: "Luminance",
    note:
      "Every reflection was intentionally composed to transform an everyday skincare bottle into an object of quiet luxury.",
    image: "/images/gallery/luminance-thumb.webp",
    href: "/projects/luminance"
  },

  {
    number: "002",
    category: "UX & Branding",
    title: "BSNL Redesign",
    note:
      "Rebranding and improving the UX of BSNL - Govt. of India Telecommunications organization.",
    image: "/images/gallery/bsnl-thumb.webp",
    href: "/projects/bsnl-redesign"
  },

  {
    number: "003",
    category: "VR Healthcare Experience",
    title: "TheraSim",
    note:
      "Immersive therapy environments helping patients recover through interactive rehabilitation.",
    image: "/images/gallery/therasim-thumb.webp",
    href: "/projects/therasim"
  }
];

export default function FeaturedProjects() {

    return (

<section className="featuredProjects" id="gallery">

<div className="featuredHeader">

<span className="sectionAct">
ACT III
</span>

<p className="sectionLabel">
THE GALLERY
</p>

<h2 className="galleryTitle">
Selected
Exhibitions
</h2>

<p className="galleryDescription">
A curated selection of work spanning digital products,
immersive experiences and spatial visualization.
</p>

</div>

<div className="projectList">

{exhibits.map((project)=>(
<a
key={project.number}
href={project.href}
className="projectCard"
>

<div className="projectInfo">

<p className="projectNumber">
EXHIBIT {project.number}
</p>

<p className="projectCategory">
{project.category}
</p>

<h3>
{project.title}
</h3>

<p className="projectNote">
{project.note}
</p>

<span className="projectLink">
ENTER EXHIBIT &rarr;
</span>

</div>

<div className="projectImage">

<img
    src={project.image}
    alt={project.title}
    loading="lazy"
    decoding="async"
/>

</div>

</a>
))}

</div>

</section>

    );

}