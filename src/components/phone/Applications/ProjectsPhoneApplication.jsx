import ProjectGroup from '../../shared/Projects/ProjectGroup';
import projectGroups from '../../shared/Projects/catalog';

function ProjectsPhoneApplication() {
  return (
    <main className="PhoneApplication ProjectsPhone">
      <h1>Projects</h1>
      {projectGroups.map((group) => <ProjectGroup key={group.id} group={group} />)}
    </main>
  );
}

export default ProjectsPhoneApplication;
