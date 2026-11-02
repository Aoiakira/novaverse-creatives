import "./EnodebExperience.css";

const media = {
  antenna: "/images/exhibits/enodeb/antenna.webp",
  rrh: "/images/exhibits/enodeb/rrh.webp",
  bbu: "/images/exhibits/enodeb/bbu.webp",
  booth: "/images/exhibits/enodeb/imc-2025-booth.webp",
};

const hardware = [
  {
    number: "01",
    name: "Antenna System",
    description:
      "Three-sector coverage, multi-port antennas and the importance of correct port configuration.",
    image: media.antenna,
    alt: "3D model of a telecommunications antenna",
  },
  {
    number: "02",
    name: "Remote Radio Head",
    description:
      "The RRH processes radio-frequency signals close to the antenna and connects through jumpers and CPRI cabling.",
    image: media.rrh,
    alt: "3D model of a Remote Radio Head",
  },
  {
    number: "03",
    name: "Baseband Unit",
    description:
      "The BBU performs digital baseband processing and houses the RAC, CEF and power components introduced in the training.",
    image: media.bbu,
    alt: "3D model of a Baseband Unit",
  },
];

const stages = [
  {
    number: "01",
    title: "Installation & configuration",
    text: "Explore antenna sectors, multi-port connections, mechanical tilt, electrical tilt and the relationship between the antenna, RRH and BBU.",
  },
  {
    number: "02",
    title: "Understanding indicators",
    text: "Learn how equipment status indicators communicate operating conditions across the RAC card, CEF card and RRH.",
  },
  {
    number: "03",
    title: "Fault identification",
    text: "Encounter scenarios involving CPRI cables, SFP modules, RAC and CEF cards, jumper connections and RRH status.",
  },
  {
    number: "04",
    title: "Guided troubleshooting",
    text: "Follow corrective procedures such as reconnecting cables, inspecting or replacing SFP modules, replacing faulty cards and correcting jumper connections.",
  },
  {
    number: "05",
    title: "System restoration",
    text: "Review the equipment indicators as faults are resolved and the eNodeB returns to a healthy operational state.",
  },
];

export default function EnodebExperience() {
  return (
    <div className="enodeb-project">
      <section className="enodeb-intro">
        <div className="enodeb-kicker">THE PROJECT / 01</div>
        <div className="enodeb-intro-grid">
          <h2>Understanding the infrastructure behind connectivity.</h2>
          <div>
            <p>
              Every mobile connection depends on a network of antennas, radio
              units, baseband equipment and carefully configured connections.
              For telecom professionals, understanding how these components
              interact is essential to installation and maintenance.
            </p>
            <p>
              Commissioned by BSNL, this standalone VR experience translates
              the installation and troubleshooting of 4G eNodeB infrastructure
              into a spatial training environment. Instead of learning about
              equipment only through diagrams and documentation, users can
              explore the system, examine its components and follow guided
              fault-resolution scenarios.
            </p>
          </div>
        </div>
      </section>

      <section className="enodeb-challenge">
        <div className="enodeb-kicker">THE CHALLENGE / 02</div>
        <div className="enodeb-challenge-grid">
          <h2>Making complex technical knowledge tangible.</h2>
          <ul>
            <li>Introduce the architecture of a 4G eNodeB installation.</li>
            <li>Explain the relationships between antennas, RRHs and BBUs.</li>
            <li>Make ports, cables and hardware interfaces easier to inspect.</li>
            <li>Teach users to interpret equipment indicators.</li>
            <li>Present fault scenarios and corrective procedures.</li>
          </ul>
        </div>
      </section>

      <section className="enodeb-video-section">
        <div className="enodeb-kicker">THE EXPERIENCE / 03</div>
        <div className="enodeb-section-heading">
          <h2>Step inside the network.</h2>
          <p>
            A guided walkthrough of the standalone VR training experience,
            from network introduction to equipment troubleshooting.
          </p>
        </div>
        <div className="enodeb-video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/D3QR7vEJNLY"
            title="BSNL eNodeB standalone VR training experience demo"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="enodeb-caption">
          BSNL eNodeB VR training experience · Full demonstration
        </p>
      </section>

      <section className="enodeb-hardware">
        <div className="enodeb-kicker">SYSTEM ARCHITECTURE / 04</div>
        <div className="enodeb-section-heading">
          <h2>Every component has a connection.</h2>
          <p>
            The training introduces the hardware that forms the eNodeB
            installation and explains the role of each component within the
            wider system.
          </p>
        </div>
        <div className="enodeb-hardware-grid">
          {hardware.map((item) => (
            <article className="enodeb-hardware-card" key={item.number}>
              <div className="enodeb-hardware-image">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              </div>
              <div className="enodeb-hardware-meta">
                <span>{item.number} / COMPONENT</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="enodeb-training">
        <div className="enodeb-kicker">TRAINING JOURNEY / 05</div>
        <div className="enodeb-section-heading">
          <h2>From installation to fault resolution.</h2>
          <p>
            The module moves from equipment familiarisation into guided
            troubleshooting, connecting system knowledge with practical
            diagnostic procedures.
          </p>
        </div>
        <div className="enodeb-stage-list">
          {stages.map((stage) => (
            <article className="enodeb-stage" key={stage.number}>
              <span className="enodeb-stage-number">{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="enodeb-making">
        <div className="enodeb-kicker">THE MAKING / 06</div>
        <div className="enodeb-making-grid">
          <h2>Built from the geometry up.</h2>
          <div className="enodeb-making-copy">
            <p>
              I independently modelled the project's 3D assets and environment,
              building the visual foundation for the training experience.
              My primary production responsibility extended through animation,
              including the visual demonstrations that communicate equipment
              behaviour and training sequences.
            </p>
            <p>
              I also contributed to the Unity development and integration
              process, along with the creation and integration of the
              accompanying commentary. The work brought together technical
              modelling, animation and real-time VR presentation.
            </p>
            <div className="enodeb-role-grid">
              <div>
                <span>PRIMARY CONTRIBUTION</span>
                <strong>3D Modelling</strong>
                <strong>Environment Design</strong>
                <strong>Animation</strong>
                <strong>Technical Visualization</strong>
              </div>
              <div>
                <span>SUPPORTING CONTRIBUTION</span>
                <strong>Unity Integration</strong>
                <strong>Commentary Creation</strong>
                <strong>Commentary Integration</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="enodeb-exhibition">
        <div className="enodeb-kicker">THE EXHIBITION / 07</div>
        <div className="enodeb-exhibition-grid">
          <div className="enodeb-exhibition-image">
            <img
              src={media.booth}
              alt="BSNL's independent Metaverse Classroom booth at India Mobile Congress 2025"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="enodeb-exhibition-copy">
            <span>INDIA MOBILE CONGRESS · 2025</span>
            <h2>From a virtual network to a physical exhibition.</h2>
            <p>
              BSNL presented the experience at India Mobile Congress 2025
              through its own independent exhibition booth. The installation
              featured a large display, promotional graphics and standalone
              VR headsets, allowing visitors to experience the training
              environment directly.
            </p>
            <p>
              The presentation brought the digital training environment into
              a public exhibition setting, demonstrating the project's
              application beyond a desktop or rendered demonstration.
            </p>
          </div>
        </div>
      </section>

      <section className="enodeb-reflection">
        <div className="enodeb-kicker">THE EPILOGUE / 08</div>
        <blockquote>
          A network is built from connections. Understanding it begins with
          seeing how they work together.
        </blockquote>
        <p>
          Developed for BSNL and presented at India Mobile Congress 2025,
          eNodeB: Inside the Network explores how standalone VR can make
          telecommunications infrastructure easier to explore through
          technical visualisation, animated demonstrations and guided
          troubleshooting.
        </p>
      </section>
    </div>
  );
}
