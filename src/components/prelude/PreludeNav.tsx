export default function PreludeNav() {
  return (
    <nav className="prelude-nav">
      <a href="/" className="prelude-logo" aria-label="Novaverse Creatives home">
        <img
          src="/novaverse-gold-logo-180.webp"
          alt="NOVAVERSE CREATIVES"
          width={180}
          height={100}
        />
        <span>Where Vision Becomes Experience</span>
      </a>

      <div className="prelude-menu">
        <a href="#gallery">Gallery</a>
        <a href="#disciplines">Disciplines</a>
        <a href="#atelier">Atelier</a>
        <a href="#journal">Archive</a>
        <a href="#contact">Next Exhibit</a>
      </div>
    </nav>
  );
}
