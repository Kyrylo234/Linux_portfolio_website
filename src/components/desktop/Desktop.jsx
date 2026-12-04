import Application from '../../Application.jsx'
import TopBar from '../../TopBar.jsx';
import TaskBar from '../../TaskBar.jsx';
import React, {useCallback, useEffect, useState } from 'react';
import { fitWindowToViewport } from './windowBounds';
import AboutMeDesktopApplication from './Applications/AboutMeDesktopApplication.jsx';
import ProjectsDesktopApplication from './Applications/ProjectsDesktopApplication.jsx';
import NotePad from '../../assets/appIcons/notepad.svg'
import Linux from '../../assets/appIcons/ubuntu.svg'
import CVDesktopApplication from './Applications/CVDesktopApplication.jsx';
import cvImage from '../../assets/appIcons/cv.svg'
import RunningTetrisApplication from './Applications/FallingBlocksDesktopApplication.jsx';
import Game from '../../assets/appIcons/game.svg'

import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const wallpaperParticles = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  particles: {
    number: { value: 200 },
    color: { value: "#98119bff" },
    shape: { type: "circle" },
    opacity: { value: 0.8, random: { enable: true, minimumValue: 0.4 } },
    size: { value: 4, random: { enable: true, minimumValue: 2 } },
    move: {
      direction: "bottom",
      enable: true,
      speed: 2,
      outModes: { default: "out" },
    },
  },
  interactivity: {
    events: {
      onHover: { enable: false },
      onClick: { enable: false },
    },
  },
};

function Desktop() { 
  const initParticles = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const [windows, setWindows] = useState(() => [
    { id: "aboutMe", 
      title: "About Me", 
      visible: true, 
      component: AboutMeDesktopApplication, 
      style: { backgroundColor: "rgb(184, 129, 175)" }, 
      image: NotePad, 
      alt:"LinkedIn logo", 
      width: 500,
      height: 500,
      left: 150,
      top: 50, 
      content: "about",
      order: 1},
    { id: "projects", 
      title: "Projects", 
      visible: true, 
      component: ProjectsDesktopApplication, 
      style: { backgroundColor: "rgb(184, 129, 175)" },
      image: Linux, 
      alt:"Linux Ubuntu logo",
      width: 500,
      height: 500,
      left: 700,
      top: 100, 
      order: 2},
    { id: "cv", 
      title: "CV", 
      visible: false, 
      component: CVDesktopApplication, 
      style: { backgroundColor: "rgba(0, 0, 0, 0)" },
      image: cvImage, 
      alt:"CV",
      width: 500,
      height: 500,
      left: 200,
      top: 400,
      order: 3},
    { id: "fallingBlocks", 
      title: "Falling Code", 
      visible: false, 
      component: RunningTetrisApplication, 
      style: { backgroundColor: "rgba(0, 0, 0, 0)" },
      image: Game, 
      alt:"Falling Blocks Code Game",
      width: 500,
      height: 500,
      left: 800,
      top: 400,
      order: 3}
  ].map((win) => fitWindowToViewport(win, window.innerWidth, window.innerHeight)));

  useEffect(() => {
    const fitOpenWindows = () => {
      setWindows((previous) => previous.map((win) =>
        fitWindowToViewport(win, window.innerWidth, window.innerHeight)
      ));
    };

    window.addEventListener('resize', fitOpenWindows);
    return () => window.removeEventListener('resize', fitOpenWindows);
  }, []);

  const bringToFront = (id) => {
    setWindows((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const targetIndex = sorted.findIndex((w) => w.id === id);
      const target = sorted.splice(targetIndex, 1)[0];
      sorted.push(target);
      return sorted.map((win, index) => ({ ...win, order: index + 1 }));
    });
  };

  // toggle window visibility
  const toggleVisibility = (id, forceValue = null) => {
    setWindows(prev => {
      const index = prev.findIndex(win => win.id === id);
      if (index === -1) return prev; // nothing to update

      const target = prev[index];
      const newVisible = forceValue !== null ? forceValue : !target.visible;

      // clone the array
      const updated = [...prev];

      // update only the changed window
      updated[index] = {
        ...target,
        visible: newVisible,
        style: {
          backgroundColor: newVisible
            ? "rgb(184, 129, 175)" // active color
            : "rgba(0, 0, 0, 0)"   // inactive color
        }
      };

      return updated;
    });
  };

  return (
    <div className='App'>
      <div className="DesktopWallpaperAnimation" aria-hidden="true">
        <Particles options={wallpaperParticles} init={initParticles} />
      </div>
      <TaskBar windows={windows} toggleVisibility={toggleVisibility}/>
      <TopBar/>
      <Application toggleVisibility={toggleVisibility} />
      {windows.map((win) =>
        win.visible && (
          <win.component
            key={win.id}
            appWindow={win}
            setWindows={setWindows}
            onClose={() => toggleVisibility(win.id, false)}
            onToggleVisibility={() => toggleVisibility(win.id)}
            onFocus={() => bringToFront(win.id)}
          />
        )
      )}
    </div>
  );
}

export default Desktop;
