function Skills({ skills }) {
  return (
    <section className="section alternate" id="skills">
      <div className="section-title">
        <span>Skills</span>
        <h2>Technical Experience</h2>
      </div>
      <div className="skill-grid">
        {skills.length > 0 ? (
          skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          ))
        ) : (
          <p>Loading skills...</p>
        )}
      </div>
    </section>
  );
}

export default Skills;
