import Carousel from './Carousel';
import { getTechnologyBadge } from './components/shared/Projects/technologyBadges';

function Project({ title, subtitle, link, repository, desc, technologies, images, imageAlt, caption }) {
  return (
    <article className="ProjectCard">
      <h3>{link ? <a className="ProjectLink" href={link}>{title}</a> : title}</h3>
      {subtitle && <strong>{subtitle}</strong>}
      <p>{desc}</p>
      <ul className="ProjectTechnologies" aria-label="Technologies">
        {technologies.map((technology) => (
          <li key={technology}>
            <img src={getTechnologyBadge(technology)} alt={technology} loading="lazy" />
          </li>
        ))}
      </ul>
      {repository && <a className="ProjectLink" href={repository}>GitHub Repository</a>}
      {images?.length > 0 && <figure className="ProjectMedia">
        <Carousel images={images} imgAlt={imageAlt} imageClassName="ProjectImage" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>}
    </article>
  );
}

export default Project;
