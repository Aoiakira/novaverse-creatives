import ImageSection from "../common/ImageSection";
import MiddleSection from "../common/ImageSection";

export default function HeroDesTS() {
  return (
        <figure className="study-figure" style={{width:570,margin:"0 auto"}}>
                    <ImageSection
                      image=""
                      alt=""
                    />
        
                      <figcaption className="study-caption">
                        <span className="study-label">Description</span>
        
                        <p>
    Between learning therapy and practising it lies a space that traditional education rarely fills. TheraSim explores that space, imagining a learning environment where future therapists can build confidence through guided practice before stepping into real clinical settings.
                        </p>
                      </figcaption>
                   </figure>
  );
}