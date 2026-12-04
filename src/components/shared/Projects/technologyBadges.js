// Use the same flat Shields.io badges and colors as the GitHub profile README.
const badges = {
  'Apple MLX': ['000000', 'apple'],
  Android: ['3DDC84', 'android', 'black'],
  Blender: ['F5792A', 'blender'],
  'Bluetooth LE': ['0082FC', 'bluetooth'],
  C: ['00599C', 'c'],
  CSS3: ['1572B6', 'css3'],
  Dart: ['0175C2', 'dart'],
  Docker: ['2496ED', 'docker'],
  ESP32: ['008000', 'espressif'],
  FFmpeg: ['007808', 'ffmpeg'],
  Flutter: ['02569B', 'flutter'],
  FreeCAD: ['729FCF', 'freecad'],
  'Gemini AI': ['4285F4', 'googlegemini'],
  Git: ['F05032', 'git'],
  Gradio: ['F97316', 'gradio'],
  HTML5: ['E34F26', 'html5'],
  iOS: ['000000', 'apple'],
  Java: ['007396', 'openjdk'],
  JavaScript: ['F7DF1E', 'javascript', 'black'],
  'Kokoro TTS': ['555555'],
  'Next.js': ['000000', 'next.js'],
  'Node.js': ['339933', 'nodedotjs'],
  NumPy: ['013243', 'numpy'],
  Pillow: ['FFD43B', null, 'black'],
  Playwright: ['2EAD33', 'playwright'],
  Python: ['3776AB', 'python'],
  React: ['61DAFB', 'react', 'black'],
  SQLite: ['003B57', 'sqlite'],
  Stripe: ['635BFF', 'stripe'],
  Supabase: ['3FCF8E', 'supabase'],
  'Tailwind CSS': ['06B6D4', 'tailwindcss'],
  'TanStack Start': ['FF4154'],
  'Three.js': ['000000', 'three.js'],
  Trimesh: ['FF6600'],
  TypeScript: ['3178C6', 'typescript'],
  Vercel: ['000000', 'vercel'],
};

export function getTechnologyBadge(technology) {
  const [color, logo, logoColor = 'white'] = badges[technology] ?? ['555555'];
  const label = encodeURIComponent(technology.replace(/-/g, '--').replace(/_/g, '__').replace(/ /g, '_'));
  const query = new URLSearchParams({ style: 'flat' });

  if (logo) {
    query.set('logo', logo);
    query.set('logoColor', logoColor);
  }

  return `https://img.shields.io/badge/-${label}-${color}?${query}`;
}
