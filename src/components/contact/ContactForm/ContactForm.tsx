
import { useState, type FormEvent } from "react";
import "./ContactForm.css";

type SubmissionState = "idle" | "sending" | "success" | "error";

const WEB3FORMS_ACCESS_KEY = "91615748-45a5-41ac-bcc1-7167f80fb746";

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setErrorMessage("The contact form is not configured yet.");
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

        // Track successful form submission in Google Tag Manager.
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
            "Your message could not be sent. Please try again."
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
    <section
      className="contactForm"
      id="start-project"
      aria-labelledby="contact-title"
    >
      <div className="formContainer">

        {/* INTRODUCTION */}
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
            Tell us a little about what you're imagining.
            From a digital experience to a visual world,
            every good project starts somewhere.
          </p>
        </div>

        {/* CONTACT FORM */}
        <form className="projectForm" onSubmit={handleSubmit}>

          {/* WEB3FORMS HONEYPOT */}
          <input
            className="formHoneypot"
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="formSectionHeading">
            <span>PROJECT ENQUIRY</span>
            <span>Required fields marked *</span>
          </div>

          <div className="formGrid">

            {/* 01 - NAME */}
            <div className="formField">
              <label htmlFor="contact-name">
                Name <span>*</span>
              </label>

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

            {/* 02 - EMAIL */}
            <div className="formField">
              <label htmlFor="contact-email">
                Email address <span>*</span>
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </div>

            {/* 03 - PHONE */}
            <div className="formField">
              <label htmlFor="contact-phone">
                Phone number <span>*</span>
              </label>

              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                autoComplete="tel"
                inputMode="tel"
                required
                maxLength={30}
              />
            </div>

            {/* 04 - AREA OF INTEREST */}
            <div className="formField">
              <label htmlFor="contact-interest">
                Area of interest <span>*</span>
              </label>

              <select
                id="contact-interest"
                name="area_of_interest"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select an area of interest
                </option>

                <option value="Experience Design / UX UI">
                  Experience Design / UX UI
                </option>

                <option value="3D / Spatial Visualisation">
                  3D / Spatial Visualisation
                </option>

                <option value="Motion / Animation">
                  Motion / Animation
                </option>

                <option value="Branding / Visual Identity">
                  Branding / Visual Identity
                </option>

                <option value="Product / Industrial Design">
                  Product / Industrial Design
                </option>

                <option value="XR / Immersive Experience">
                  XR / Immersive Experience
                </option>

                <option value="Creative Collaboration">
                  Creative Collaboration
                </option>

                <option value="Something Else">
                  Something Else
                </option>
              </select>
            </div>

          </div>

          {/* 05 - DESCRIPTION */}
          <div className="formField formMessageField">
            <label htmlFor="contact-message">
              Description <span>*</span>
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell us what you have in mind..."
              required
              minLength={10}
              maxLength={5000}
            />

            <div className="fieldHint">
              A rough idea is enough to begin.
            </div>
          </div>

          {/* SUBMISSION */}
          <div className="formFooter">
            <p className="formPrivacyNote">
              Your details will only be used to respond
              to your enquiry.
            </p>

            <button
              className="formSubmit"
              type="submit"
              disabled={status === "sending"}
            >
              <span>
                {status === "sending" ? "SENDING" : "SEND INQUIRY"}
              </span>

              <span className="submitArrow" aria-hidden="true">
                {status === "sending" ? "…" : "↗"}
              </span>
            </button>
          </div>

          {/* SUCCESS / ERROR FEEDBACK */}
          <div
            className="formFeedback"
            aria-live="polite"
            role="status"
          >
            {status === "success" && (
              <p className="formSuccess">
                Thank you for reaching out. Your message is
                on its way. We'll be in touch soon.
              </p>
            )}

            {status === "error" && (
              <p className="formError">
                {errorMessage}
              </p>
            )}
          </div>

        </form>

        {/* CLOSING */}
        <div className="contactClosing" aria-hidden="true">
          <span>GOOD THINGS BEGIN WITH A CONVERSATION.</span>
          <span>NC / DELHI, INDIA</span>
        </div>

      </div>
    </section>
  );
}
