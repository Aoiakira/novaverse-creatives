import "./ContactInfo.css";

const contactLinks = [
  {
    label: "EMAIL",
    value: "Akira - Novaverse Creatives (akira@novaversecreatives.com)",
    href: "mailto:akira@novaversecreatives.com",
    external: false,
    mark: "↗",
  },
  {
    label: "LINKEDIN",
    value: "Akira - Novaverse Creatives (arushi-jain-akira)",
    href: "https://www.linkedin.com/in/arushi-jain-akira/",
    external: true,
    mark: "↗",
  },
  {
    label: "INSTAGRAM",
    value: "Akira - Novaverse Creatives (@nv_skories)",
    href: "https://instagram.com/nv_skories",
    external: true,
    mark: "↗",
  },
  {
    label: "FACEBOOK",
    value: "Novaverse Creatives (@NV_skories)",
    href: "https://www.facebook.com/NVskories",
    external: true,
    mark: "↗",
  },
  {
    label: "YOUTUBE",
    value: "Akira - Novaverse Creatives (@NV_skories)",
    href: "https://www.youtube.com/channel/UCUZR08bJ0DoiwQOFYQwnO1Q",
    external: true,
    mark: "↗",
  },
  {
    label: "X",
    value: "Akira - Novaverse Creatives (@NV_skories)",
    href: "https://x.com/NV_skories",
    external: true,
    mark: "↗",
  },
];

export default function ContactInfo() {
  return (
    <section className="contactInfo" aria-label="Contact and social links">
      <div className="contactInfoGrid">
        {contactLinks.map((item) => (
          <a
            className="contactInfoCard"
            href={item.href}
            key={item.label}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={`${item.label}: ${item.value}`}
          >
            <span className="contactInfoCardTop">
              <span className="contactInfoLabel">{item.label}</span>
              <span className="contactInfoArrow" aria-hidden="true">
                {item.mark}
              </span>
            </span>
            <span className="contactInfoValue">{item.value}</span>
          </a>
        ))}
      </div>

      <div className="contactLocation">
        <span className="contactLocationLabel">
          <span className="contactLocationDot" aria-hidden="true" />
          LOCATION
        </span>
        <span className="contactLocationValue">India</span>
      </div>
    </section>
  );
}
