import "./ContactForm.css";

export default function ContactForm() {

    return (

        <section className="contactForm">

            <div className="formContainer">

                <p className="sectionLabel">
                    START A CONVERSATION
                </p>

                <form>

                    <label>

                        Hello, my name is

                        <input
                            type="text"
                            placeholder="Your Name"
                        />

                    </label>

                    <label>

                        I'm reaching out regarding

                        <input
                            type="text"
                            placeholder="Project / Collaboration"
                        />

                    </label>

                    <label>

                        Here's what I'm thinking

                        <textarea
                            rows={8}
                            placeholder="Tell me about your project..."
                        />

                    </label>

                    <button type="submit">

                        Send Message &rarr;

                    </button>

                </form>

            </div>

        </section>

    );

}