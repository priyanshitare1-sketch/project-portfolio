function Projects() {
  const projects = [
    {
      title: "Fashion Store",
      description: "A modern React e-commerce website for fashion products."
    },
    {
      title: "Personal Portfolio",
      description: "A responsive portfolio website built with React."
    },
    {
      title: "Weather App",
      description: "A weather application using JavaScript and Weather API."
    }
  ];

  return (
    <section id="projects" className="section">

      <h2>My Projects</h2>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <button>View Project</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;