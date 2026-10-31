import "./Footer.css";

const navigation = [
  { title: "ARCHIVE", href: "/work" },
  { title: "ABOUT", href: "/about" },
  { title: "CAPABILITIES", href: "/capabilities" },
  { title: "SERVICES", href: "/services/" },
  { title: "METHOD", href: "/method" },
  { title: "LAB", href: "/lab" },
  { title: "CONTACT", href: "/contact" },
];

const socials = [
  {
    title: "LINKEDIN",
    href: "https://www.linkedin.com/in/arushi-jain-akira/",
  },
  {
    title: "X",
    href: "https://x.com/NV_skories",
  },
  {
    title: "INSTAGRAM",
    href: "https://www.instagram.com/nv_skories/",
  },
  {
    title: "FACEBOOK",
    href: "https://www.facebook.com/NVskories",
  },
  {
    title: "YOUTUBE",
    href: "https://www.youtube.com/channel/UCUZR08bJ0DoiwQOFYQwnO1Q",
  },
];

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footerContainer">

        <div className="footerTop">

          <p className="footerLabel">
            NOVAVERSE
          </p>

          <h2 className="footerTitle">
            WHERE VISION BECOMES EXPERIENCE
          </h2>

          <p className="footerDescription">
            Independent design atelier creating digital products,
            immersive experiences and spatial visualization.
          </p>

        </div>

        <div className="footerDivider" />

        <div className="footerMiddle">

          <nav className="footerNav" aria-label="Footer navigation">

            {navigation.map((item) => (

              <a
                key={item.title}
                href={item.href}
              >
                {item.title}
              </a>

            ))}

          </nav>

          <nav className="footerSocials" aria-label="Social media links">

            {socials.map((item) => (

              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.title}
              </a>

            ))}

            <a href="mailto:akira@novaversecreatives.com">
              EMAIL
            </a>

          </nav>

        </div>

        <div className="footerDivider" />

        <div className="footerBottom">

          <p>2026 NOVAVERSE</p>

          <p>DESIGNED & DEVELOPED BY AKIRA</p>

        </div>

      </div>

    </footer>
  );
}
