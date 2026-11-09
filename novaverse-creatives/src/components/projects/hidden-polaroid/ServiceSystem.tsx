import "./HiddenPolaroid.css";
import ImageSection from "../common/ImageSection";

export default function ServiceSystem() {
  return (
    <section className="hp-section hp-service-system">

      <div className="hp-section-number">
        11 / SERVICE SYSTEM
      </div>


      <div className="hp-section-intro">

        <p className="hp-eyebrow">
          BEYOND THE INTERFACE
        </p>

        <h2>
          Hidden Polaroid is a service,
          <br />
          not just a screen.
        </h2>

        <p>
          The experience depends on interactions between travellers,
          technology, guides, tourism infrastructure and supporting partners.
        </p>

      </div>


      <div className="hp-service-layers">

        <div className="hp-layer customer">
          <span>CUSTOMER</span>
          <p>
            Plans → discovers → books → travels → captures → remembers
          </p>
        </div>
        
                <figure className="hp-system-service service-blueprint">

                  <div className="hp-systtem-service image">
                    <ImageSection
                      image="/images/exhibits/hidden-polaroid/service-blueprint.webp"
                      alt="Hidden Polaroid Service Blueprint"
                    />
                  </div>
        
                </figure>

        <div className="hp-layer front">
          <span>FRONT STAGE</span>
          <p>
            Website · App · Itinerary · Tour Guide · Hidden Gems · Flip Book
          </p>
        </div>


        <div className="hp-layer back">
          <span>BACK STAGE</span>
          <p>
            AI itinerary generation · partner stays · guide assignment ·
            memory generation
          </p>
        </div>


        <div className="hp-layer support">
          <span>SUPPORTING PROCESS</span>
          <p>
            SEO · Chandigarh tourism · transportation · guides · cloud
            photography · partnerships
          </p>
        </div>




      </div>


      <div className="hp-business">

        <span>
          BUSINESS MODEL
        </span>

         <figure className="hp-system-service bmc">

                  <div className="hp-systtem-service image">
                    <ImageSection
                      image="/images/exhibits/hidden-polaroid/bmc.webp"
                      alt="Hidden Polaroid Business Model Canvas"
                    />
                  </div>
        
                </figure>

        <div className="hp-business-grid">

          <article>
            <h3>Customers</h3>
            <p>
              Travel enthusiasts interested in Chandigarh's hidden gems.
            </p>
          </article>


          <article>
            <h3>Revenue</h3>
            <p>
              Tour packages, memory flip books and partnerships with stays.
            </p>
          </article>


          <article>
            <h3>Partners</h3>
            <p>
              Stay providers, restaurants and tour guides.
            </p>
          </article>


          <article>
            <h3>Channels</h3>
            <p>
              Website and mobile application.
            </p>
          </article>

        </div>

      </div>

    </section>
  );
}