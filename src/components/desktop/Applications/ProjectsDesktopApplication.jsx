import { useRef } from 'react';
import ApplicationTopBar from '../../../ApplicationTopBar';
import DraggableApplication from '../../../DraggableApplication';
import ProjectGroup from '../../shared/Projects/ProjectGroup';
import projectGroups from '../../shared/Projects/catalog';

function ProjectsDesktopApplication({ appWindow, setWindows, onClose, onToggleVisibility, onFocus }) {
  const appContainerRef = useRef(null);
  const selectedGroup = projectGroups.find((group) => group.id === appWindow.content) ?? projectGroups[0];

  function handleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      appContainerRef.current?.requestFullscreen?.();
    }
  }

  function selectGroup(id) {
    setWindows((windows) => windows.map((window) =>
      window.id === appWindow.id ? { ...window, content: id } : window
    ));
  }

  return (
    <div className="RunningApplicationWrapper" style={{ zIndex: appWindow.order, ...appWindow.style }} onMouseDown={onFocus}>
      <DraggableApplication window={appWindow} setWindows={setWindows} ref={appContainerRef}>
        <ApplicationTopBar
          toggleVisibility={onToggleVisibility}
          close={onClose}
          setFullScreen={handleFullscreen}
          title={appWindow.title}
        />
        <div className="RunningApplication">
          <nav className="applicationOptions ProjectNavigation" aria-label="Projects">
            {projectGroups.map((group) => (
              <button
                key={group.id}
                className={`ApplicationOptionsOption${selectedGroup.id === group.id ? " active" : ""}`}
                type="button"
                data-no-drag
                aria-pressed={selectedGroup.id === group.id}
                onClick={() => selectGroup(group.id)}
              >
                <h5>{group.title}</h5>
              </button>
            ))}
          </nav>
          <div className="Contents ProjectDetails" key={selectedGroup.id}>
            <ProjectGroup group={selectedGroup} />
          </div>
        </div>
      </DraggableApplication>
    </div>
  );
}

export default ProjectsDesktopApplication;
