import profile from "../assets/profile.png";
function Hero() {
   return (
    <section id="home" className="hero">

      <div className="hero-text">

        <h3>Hello 👋</h3>

        <h1>
          I'm <span>Priyanshi Tare</span>
        </h1>

        <h2>React Frontend Developer</h2>

        <p>
          Passionate React Frontend Developer creating beautiful,
          responsive and modern websites using HTML, CSS,
          JavaScript, React and Vite.
        </p>

        <div className="hero-buttons">

          <button>Hire Me</button>

          <button className="outline">
            Download Resume
          </button>

        </div>

      </div>

      <div className="hero-image">

        <img
           src={profile}
           alt="Priyanshi Tare"
           className="profile-img"
       />

      </div>

    </section>
  );
}

export default Hero;