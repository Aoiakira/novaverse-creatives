
import "./Gallery.css";
import ResponsiveImage from "../../common/ResponsiveImage";

const projects = [
  {
    id: "001",
    title: "Luminance",
    category: "Luxury Product Visualization",
    image: "/images/gallery/luminance.webp",
    width: 1301,
    height: 732,
    href: "/projects/luminance/",
    responsive: true,
  },
  {
    id: "002",
    title: "BSNL Brand Identity",
    category: "UX Design & Branding",
    image: "/images/gallery/bsnl.webp",
    width: 1302,
    height: 868,
    href: "/projects/bsnl-redesign/",
    responsive: true,
  },
  {
    id: "003",
    title: "TheraSim",
    category: "Virtual Reality Healthcare",
    image: "/images/gallery/therasim.webp",
    width: 1302,
    height: 868,
    href: "/projects/therasim/",
    responsive: true,
  },
  {
    id: "004",
    title: "eNodeB: Inside the Network",
    category: "BSNL · Standalone VR Training",
    image: "/images/gallery/enodeb.webp",
    width: 1600,
    height: 899,
    href: "/projects/enodeb/",
    responsive: false,
  },
];

export default function Gallery() {
  return (
    <section className="homeGallery">
      <div className="galleryHeader">
        <div className="chapterMeta">
          <span>CHAPTER I</span>
          <span>THE GALLERY</span>
        </div>

        <h2>
          Selected
          Exhibitions
        </h2>
      </div>

      <div className="galleryList">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.href}
            className="galleryItem"
          >
            <div className="galleryImage">
              {project.responsive ? (
                <ResponsiveImage
                  src={project.image}
                  alt={project.title}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 651px"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>

            <div className="galleryMeta">
              <span>EXHIBIT {project.id}</span>

              <h3>{project.title}</h3>

              <p>{project.category}</p>

              <div className="enter">
                ENTER EXHIBIT &rarr;
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="viewArchive">
        <a href="/work">
          View Complete Archive &rarr;
        </a>
      </div>
    </section>
  );
}
