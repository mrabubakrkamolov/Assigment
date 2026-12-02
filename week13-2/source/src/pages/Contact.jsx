import { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (status) {
      setStatus("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus("Please fill in all fields.");
      return;
    }

    console.log("Contact form submitted:", formData);

    setStatus("success");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow"></div>

      <div className="contact-content">
        <span>CONTACT</span>

        <h2>
          Have an idea?
          <br />
          Let's build it.
        </h2>

        <p>
          Have a project, question, or opportunity?
          Send me a message and I'll get back to you.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>

              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows="6"
            ></textarea>
          </div>

          <button type="submit" className="send-button">
            Send Message ↗
          </button>

          {status === "success" && (
            <p className="form-success">
              ✓ Message logged to the console. Thanks for reaching
              out!
            </p>
          )}

          {status !== "success" && status !== "" && (
            <p className="form-error">{status}</p>
          )}
        </form>

        <div className="social-links">
          <a
            href="https://github.com/mrabubakrkamolov"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <Link to="/">Back home ↑</Link>
        </div>
      </div>
    </section>
  );
}

export default Contact;
