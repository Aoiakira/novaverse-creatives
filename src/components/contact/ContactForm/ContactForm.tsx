import { useState, type FormEvent } from "react";
import "./ContactForm.css";

type SubmissionState = "idle" | "sending" | "success" | "error";

const WEB3FORMS_ACCESS_KEY = "91615748-45a5-41ac-bcc1-7167f80fb746";

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !WEB3FORMS_ACCESS_KEY
    ) {
      setStatus("error");
      setErrorMessage(
        "The contact form is not configured yet. Please add the Web3Forms access key."
      );
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("access_key", WEB3FORMS_ACCESS_KEY);
    formData.set("subject", "New project inquiry | NOVAVERSE CREATIVES");
    formData.set("from_name", "NOVAVERSE CREATIVES Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

    
if (response.ok && result.success) {
  setStatus("success");

  // Send a successful enquiry event to Google Tag Manager.
  const dataLayerWindow = window as Window & {
    dataLayer?: Record<string, unknown>[];
  };

  dataLayerWindow.dataLayer = dataLayerWindow.dataLayer || [];

  dataLayerWindow.dataLayer.push({
    event: "form_submit_success",
    form_name: "project_enquiry",
  });

  form.reset();
} else {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "Your message could not be sent. Please check the details and try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A connection issue prevented the message from being sent. Please try again."
      );
    }
  }

  return (
    <section className="contactForm" id="start-project" aria-labelledby="contact-title">
      <div className="formContainer">
        <div className="contactIntro">
          <p className="sectionLabel">
            <span className="sectionLabelMark" aria-hidden="true" />
            START A CONVERSATION
          </p>

          <h2 className="contactTitle" id="contact-title">
            Have a world
            <br />
            <span>in mind?</span>
          </h2>

          <p className="contactDescription">
            Tell us a little about what you’re imagining. From a digital
            experience to a visual world, every good project starts somewhere.
          </p>
        </div>

        <form className="projectForm" onSubmit={handleSubmit}>
          <input
            type="hidden"
            name="access_key"
            value={WEB3FORMS_ACCESS_KEY}
          />
          <input
            type="hidden"
            name="subject"
            value="New project inquiry | NOVAVERSE CREATIVES"
          />
          <input
            type="hidden"
            name="from_name"
            value="NOVAVERSE CREATIVES Website"
          />

          {/* Honeypot field: helps filter simple automated spam. */}
          <input
            className="formHoneypot"
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="formSectionHeading">
            <span>01 / THE BASICS</span>
            <span>Required fields marked *</span>
          </div>

          <div className="formGrid">
            <div className="formField">
              <label htmlFor="contact-name">Your name <span>*</span></label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="What should we call you?"
                autoComplete="name"
                required
                maxLength={100}
              />
            </div>

            <div className="formField">
              <label htmlFor="contact-email">Email address <span>*</span></label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </div>

            <div className="formField">
              <label htmlFor="contact-company">Company / organisation</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                placeholder="Where are you creating from?"
                autoComplete="organization"
                maxLength={150}
              />
            </div>

            <div className="formField">
              <label htmlFor="contact-service">What are you looking for? <span>*</span></label>
              <select id="contact-service" name="project_type" defaultValue="" required>
                <option value="" disabled>Select a direction</option>
                <option value="Experience design / UX UI">Experience design / UX UI</option>
                <option value="3D / spatial visualisation">3D / spatial visualisation</option>
                <option value="Motion / animation">Motion / animation</option>
                <option value="Branding / visual identity">Branding / visual identity</option>
                <option value="Product / industrial design">Product / industrial design</option>
                <option value="XR / immersive experience">XR / immersive experience</option>
                <option value="Creative collaboration">Creative collaboration</option>
                <option value="Something else">Something else</option>
              </select>
            </div>
          </div>

          <div className="formSectionHeading formSectionHeadingSpaced">
            <span>02 / THE PROJECT</span>
            <span>Give the idea some shape</span>
          </div>

          <div className="formGrid">
            <div className="formField">
              <label htmlFor="contact-budget">Estimated budget</label>
              <select id="contact-budget" name="budget" defaultValue="">
                <option value="">Not decided yet</option>
                <option value="Under ₹25,000">Under ₹25,000</option>
                <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                <option value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</option>
                <option value="₹1,00,000–₹3,00,000">₹1,00,000–₹3,00,000</option>
                <option value="₹3,00,000+">₹3,00,000+</option>
                <option value="Prefer to discuss">Prefer to discuss</option>
              </select>
            </div>

            <div className="formField">
              <label htmlFor="contact-timeline">Ideal timeline</label>
              <select id="contact-timeline" name="timeline" defaultValue="">
                <option value="">Flexible / to be discussed</option>
                <option value="As soon as possible">As soon as possible</option>
                <option value="Within 2–4 weeks">Within 2–4 weeks</option>
                <option value="Within 1–3 months">Within 1–3 months</option>
                <option value="3+ months">3+ months</option>
              </select>
            </div>
          </div>

          <div className="formField formMessageField">
            <label htmlFor="contact-message">Tell us what you have in mind <span>*</span></label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="The idea, the challenge, the feeling you want to create…"
              required
              minLength={10}
              maxLength={5000}
            />
            <div className="fieldHint">A rough idea is enough to begin.</div>
          </div>

          <div className="formFooter">
            <p className="formPrivacyNote">
              Your details will only be used to respond to this enquiry.
            </p>

            <button
              className="formSubmit"
              type="submit"
              disabled={status === "sending"}
            >
              <span>{status === "sending" ? "SENDING" : "SEND INQUIRY"}</span>
              <span className="submitArrow" aria-hidden="true">
                {status === "sending" ? "…" : "↗"}
              </span>
            </button>
          </div>

          <div className="formFeedback" aria-live="polite" role="status">
            {status === "success" && (
              <p className="formSuccess">
                Thank you for reaching out. Your message is on its way. We’ll be
                in touch soon.
              </p>
            )}
            {status === "error" && <p className="formError">{errorMessage}</p>}
          </div>
        </form>

        <div className="contactClosing" aria-hidden="true">
          <span>GOOD THINGS BEGIN WITH A CONVERSATION.</span>
          <span>NC / DELHI, INDIA</span>
        </div>
      </div>
    </section>
  );
}
