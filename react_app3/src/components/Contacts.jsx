import './Contacts.css'

function Contacts() {
  return (
    <div className="contact-page">

      <div className="contact-container">

        {/* Left Side - Contact Information */}
        <div className="contact-info">
          <h1>Get In Touch</h1>

          <p>
            Have a question or want to work together?
            Feel free to contact us. We would love to hear from you!
          </p>

          <div className="contact-detail">
            <h3>Email</h3>
            <p>support@example.com</p>
          </div>

          <div className="contact-detail">
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-detail">
            <h3>Address</h3>
            <p>Pune, Maharashtra, India</p>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form>
            <div className="contact-input-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                type="email"
                id="contact-email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}

export default Contacts
