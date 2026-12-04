import Project from '../../../Project';

function ProjectGroup({ group }) {
  return (
    <section className="ProjectGroup" aria-labelledby={`project-group-${group.id}`}>
      <header className="ProjectGroupHeader">
        <h2 id={`project-group-${group.id}`}>
          {group.logo ? (
            <a href={group.link}><img className="ProjectWordmark" src={group.logo} alt={group.title} /></a>
          ) : group.title}
        </h2>
        {group.tagline && <p><strong>{group.tagline}</strong></p>}
        {group.description && <p>{group.description}</p>}
      </header>
      {group.metrics && (
        <dl className="ProjectMetrics">
          {group.metrics.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="ProjectGrid">
        {group.projects.map((project) => <Project key={project.id} {...project} />)}
      </div>
      {group.repository && <a className="ProjectLink" href={group.repository}>GitHub Repository</a>}
      {group.implementation && (
        <details className="ProjectImplementation" data-no-drag>
          <summary>Technical Implementation</summary>
          <dl>
            {group.implementation.map(([title, description]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </section>
  );
}

export default ProjectGroup;
