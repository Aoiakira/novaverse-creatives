import "./ChallengeNApproach.css";

interface Props {
  title1: string;
  title2: string;
  challenge: string;
  approach: string;
}

export default function CNA({ title1, title2, challenge, approach }: Props) {
  return (
    <section className="cna-block">

      <div className="challenge"> 
        
        <span className="challenge-label">
      
        Challenge

        </span>

        <h3>{title1}</h3>

        <p>{challenge}</p>

      </div> 

      <div className="approach">

        <span className="approach-label">
         Approach
        </span>

        <h3>{title2}</h3>

        <p>{approach}</p>

      </div>

    </section>
  );
}