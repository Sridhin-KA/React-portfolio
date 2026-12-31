import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to My Portfolio</h1>

        <h2>Hello, I'm John Doe 👋</h2>

        <p>
          I'm a software engineer with experience in
          React and Node.js. I love building modern,
          responsive and user-friendly web applications.
        </p>

        <button className="home-btn">
          Explore My Work
        </button>
      </div>

      <div className="home-image">
        <img
          src="/images/room-him.jpg"
          alt="My Portfolio"
        />
      </div>
    </div>
  );
}

export default Home;