import { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "Timing depends on the scope, complexity, and deliverables. After an initial conversation, we’ll agree on milestones and a realistic schedule before work begins.",
  },
  {
    question: "Do you work internationally?",
    answer:
      "Yes. Novaverse works with clients across locations through remote meetings, shared project tools, and clear written updates.",
  },
  {
    question: "Can you work with agencies?",
    answer:
      "Yes. We can join an agency team for a defined part of a project or collaborate across design, visualization, and creative technology, depending on what the work needs.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "We can review an NDA when confidentiality is needed. Please let us know before sharing sensitive information so terms can be agreed first.",
  },
  {
    question: "What software do you use?",
    answer:
      "The tools depend on the project. The current toolkit includes Figma for interface design, Blender for 3D work, and Unity for immersive experiences.",
  },
];

export default function FAQ() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <section className="faq" aria-labelledby="contact-faq-title">
      <h2 id="contact-faq-title">COMMON QUESTIONS</h2>

      {faqs.map(({ question, answer }, index) => {
        const isOpen = openQuestion === index;
        const answerId = `contact-faq-answer-${index + 1}`;

        return (
          <article key={question} className="faqItem">
            <h3>
              <button
                className="faqQuestion"
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenQuestion(isOpen ? null : index)}
              >
                <span>{question}</span>
                <span className="faqIcon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div className="faqAnswer" id={answerId} hidden={!isOpen}>
              <p>{answer}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}