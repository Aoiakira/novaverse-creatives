import { useState } from "react";
import "./FAQ.css";

const faqs = [
    {
        question: "Can Novaverse work with existing teams?",
        answer:
            "Absolutely. Whether collaborating with startups, agencies or internal product teams, Novaverse integrates into existing workflows while bringing a fresh perspective."
    },
    {
        question: "Do projects always include research?",
        answer:
            "Whenever appropriate, yes. Understanding people, context and business goals creates stronger outcomes than designing from assumptions."
    },
    {
        question: "Can multiple disciplines be combined?",
        answer:
            "Yes. Many projects naturally combine UX, branding, motion and 3D visualization into one cohesive experience."
    },
    {
        question: "Do you work remotely?",
        answer:
            "Yes. Novaverse collaborates with clients and teams remotely, making location independent of the creative process."
    },
    {
        question: "What does a typical engagement look like?",
        answer:
            "Every project begins with discovery, followed by research, exploration, refinement and delivery. The process is adapted to each project's goals rather than following a rigid template."
    }
];

export default function FAQ() {

    const [open, setOpen] = useState(0);

    return (

        <section className="faq">

            <div className="faqContainer">

                <div className="faqHeader">

                    <p className="sectionLabel">
                        QUESTIONS BEFORE WE BUILD
                    </p>

                    <h2>

                        Everything you
                        might want to know.

                    </h2>

                </div>

                <div className="faqList">

                    {faqs.map((item,index)=>{
                        const isExpanded = open === index;
                        const answerId = `capabilities-faq-answer-${index}`;

                        return (

                        <article
                            key={index}
                            className={`faqItem ${isExpanded ? "active":""}`}
                        >

                            <button
                                type="button"
                                aria-expanded={isExpanded}
                                aria-controls={answerId}
                                onClick={()=>setOpen(isExpanded?-1:index)}
                            >

                                <span>

                                    {String(index+1).padStart(2,"0")}

                                </span>

                                <h3>

                                    {item.question}

                                </h3>

                                <div className="faqIcon">

                                    {open===index ? "−" : "+"}

                                </div>

                            </button>

                            <div
                                className="faqAnswer"
                                id={answerId}
                                aria-hidden={!isExpanded}
                            >

                                <p>

                                    {item.answer}

                                </p>

                            </div>

                        </article>

                        );
                    })}

                </div>

            </div>

        </section>

    );

}
