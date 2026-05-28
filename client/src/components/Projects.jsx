function Projects({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="section-title">
        <span>Projects</span>
        <h2>Featured Work</h2>
      </div>
      <div className="grid-list">
        {projects.length > 0 ? (
          projects.map((project) => (
            <article className="card" key={project._id}>
              <div className="card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer" className="button small">
                    View Project
                  </a>
                ) : null}
              </div>
            </article>
          ))
        ) : (
          <p>Loading projects...</p>
        )}
      </div>
    </section>
  );
}

export default Projects;
