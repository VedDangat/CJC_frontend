import './About.css'

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Us</h1>

        <h3>Welcome to My React Application</h3>

        <p>
          We are passionate about learning and exploring modern web
          development technologies. Our goal is to build creative,
          responsive and user-friendly web applications using React.
        </p>

        <p>
          This application demonstrates React components, CSS styling
          and Bootstrap integration.
        </p>

        <button className="about-btn">Learn More</button>
      </div>

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
          alt="Web development workspace"
        />
      </div>
    </div>
  )
}

export default About