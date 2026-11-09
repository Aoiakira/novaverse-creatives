import "./MethodStep.css";

type MethodStepProps = {
    number: string;
    title: string;
    quote: string;
    description: string;
    image: string;
    reverse?: boolean;
};

export default function MethodStep({
    number,
    title,
    quote,
    description,
    image,
    reverse = false,
}: MethodStepProps) {

    return (

        <section
            className={`methodStep ${reverse ? "reverse" : ""}`}
        >

            <div className="methodStep__container">

                <div className="methodStep__image">

                    <img
                        src={image}
                        alt={title}
                    />

                </div>

                <div className="methodStep__content">

                    <span className="stepNumber">

                        {number}

                    </span>

                    <h2>

                        {title}

                    </h2>

                    <blockquote>

                        {quote}

                    </blockquote>

                    <p>

                        {description}

                    </p>

                </div>

            </div>

        </section>

    );

}