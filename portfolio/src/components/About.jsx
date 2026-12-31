import './About.css';

function About() {
  return (
    <div className="about-container">

      <div className="about-content">
        <h1>About Me</h1>

        <h2>Who Am I?</h2>

        <p>
          Hello! I'm John Doe, a passionate software engineer
          with experience in React and Node.js.
          I enjoy creating modern websites and web applications.
        </p>

        <p>
          I love learning new technologies, solving problems,
          and improving my development skills.
        </p>

        <div className="about-details">
          <div>
            <h3>2+</h3>
            <span>Years Experience</span>
          </div>

          <div>
            <h3>10+</h3>
            <span>Projects Completed</span>
          </div>

          <div>
            <h3>5+</h3>
            <span>Technologies</span>
          </div>
        </div>

      </div>

    </div>
  )
}

export default About;