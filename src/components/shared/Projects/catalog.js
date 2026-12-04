import keyevusWordmark from '../../../assets/images/Keyevus/wordmark.webp';
import powerbanderWordmark from '../../../assets/images/TougeChime/powerbander.svg';
import keyevusGlobe from '../../../assets/images/Keyevus/globe.webp';
import tougeChime from '../../../assets/images/TougeChime/chime.webp';
import webStore from '../../../assets/images/ThreeJSWebsite/threeJS.webp';
import powerbanderApp from '../../../assets/images/PowerbanderApp/TougeChimeApp.webp';
import portfolioDesktop from '../../../assets/images/PortfolioWebsite/Desktop.webp';
import portfolioPhone from '../../../assets/images/PortfolioWebsite/Phone.webp';
import stlInterface from '../../../assets/images/ImageToSTL/photo1.webp';
import stlResult from '../../../assets/images/ImageToSTL/photo2.webp';
import rper from '../../../assets/images/RPER/RPER.webp';
import csppt1 from '../../../assets/images/CSPPT/CSPPT.webp';
import csppt2 from '../../../assets/images/CSPPT/image2.webp';
import csppt3 from '../../../assets/images/CSPPT/image3.webp';
import csppt4 from '../../../assets/images/CSPPT/image4.webp';
import csppt5 from '../../../assets/images/CSPPT/image5.webp';

const projects = [
  {
    id: 'keyevus',
    title: 'Global News Intelligence',
    link: 'https://keyevus.vercel.app',
    desc: 'Interactive 3D news globe with AI-assisted sentiment analysis, geographic extraction, and persistent news archiving.',
    technologies: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'Gemini AI', 'Vercel'],
    images: [keyevusGlobe],
    imageAlt: ['Keyevus news markers on a 3D globe alongside publisher headlines'],
  },
  {
    id: 'keyevus-studio',
    title: 'Keyevus Studio',
    link: 'https://github.com/Kyrylo234/keyevus/tree/main/video-pipeline',
    desc: 'Automated news video production pipeline with programmable globe animations, local AI narration, and agent-driven workflows.',
    technologies: ['Python', 'TypeScript', 'Playwright', 'FFmpeg', 'Apple MLX', 'Kokoro TTS'],
  },
  {
    id: 'git-happens',
    title: 'Git Happens',
    subtitle: 'Team Project (2 Developers) | Frontend Developer',
    link: 'https://git-happens-peach.vercel.app',
    desc: 'GitHub analytics tool that ranks questionable commit habits through humorous achievements and interactive visualisations. Developed in collaboration with Charlie Bloomfield.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    images: ['https://git-happens-peach.vercel.app/api/charts/score-breakdown.svg?repo=Charlie-Bloomfield%2FGit_Happens&theme=light'],
    imageAlt: ['Git Happens score breakdown chart'],
  },
  {
    id: 'touge-chime',
    title: 'Touge Chime',
    subtitle: 'Hardware & Firmware',
    link: 'https://powerbander.tech',
    desc: 'Custom automotive hardware with real-time GPS processing, solenoid control, and Bluetooth communication.',
    technologies: ['C', 'ESP32', 'FreeCAD'],
    images: [tougeChime],
    imageAlt: ['Touge Chime hardware'],
  },
  {
    id: 'web-store',
    title: '3D Store',
    subtitle: 'E-commerce & Infrastructure',
    link: 'https://powerbander.tech',
    desc: 'Interactive 3D storefront with Stripe payments, self-hosted Linux infrastructure, and automated deployments.',
    technologies: ['Next.js', 'Three.js', 'TypeScript', 'Blender', 'Docker'],
    images: [webStore],
    imageAlt: ['The garage-themed Powerbander storefront'],
  },
  {
    id: 'powerbander-app',
    title: 'Companion App',
    subtitle: 'Mobile & BLE Integration',
    link: 'https://apps.apple.com/us/app/powerbander/id6762231997',
    desc: 'Published iOS companion app with real-time wireless hardware control and custom GATT services.',
    technologies: ['Flutter', 'Dart', 'Bluetooth LE', 'iOS'],
    images: [powerbanderApp],
    imageAlt: ['Powerbander mobile app'],
  },
  {
    id: 'portfolio',
    title: 'Website Portfolio',
    link: 'https://kyrylo.uk/',
    repository: 'https://github.com/Kyrylo234/Linux_portfolio_website',
    desc: 'Linux/iOS-themed web desktop with an embedded arcade game and persistent high scores.',
    technologies: ['React', 'Node.js', 'SQLite'],
    images: [portfolioDesktop, portfolioPhone],
    imageAlt: ['Portfolio desktop layout', 'Portfolio phone layout'],
  },
  {
    id: 'image-to-stl',
    title: 'Image to STL',
    link: 'https://github.com/Kyrylo234/image_to_stl',
    desc: 'Python data processing pipeline converting 2D image heightmaps into 3D-printable STL models.',
    technologies: ['Python', 'NumPy'],
    images: [stlInterface, stlResult],
    imageAlt: ['User interface to convert images', 'Converted STL model display'],
  },
  {
    id: 'rper',
    title: 'RPER LTD',
    subtitle: 'Commercial Work',
    link: 'https://rpparts.uk',
    desc: 'Commercial e-commerce website developed for an engineering company.',
    technologies: ['JavaScript', 'React'],
    images: [rper],
    imageAlt: ['RPER Website'],
  },
  {
    id: 'csppt',
    title: 'Computer Science PowerPoint',
    link: 'https://github.com/Kyrylo234/CSPPT',
    desc: 'A presentation application for the tech field, integrating UML diagrams, a built-in command line, and live coding support — all inside your slides.',
    technologies: ['Java', 'Git'],
    images: [csppt1, csppt2, csppt3, csppt4, csppt5],
    imageAlt: ['Command line interface', 'Graph diagrams', 'Presentation demo', 'UML diagrams and live coding', 'UML diagram creation'],
  },
];

const projectGroups = [
  {
    id: 'powerbander',
    title: 'PowerBander',
    logo: powerbanderWordmark,
    link: 'https://powerbander.tech/',
    tagline: 'A Hardware & Software Brand.',
    description: 'Founded and independently developed an automotive hardware brand built around the Touge Chime, combining custom hardware, embedded firmware, mobile software, and e-commerce into an integrated commercial product.',
    projectIds: ['touge-chime', 'web-store', 'powerbander-app'],
    metrics: [
      ['300+', 'Batch 1 Email Sign-ups'],
      ['1.5M+', 'Organic Views'],
      ['1k+', 'Instagram Followers'],
    ],
    implementation: [
      ['Hardware & Firmware', 'Designed the enclosure in FreeCAD, hand-soldered prototypes, and tuned chime plates with Audacity. A dual-core ESP32 handles GPS processing, solenoid pulses, and Bluetooth communication.'],
      ['E-commerce & Infrastructure', 'Built the garage in Blender and Three.js, integrated Stripe payments, and automated deployment to a Raspberry Pi 4 using GitHub Actions and Cloudflare Tunnels.'],
      ['Mobile & BLE Integration', 'Published the Flutter app on the App Store and built custom GATT services for device pairing, live speed monitoring, speed thresholds, and operating modes.'],
    ],
  },
  {
    id: 'keyevus',
    title: 'Keyevus',
    logo: keyevusWordmark,
    link: 'https://keyevus.vercel.app',
    tagline: 'Global events. Connected.',
    description: 'An interactive global news intelligence platform combining geographical visualisation, AI-assisted event analysis, and automated media production.',
    projectIds: ['keyevus', 'keyevus-studio'],
    repository: 'https://github.com/Kyrylo234/keyevus',
    implementation: [
      ['Global News Intelligence', 'Gemini estimates event locations, sentiment, and severity from RSS coverage, with a heuristic fallback. Supabase stores the news archive and reuses cached analysis across visitors.'],
      ['Keyevus Studio', 'The pipeline combines programmable globe animations, headline overlays, and local Kokoro narration on Apple Silicon. AI-assisted story selection and scripting feed a workflow with human editorial review.'],
    ],
  },
  {
    id: 'hackathons',
    title: 'Hackathon Projects',
    projectIds: ['git-happens'],
    repository: 'https://github.com/Charlie-Bloomfield/Git_Happens',
    implementation: [
      ['Frontend Development', 'Built a Next.js dashboard for contributor rankings, scores, and achievements.'],
      ['Integration & Visualisation', 'Connected the dashboard to the team’s repository analysis and integrated dynamic SVG charts that can be embedded in GitHub READMEs.'],
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial',
    projectIds: ['rper'],
  },
  {
    id: 'other',
    title: 'Other Projects',
    projectIds: ['portfolio', 'image-to-stl', 'csppt'],
  },
];

export default projectGroups.map((group) => ({
  ...group,
  projects: group.projectIds.map((id) => projects.find((project) => project.id === id)),
}));
