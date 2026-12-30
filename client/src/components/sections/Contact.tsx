
import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';

function Contact() {
  const [enquiryStatus, setEnquiryStatus] = useState('');

  const handleEnquirySubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setEnquiryStatus(
      'Thank you. The enquiry form is ready for connection to the academy email or booking system before launch.'
    );
  };

  return (
    <section
      className="contact contact-form-section"
      id="contact"
    >
      <div className="contact-form-inner">

        <div className="contact-intro">
          <div className="section-kicker">
            LET'S WORK TOGETHER
          </div>

          <h2>
            Ready to take<br />
            the next <em>step?</em>
          </h2>

          <p>
            Tell us what you want to learn, where you need
            support or what you'd like to build. We'll help
            you find the right place to begin.
          </p>

          <div className="contact-promise">
            <span />
            PERSONAL GUIDANCE. A CLEAR WAY FORWARD.
          </div>
        </div>

        <form
          className="enquiry-form"
          onSubmit={handleEnquirySubmit}
        >

          <div className="form-row">
            <label>
              NAME
              <input
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              EMAIL
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>
          </div>

          <label>
            WHAT WOULD YOU LIKE HELP WITH?

            <select
              name="interest"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a learning pathway
              </option>

              <option>Academic learning</option>
              <option>Technology &amp; data</option>
              <option>Hebrew studies</option>
              <option>Not sure yet — help me choose</option>
            </select>
          </label>

          <label>
            TELL US A LITTLE ABOUT IT

            <textarea
              name="message"
              rows={4}
              placeholder="What are you hoping to learn or achieve?"
              required
            />
          </label>

          <button
            className="button button-gold enquiry-submit"
            type="submit"
          >
            Prepare my enquiry
            <ArrowUpRight size={16} />
          </button>

          {enquiryStatus && (
            <p className="form-status" role="status">
              {enquiryStatus}
            </p>
          )}

          <span className="form-footnote">
            Your details will only be used to respond
            to your enquiry.
          </span>

        </form>
      </div>
    </section>
  );
}

export default Contact;
