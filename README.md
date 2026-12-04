# [🐧Linux Portfolio Website (Click Me)](https://kyrylo.uk)


Portfolio website inspired by Ubuntu Linux or an iOS device (based on your device), featuring a Falling Blocks game with persistent high scores. Built with React.js, Node.js, and SQLite3.
<p>
  <img src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/-React-61DAFB?style=flat&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/-HTML5-E34F26?style=flat&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/-CSS3-1572B6?style=flat&logo=css3&logoColor=white">
</p>

## 🔧 Features
  - Falling Code game
  - My CV as an Application
  - About Me section
  - Projects section

## 💻
<p align="center">
  <img src="/ImagesForGitHub/Desktop.png" width="90%">
</p>

## 📱
<p align="center">
  <img src="/ImagesForGitHub/Phone.jpeg" width="30%">
  <img src="/ImagesForGitHub/PhoneAboutMe.jpeg" width="30%">
  <img src="/ImagesForGitHub/PhoneProjects.jpeg" width="30%">
</p>

## Architecture and design

The portfolio is a React 18 single-page application built with Create React App. It presents the same personal and project material through an Ubuntu-inspired desktop and an iOS-inspired phone interface. The portfolio itself is also one of the featured projects, so visitors can try the interface while reading about it.

| Area | What exists and why |
| --- | --- |
| App entry | [`src/App.js`](src/App.js) uses viewport width to choose the shell, with the phone layout below 768 px. It checks when the page mounts and whenever the browser resizes. The separate shells let wide screens use overlapping windows and narrow screens use full-page views. Both share the top bar. The particle animation sits over the desktop wallpaper behind the windows. |
| Desktop | [`Desktop.jsx`](src/components/desktop/Desktop.jsx) opens About Me and Projects by default so visitors see the portfolio immediately. The dock lists the internal apps and links to GitHub and LinkedIn. Desktop icons provide another way to open the main portfolio apps. Desktop state stores window visibility, position, size, stacking order, and selected content where applicable. Clicking a window brings it forward. Title-bar controls hide, close, or request browser fullscreen. |
| Window geometry | [`DraggableApplication.jsx`](src/DraggableApplication.jsx) handles window movement and edge resizing. [`windowBounds.js`](src/components/desktop/windowBounds.js) fits windows into the available area on load and resize, accounting for the dock and top bar. Dragging allows a window to move partly off-screen while keeping its title bar reachable. Commit `75aee838` records the change that keeps desktop windows from being dragged above the top bar. |
| Phone | [`Phone.jsx`](src/components/phone/Phone.jsx) has a launcher at `/` and routes for `/aboutme`, `/projects`, and `/cv`. The home button returns to the launcher, and browser history works between phone views. About Me and Projects stack their content in a scrollable page. Falling Code is available from the desktop dock. |
| Shared content | [`src/components/shared`](src/components/shared) contains the biography, education, volunteering, hobbies, project catalog, and PDF viewer. The desktop wrappers provide section or project buttons, and the phone wrappers display the same components in order. Editing shared content updates both experiences. |
| Project cards | [`Project.jsx`](src/Project.jsx) gives entries a consistent title, description, project link, technology list, and image gallery. [`Carousel.jsx`](src/Carousel.jsx) adds previous and next buttons when an entry has multiple images. Project media is imported from `src/assets/images/`. Technology badges use the flat Shields.io style from the GitHub profile README. |
| CV | Both CV apps preview and download the same [PDF](public/assets/Kyrylo_Postupalenko_CV.pdf). [`PDFViewer.jsx`](src/components/shared/PDFViewer.jsx) uses React-PDF and PDF.js, and observes the container width to scale pages as the window or screen changes size. The frontend serves the PDF.js worker locally, and the npm `postinstall` script copies it from the installed package into `public/`. |
| Styling | [`src/css/App.css`](src/css/App.css) contains the shared styling and shell layouts. Wallpapers, icons, and profile and project images live under `src/assets/`. Files in `public/` include the HTML entry, manifest, PDF, and PDF worker. |

### Portfolio projects

The Projects app follows the GitHub profile’s groups. PowerBander covers the Touge Chime, 3D Store, and Companion App, together with launch metrics. Keyevus includes Global News Intelligence and Keyevus Studio. Hackathon Projects features Git Happens. Commercial features RPER LTD. Other Projects includes Website Portfolio, Image to STL, and Computer Science PowerPoint. The desktop sidebar switches between groups, and the phone layout shows them in order.

### Falling Code and the leaderboard

[`FallingBlocks.jsx`](src/FallingBlocks.jsx) runs the game in the browser. It uses a 19 × 10 board, drops pieces every 500 ms, and scores one point per cleared row. Left and right move the piece, down moves it one row, and up rotates it. The grid scales to fit the game window. At game over, the player can enter a name and submit a score through [`Leaderboard.js`](src/Leaderboard.js).

The [Express server](server/index.cjs) serves the production React build and handles scores on the same origin. The game runs in the browser before the leaderboard request. SQLite stores scores across browser sessions and server restarts.

- `GET /scores` returns the ten highest scores in descending order as objects with `username` and `score`.
- `POST /scores` accepts JSON with a `username` and numeric `score`, inserts a row, and returns its ID, username, and score. The API stores the score supplied by the client. The leaderboard refreshes after a successful submission.
- The frontend calls the relative URL `/scores`. Create React App proxies API requests to port 3002 during development. The server uses Node’s built-in SQLite module and creates `server/data/highscores.db` on first start unless `SCORES_DB_PATH` specifies another file.

## Local development

Use Node.js 24 or later. Install dependencies with `npm ci` from the portfolio repository root. Run the frontend and API in separate terminals.

```sh
npm start
```

```sh
npm run serve
```

Open the URL printed by the frontend command. The API defaults to `127.0.0.1:3002`, where the frontend proxy expects it. Local scores go into the git-ignored `server/data/` directory. To run the production setup locally, run `npm run build` and then `npm run serve`. The server serves both the build and API from port 3002. Resize across 768 px to try both interfaces. Run `CI=true npm test -- --watch=false --runInBand` for a one-off frontend test run.

## Deployment

The [deployment workflow](.github/workflows/deploy.yml) runs on pushes to `main`. GitHub Actions builds a Linux ARM64 image with Buildx and publishes it to GitHub Container Registry. The [Dockerfile](Dockerfile) builds React with Node.js 24 and starts Express to serve both the static bundle and the leaderboard API. Express also serves the app entry for direct visits to the phone routes.

The deployment job connects to the Raspberry Pi 4 over SSH through Cloudflare, pulls the image, and replaces the `portfolio` container. The site still uses host port 3001, mapped to container port 80. The named Docker volume `portfolio-data` holds `/data/highscores.db` so container replacements preserve leaderboard scores.

### Moving existing scores

The old local database was empty. The new local database is initialized at `server/data/highscores.db` with an empty `scores` table. The file is git-ignored and the server recreates it on first start in a fresh checkout. To restore an existing local snapshot, stop the server and back up the current file before replacing it.

The live API used a separate host, so its SQLite database must be backed up and transferred separately if those scores should carry over. Before deploying the new container, take a consistent snapshot from the old API host with SQLite’s `.backup` command and copy it to the Pi. On the Pi, with the snapshot named `highscores.db` in the current directory, seed the volume before the new container serves traffic.

```sh
docker volume create portfolio-data
docker run --rm \
  --mount source=portfolio-data,target=/data \
  --mount type=bind,source="$PWD/highscores.db",target=/import/highscores.db,readonly \
  alpine sh -ec 'test ! -e /data/highscores.db && cp /import/highscores.db /data/highscores.db'
```

The import command stops if the volume already has a database. After deployment, verify the leaderboard on the portfolio domain before retiring the old API.

## Where to make changes

| Change | Files to update |
| --- | --- |
| Edit the biography, education, volunteering, or hobbies | [`src/components/shared/AboutMe/`](src/components/shared/AboutMe) |
| Edit a project | Its entry in the [shared project catalog](src/components/shared/Projects/catalog.js) and any images in [`src/assets/images/`](src/assets/images) |
| Add or reorder a project | Update the [shared project catalog](src/components/shared/Projects/catalog.js). Both layouts use its order. |
| Replace the CV | Replace [`public/assets/Kyrylo_Postupalenko_CV.pdf`](public/assets/Kyrylo_Postupalenko_CV.pdf) at the same path to update both previews and download buttons. |
| Change desktop window behavior | Edit [`Desktop.jsx`](src/components/desktop/Desktop.jsx), [`DraggableApplication.jsx`](src/DraggableApplication.jsx), or [`windowBounds.js`](src/components/desktop/windowBounds.js) according to the behavior. |
| Change the game or scoring | Edit [`FallingBlocks.jsx`](src/FallingBlocks.jsx) for gameplay, [`Leaderboard.js`](src/Leaderboard.js) for requests and display, or [`server/index.cjs`](server/index.cjs) for storage and ranking. |

## Verification status

The three [window bounds tests](src/components/desktop/windowBounds.test.js) pass. They cover the starting windows at the desktop breakpoint, resizing to a narrower viewport, and keeping the title bar reachable during a drag. The full Jest run stops in [`App.test.js`](src/App.test.js) because the test runner cannot parse the React-PDF ES module. That test still asserts the starter “Learn React” text.

The production build succeeded with warnings for unused variables in About Me and stale browser data. Local HTTP checks verified score submission and ranking, restarting with an existing SQLite database, serving the CV and phone routes from the production build, and forwarding GET and POST through the development proxy. The Docker image and live deployment were outside the verification.
